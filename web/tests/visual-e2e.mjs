import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = (process.env.BASE_URL ?? "http://localhost").replace(/\/+$/, "");
const SCREENSHOT_DIR = (process.env.SCREENSHOT_DIR ?? "").trim();

const DESKTOP_VIEWPORT = { width: 1440, height: 900 };
const MOBILE_VIEWPORT = { width: 390, height: 844 };

function findChromiumExecutable() {
  const envPath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?.trim();
  if (envPath && fs.existsSync(envPath)) {
    return envPath;
  }

  const localAppData = process.env.LOCALAPPDATA;
  if (localAppData) {
    const msPlaywrightDir = path.join(localAppData, "ms-playwright");
    if (fs.existsSync(msPlaywrightDir)) {
      const candidates = fs
        .readdirSync(msPlaywrightDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && entry.name.startsWith("chromium-"))
        .map((entry) => {
          const match = /^chromium-(\d+)$/.exec(entry.name);
          return {
            name: entry.name,
            version: match ? Number.parseInt(match[1], 10) : 0,
            exe: path.join(msPlaywrightDir, entry.name, "chrome-win64", "chrome.exe"),
          };
        })
        .filter((item) => fs.existsSync(item.exe))
        .sort((a, b) => b.version - a.version || b.name.localeCompare(a.name));

      if (candidates.length > 0) {
        return candidates[0].exe;
      }
    }
  }

  const fallbacks = [
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  ];
  for (const candidate of fallbacks) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(
    "Could not locate a Chromium executable. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH or install Playwright Chromium."
  );
}

async function maybeScreenshot(page, filename) {
  if (!SCREENSHOT_DIR) return;
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, filename),
    fullPage: true,
  });
}

async function withPage(browser, { viewport, colorScheme = "dark" }, fn) {
  const context = await browser.newContext({ viewport, colorScheme });
  const page = await context.newPage();
  const pageErrors = [];
  page.on("pageerror", (error) => {
    pageErrors.push(error);
  });

  try {
    await fn(page, pageErrors);
    assert.equal(
      pageErrors.length,
      0,
      `Uncaught pageerror(s): ${pageErrors.map((err) => err.message).join(" | ")}`
    );
  } finally {
    await context.close();
  }
}

async function gotoOk(page, pageErrors, route) {
  const url = route.startsWith("http") ? route : `${BASE_URL}${route}`;
  const waitUntil = new URL(url).pathname.includes("/aprender/") ? "domcontentloaded" : "load";
  const response = await page.goto(url, { waitUntil, timeout: 30_000 });
  assert.ok(response, `No response received for ${url}`);
  assert.equal(response.status(), 200, `Expected HTTP 200 for ${url}, got ${response.status()}`);
  assert.equal(await page.locator("#main-content").count(), 1, `Expected one skip-link target on ${url}`);
  await page.evaluate(() => document.fonts?.ready);
  assert.equal(
    pageErrors.length,
    0,
    `Uncaught pageerror(s) after loading ${url}: ${pageErrors.map((err) => err.message).join(" | ")}`
  );
  return response;
}

async function assertNoHorizontalOverflow(page, label) {
  const { scrollWidth, innerWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  assert.ok(
    scrollWidth <= innerWidth + 1,
    `${label}: horizontal overflow detected (scrollWidth=${scrollWidth}, innerWidth=${innerWidth})`
  );
}

async function assertReadableText(page, label) {
  const smallText = await page.evaluate(() => Array.from(document.querySelectorAll("body *"))
    .filter((el) => el.children.length === 0 && el.textContent?.trim())
    .filter((el) => {
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0
        && Number.parseFloat(style.fontSize) < 12;
    })
    .slice(0, 12)
    .map((el) => `${el.tagName.toLowerCase()}.${el.className}: ${getComputedStyle(el).fontSize}`));
  assert.equal(smallText.length, 0, `${label}: visible text below 12px: ${smallText.join(", ")}`);
}

function boxesIntersect(a, b) {
  return !(
    a.x + a.width <= b.x ||
    b.x + b.width <= a.x ||
    a.y + a.height <= b.y ||
    b.y + b.height <= a.y
  );
}

async function assertHeaderControlsWithinBounds(page, maxRight, requiredSelectors = []) {
  for (const selector of requiredSelectors) {
    const locator = page.locator(`.header-inner ${selector}`).first();
    await locator.waitFor({ state: "visible", timeout: 5_000 });
    const box = await locator.boundingBox();
    assert.ok(box, `Expected bounding box for .header-inner ${selector}`);
    assert.ok(
      box.x >= 0 && box.x + box.width <= maxRight,
      `Header control ${selector} out of [0, ${maxRight}] bounds: left=${box.x}, right=${box.x + box.width}`
    );
  }

  const violations = await page.evaluate((limit) => {
    const headerInner = document.querySelector(".header-inner");
    if (!headerInner) return ["Missing .header-inner"];
    const items = headerInner.querySelectorAll("a, button, summary");
    const bad = [];
    for (const el of items) {
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;
      if (rect.left < 0 || rect.right > limit) {
        bad.push(
          `${el.tagName.toLowerCase()}.${[...el.classList].join(".") || "no-class"} (left=${rect.left.toFixed(1)}, right=${rect.right.toFixed(1)})`
        );
      }
    }
    return bad;
  }, maxRight);

  assert.equal(
    violations.length,
    0,
    `Header controls exceed [0, ${maxRight}]: ${violations.join(", ")}`
  );
}

async function assertRectWithinBounds(locator, maxRight, label) {
  const box = await locator.boundingBox();
  assert.ok(box, `Missing boundingBox for ${label}`);
  assert.ok(
    box.x >= 0 && box.x + box.width <= maxRight,
    `${label} outside [0, ${maxRight}]: left=${box.x}, right=${box.x + box.width}`
  );
}

async function testHomeDesktop(browser) {
  const variants = [
    { colorScheme: "dark", screenshot: "home-desktop-dark.png" },
    { colorScheme: "light", screenshot: "home-desktop-light.png" },
  ];

  for (const { colorScheme, screenshot } of variants) {
    await withPage(browser, { viewport: DESKTOP_VIEWPORT, colorScheme }, async (page, pageErrors) => {
      await gotoOk(page, pageErrors, "/es");
      await assertNoHorizontalOverflow(page, `Home desktop (${colorScheme})`);
      await assertHeaderControlsWithinBounds(page, DESKTOP_VIEWPORT.width);

      const activeStage = page.locator(".hero-stage:not([inert])").first();
      await activeStage.waitFor({ state: "visible" });

      const dots = activeStage.locator(".hero-showcase-terminal .window-dots > i");
      assert.equal(await dots.count(), 3, `Expected 3 window dots on home (${colorScheme})`);
      for (let i = 0; i < 3; i++) {
        const dotBox = await dots.nth(i).boundingBox();
        assert.ok(dotBox, `Missing boundingBox for window dot #${i + 1}`);
        assert.ok(
          dotBox.width >= 8 && dotBox.height >= 8,
          `Window dot #${i + 1} too small (${dotBox.width}x${dotBox.height})`
        );
      }

      const mascotBox = await activeStage.locator(".hero-lang-mascot").boundingBox();
      const filenameBox = await activeStage
        .locator(".hero-terminal-bar > span:not(.window-dots)")
        .boundingBox();
      assert.ok(mascotBox, "Missing .hero-lang-mascot bounding box");
      assert.ok(filenameBox, "Missing .hero-terminal-bar filename span bounding box");
      assert.equal(
        boxesIntersect(mascotBox, filenameBox),
        false,
        `.hero-lang-mascot intersects terminal filename span (${JSON.stringify(mascotBox)} vs ${JSON.stringify(filenameBox)})`
      );

      const visibleText = await page.evaluate(() => document.body.innerText);
      assert.equal(
        /(certificado pdf|get your certificate|tu certificado)/i.test(visibleText),
        false,
        "Found prohibited certificate claim in visible page text"
      );

      await maybeScreenshot(page, screenshot);
    });
  }
}

async function testInteractiveHomeControls(browser) {
  await withPage(browser, { viewport: DESKTOP_VIEWPORT, colorScheme: "dark" }, async (page, pageErrors) => {
    await gotoOk(page, pageErrors, "/es");

    // 1. Hero dock keeps five choices visible; the next control reaches every course.
    const nextLanguage = page.locator(".hero-dock-arrows button").last();
    for (const expectedLanguage of ["JavaScript.", "TypeScript.", "Java."]) {
      await nextLanguage.click();
      await page.waitForFunction((expected) => {
        return document.querySelector(".hero-stage:not([inert]) .hero-headline-accent")?.textContent?.trim() === expected;
      }, expectedLanguage);
    }
    await page.waitForFunction(() => {
      const stage = document.querySelector(".hero-stage:not([inert])");
      const accent = stage?.querySelector(".hero-headline-accent");
      return accent?.textContent?.trim() === "Java.";
    });
    const javaHref = await page.locator(".hero-stage:not([inert]) .hero-cta-pill").getAttribute("href");
    assert.match(javaHref ?? "", /^\/es\/aprender\/java\/[^/]+$/, `Expected CTA to open Java's first lesson, got ${javaHref}`);

    for (const expectedLanguage of ["C.", "C++.", "Rust."]) {
      await nextLanguage.click();
      await page.waitForFunction((expected) => {
        return document.querySelector(".hero-stage:not([inert]) .hero-headline-accent")?.textContent?.trim() === expected;
      }, expectedLanguage);
    }
    await page.waitForFunction(() => {
      const stage = document.querySelector(".hero-stage:not([inert])");
      const accent = stage?.querySelector(".hero-headline-accent");
      return accent?.textContent?.trim() === "Rust.";
    });
    const rustHref = await page.locator(".hero-stage:not([inert]) .hero-cta-pill").getAttribute("href");
    assert.match(rustHref ?? "", /^\/es\/aprender\/rust\/[^/]+$/, `Expected CTA to open Rust's first lesson, got ${rustHref}`);

    // 2. Courses dropdown
    const dropdownSummary = page.locator(".courses-dropdown > summary");
    await dropdownSummary.click();
    const dropdownPanel = page.locator(".courses-dropdown-panel");
    await dropdownPanel.waitFor({ state: "visible" });
    assert.equal(await dropdownPanel.locator("a").count(), 14, "Expected all 14 links in .courses-dropdown-panel");
    await dropdownSummary.click();

    // 3. Catalog category filters
    const filterExpectations = [
      { label: /^Web$/, count: 5 },
      { label: /^Sistemas$/, count: 6 },
      { label: /^Datos$/, count: 3 },
      { label: /^Todos$/, count: 14 },
    ];
    for (const { label, count } of filterExpectations) {
      await page.locator(".catalog-filters button", { hasText: label }).click();
      assert.equal(
        await page.locator(".course-grid .course-card").count(),
        count,
        `Expected ${count} course cards after filtering by ${label}`
      );
    }

    // 4. Theme toggle
    const beforeTheme = await page.evaluate(() => ({
      meta: document.querySelector('meta[name="color-scheme"]')?.getAttribute("content") ?? null,
      stored: localStorage.getItem("codenexus-color-scheme"),
    }));
    await page.locator(".theme-toggle").first().click();
    const afterTheme = await page.evaluate(() => ({
      meta: document.querySelector('meta[name="color-scheme"]')?.getAttribute("content") ?? null,
      stored: localStorage.getItem("codenexus-color-scheme"),
    }));
    assert.notEqual(afterTheme.meta, beforeTheme.meta, "meta[name='color-scheme'] did not change on toggle");
    assert.notEqual(
      afterTheme.stored,
      beforeTheme.stored,
      "localStorage codenexus-color-scheme did not change on toggle"
    );
    assert.equal(afterTheme.meta, "light", `Expected color-scheme meta to be 'light', got '${afterTheme.meta}'`);
    assert.equal(
      afterTheme.stored,
      "light",
      `Expected localStorage codenexus-color-scheme to be 'light', got '${afterTheme.stored}'`
    );

    // 5. Locale switch
    await Promise.all([
      page.waitForURL(/\/en(\/|$)/),
      page.locator(".locale-switch").first().click(),
    ]);
    await page.waitForLoadState("load");
    assert.equal(new URL(page.url()).pathname, "/en", `Expected /en URL, got ${page.url()}`);
    const enHeadline = await page.locator(".hero-stage:not([inert]) .hero-headline").innerText();
    assert.ok(enHeadline.includes("Less"), `Expected English hero headline containing 'Less', got '${enHeadline}'`);
  });
}

async function testHomeMobile(browser) {
  await withPage(browser, { viewport: MOBILE_VIEWPORT, colorScheme: "dark" }, async (page, pageErrors) => {
    await gotoOk(page, pageErrors, "/es");
    await assertNoHorizontalOverflow(page, "Home mobile (390x844)");
    await assertHeaderControlsWithinBounds(page, MOBILE_VIEWPORT.width, [
      ".brand",
      ".header-login-pill",
      ".theme-toggle",
      ".locale-switch",
    ]);

    const activeStage = page.locator(".hero-stage:not([inert])").first();
    await activeStage.waitFor({ state: "visible" });
    await assertRectWithinBounds(activeStage.locator(".hero-headline"), MOBILE_VIEWPORT.width, ".hero-headline");
    await assertRectWithinBounds(
      activeStage.locator(".hero-showcase-terminal"),
      MOBILE_VIEWPORT.width,
      ".hero-showcase-terminal"
    );

    await maybeScreenshot(page, "home-mobile-dark.png");
  });
}

async function testCourseLanding(browser) {
  const routes = ["/es/aprender/rust", "/es/aprender/python"];

  for (const route of routes) {
    await withPage(browser, { viewport: DESKTOP_VIEWPORT, colorScheme: "dark" }, async (page, pageErrors) => {
      await gotoOk(page, pageErrors, route);
      await assertNoHorizontalOverflow(page, `${route} desktop`);

      const asciiBar = page.locator(".sidebar-progress-card .ascii-bar");
      await asciiBar.waitFor({ state: "visible" });
      assert.equal(await asciiBar.locator(".ascii-filled").count(), 1, `${route}: missing .ascii-filled`);
      assert.equal(await asciiBar.locator(".ascii-empty").count(), 1, `${route}: missing .ascii-empty`);

      const asciiBox = await asciiBar.boundingBox();
      assert.ok(asciiBox, `${route}: missing .ascii-bar boundingBox`);
      assert.ok(
        asciiBox.height <= 30,
        `${route}: .ascii-bar wrapped onto multiple lines (height=${asciiBox.height})`
      );

      if (route === "/es/aprender/rust") {
        await maybeScreenshot(page, "course-rust-dark.png");
      }

      const lessonsLocator = page.locator(".sidebar-lesson");
      const initialCount = await lessonsLocator.count();
      assert.ok(initialCount > 1, `${route}: expected multiple sidebar lessons, got ${initialCount}`);

      const queryText = await lessonsLocator.nth(Math.min(1, initialCount - 1)).evaluate((el) => {
        const titleSpan = el.querySelector(":scope > span:nth-of-type(2)");
        const firstNodeText = titleSpan?.firstChild?.textContent ?? titleSpan?.textContent ?? "";
        return firstNodeText.trim();
      });
      assert.ok(queryText.length > 0, `${route}: expected non-empty lesson title for search test`);
      const searchInput = page.locator("#sidebar-lesson-search");
      await searchInput.fill(queryText);

      const filteredCount = await lessonsLocator.count();
      assert.ok(
        filteredCount >= 1 && filteredCount < initialCount,
        `${route}: expected search '${queryText}' to filter lessons (initial=${initialCount}, filtered=${filteredCount})`
      );

      await searchInput.fill("");
      assert.equal(
        await lessonsLocator.count(),
        initialCount,
        `${route}: clearing search should restore all ${initialCount} lessons`
      );
    });

    await withPage(browser, { viewport: MOBILE_VIEWPORT, colorScheme: "dark" }, async (page, pageErrors) => {
      await gotoOk(page, pageErrors, route);
      await assertNoHorizontalOverflow(page, `${route} mobile`);

      const drawerButton = page.locator('button[aria-controls="course-sidebar"]');
      await drawerButton.waitFor({ state: "visible" });
      assert.equal(await drawerButton.getAttribute("aria-expanded"), "false");

      await drawerButton.click();
      assert.equal(await drawerButton.getAttribute("aria-expanded"), "true");
      await page.locator(".course-sidebar.is-open").waitFor({ state: "visible" });

      await page.keyboard.press("Escape");
      assert.equal(await drawerButton.getAttribute("aria-expanded"), "false");
      assert.equal(await page.locator(".course-sidebar.is-open").count(), 0);
    });
  }
}

async function testLessonView(browser) {
  let firstLessonHref = "";
  await withPage(browser, { viewport: DESKTOP_VIEWPORT, colorScheme: "dark" }, async (page, pageErrors) => {
    await gotoOk(page, pageErrors, "/es/aprender/rust");
    firstLessonHref = (await page.locator(".sidebar-lesson").first().getAttribute("href")) ?? "";
    assert.ok(
      firstLessonHref.startsWith("/es/aprender/rust/"),
      `Expected first Rust lesson href under /es/aprender/rust/, got '${firstLessonHref}'`
    );
  });

  const viewConfigs = [
    { viewport: DESKTOP_VIEWPORT, colorScheme: "dark", isDesktop: true, screenshot: "lesson-rust-dark.png" },
    { viewport: DESKTOP_VIEWPORT, colorScheme: "light", isDesktop: true, screenshot: "lesson-rust-light.png" },
    { viewport: MOBILE_VIEWPORT, colorScheme: "dark", isDesktop: false, screenshot: "" },
  ];

  for (const { viewport, colorScheme, isDesktop, screenshot } of viewConfigs) {
    await withPage(browser, { viewport, colorScheme }, async (page, pageErrors) => {
      await gotoOk(page, pageErrors, firstLessonHref);
      await assertNoHorizontalOverflow(page, `Lesson ${firstLessonHref} (${viewport.width}x${viewport.height}, ${colorScheme})`);

      const progressBar = page.locator(".reading-progress");
      await progressBar.waitFor({ state: "attached" });
      assert.equal(await progressBar.getAttribute("role"), "progressbar");
      const valueNow = await progressBar.getAttribute("aria-valuenow");
      const numericProgress = Number(valueNow);
      assert.ok(
        valueNow !== null && Number.isFinite(numericProgress) && numericProgress >= 0 && numericProgress <= 100,
        `Invalid .reading-progress aria-valuenow: '${valueNow}'`
      );

      if (isDesktop) {
        const visualizer = page.locator(".concept-visualizer");
        await visualizer.waitFor({ state: "visible" });

        const codeNode = visualizer.locator(".visualizer-code");
        const codeBox = await codeNode.boundingBox();
        assert.ok(codeBox, "Missing .visualizer-code boundingBox");
        assert.ok(codeBox.width >= 260, `Expected .visualizer-code width >= 260, got ${codeBox.width}`);

        const codeOverflow = await codeNode.evaluate((el) => ({
          scrollWidth: el.scrollWidth,
          clientWidth: el.clientWidth,
        }));
        assert.ok(
          codeOverflow.scrollWidth <= codeOverflow.clientWidth + 2,
          `.visualizer-code overflows horizontally (scrollWidth=${codeOverflow.scrollWidth}, clientWidth=${codeOverflow.clientWidth})`
        );

        const cmEditor = page.locator(".practice-code-editor .cm-editor");
        await cmEditor.waitFor({ state: "visible", timeout: 15_000 });

        if (screenshot) {
          await maybeScreenshot(page, screenshot);
        }

        const stepLabel = visualizer.locator(".visualizer-head");
        const initialHeadText = await stepLabel.innerText();
        if (!initialHeadText.includes("1/3")) {
          await visualizer.locator(".visualizer-dot").first().click();
        }
        assert.ok(
          (await stepLabel.innerText()).includes("1/3"),
          `Expected visualizer step indicator '1/3', got '${await stepLabel.innerText()}'`
        );

        const nextBtn = visualizer.locator("button.visualizer-step-btn", { hasText: /Siguiente paso/ });
        await nextBtn.click();
        assert.ok(
          (await stepLabel.innerText()).includes("2/3"),
          `Expected visualizer step indicator '2/3', got '${await stepLabel.innerText()}'`
        );

        await nextBtn.click();
        assert.ok(
          (await stepLabel.innerText()).includes("3/3"),
          `Expected visualizer step indicator '3/3', got '${await stepLabel.innerText()}'`
        );
      }
    });
  }
}

async function testProfileAndLogin(browser) {
  const routes = ["/es/perfil", "/es/login"];
  const viewports = [
    { name: "desktop", viewport: DESKTOP_VIEWPORT },
    { name: "mobile", viewport: MOBILE_VIEWPORT },
  ];

  for (const route of routes) {
    for (const { name, viewport } of viewports) {
      await withPage(browser, { viewport, colorScheme: "dark" }, async (page, pageErrors) => {
        await gotoOk(page, pageErrors, route);
        await assertNoHorizontalOverflow(page, `${route} (${name})`);
        assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /\bnoindex\b/);

        if (route === "/es/login") {
          await page.locator(".login-card .brand-identity-icon").waitFor({ state: "visible" });
          await page.locator('a.provider-button[href*="/api/auth/github"]').waitFor({ state: "visible" });
          await page.locator('a.provider-button[href*="/api/auth/google"]').waitFor({ state: "visible" });
          await page.locator(".back-to-course").waitFor({ state: "visible" });

          if (name === "desktop") {
            await maybeScreenshot(page, "login-dark.png");
          }
        }
      });
    }
  }
}

async function testCurriculumLocks(browser) {
  await withPage(browser, { viewport: MOBILE_VIEWPORT }, async (page, pageErrors) => {
    await gotoOk(page, pageErrors, "/es/aprender/sql");
    const syllabus = page.locator("#temario");
    const exams = syllabus.locator('a[href*="/examen/"]');
    assert.equal(await exams.count(), 7, "Each unit must link to its examination");
    const examPath = await exams.first().getAttribute("href");
    const lessons = syllabus.locator('a[href^="/es/aprender/sql/"]:not([href*="/examen/"])');
    const firstLesson = await lessons.first().getAttribute("href");
    const secondLesson = await lessons.nth(1).getAttribute("href");

    for (const [route, image] of [[secondLesson, "lesson-locked.png"], [examPath, "exam-locked.png"]]) {
      await gotoOk(page, pageErrors, route);
      await assertNoHorizontalOverflow(page, route);
      const robots = page.locator('meta[name="robots"]');
      await robots.waitFor({ state: "attached" });
      assert.match(await robots.getAttribute("content"), /\bnoindex\b/);
      const gate = page.locator(".locked-gate-card");
      await gate.waitFor({ state: "visible" });
      assert.equal(await gate.locator('a[href="/es/login"]').count(), 1);
      assert.equal(await gate.locator(`a[href="${firstLesson}"]`).count(), 1);
      assert.equal(await page.locator(".workbench").count(), 0);
      await maybeScreenshot(page, image);
    }
  });
}

async function testGuestPractice(browser) {
  await withPage(browser, { viewport: DESKTOP_VIEWPORT }, async (page, pageErrors) => {
    await gotoOk(page, pageErrors, "/es/aprender/sql");
    const firstLesson = await page.locator(".sidebar-lesson").first().getAttribute("href");
    assert.ok(firstLesson, "Expected a URL for the first SQL lesson");
    const lessonId = firstLesson.split("/").at(-1);
    await gotoOk(page, pageErrors, firstLesson);
    const tabs = page.locator(".exercise-stepper").getByRole("tab");
    assert.equal(await tabs.count(), 4);
    assert.equal(await tabs.first().getAttribute("aria-selected"), "true");
    await page.locator(".exercise-hint-toggle").click();
    await page.locator(".exercise-hint-box").waitFor({ state: "visible" });
    await maybeScreenshot(page, "lesson-sql-practice.png");
    await tabs.nth(1).click();
    assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");

    const run = async (input) => {
      const response = await page.request.post(`${BASE_URL}/api/execute`, {
        data: { language: "sql", lessonId, ...input },
      });
      assert.equal(response.status(), 200);
      return response.json();
    };
    const example = await run({ exampleId: "sql-u1-l1-ejemplo-1" });
    assert.equal(example.status, "SUCCESS");
    assert.equal(example.correct, null);

    // This result matches the visible CSV, but it does not depend on the fixture.
    const replay = await run({ exerciseId: "sql-u1-l1-ex1", code: "SELECT 'Wrong' AS lenguaje, 15 AS version" });
    assert.equal(replay.status, "SUCCESS");
    assert.equal(replay.correct, false);

    const solved = await run({ exerciseId: "sql-u1-l1-ex1", code: "SELECT 'SQL' AS lenguaje, 15 AS version" });
    assert.equal(solved.status, "SUCCESS");
    assert.equal(solved.correct, true);
    assert.equal(solved.totalExercises, 4);
    assert.equal(solved.lessonCompleted, undefined);
  });
}

async function testMetadataAndBrand(browser) {
  await withPage(browser, { viewport: DESKTOP_VIEWPORT }, async (page, pageErrors) => {
    await gotoOk(page, pageErrors, "/es");
    assert.match(await page.title(), /CodeNexus/i);
    const brand = page.locator(".brand img.brand-identity-icon");
    await brand.waitFor({ state: "visible" });
    await page.waitForFunction(() => document.querySelector(".brand img")?.naturalWidth > 0);
    assert.match(await page.locator('link[rel="icon"]').first().getAttribute("href"), /\/icon\.png/);

    await gotoOk(page, pageErrors, "/en/aprender/python");
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    assert.match(await page.title(), /Python course/i);
    assert.ok(await page.locator('meta[name="description"]').getAttribute("content"));
    assert.equal(await page.locator('meta[property="og:site_name"]').getAttribute("content"), "CodeNexus");

    const robots = await page.request.get(`${BASE_URL}/robots.txt`);
    const sitemap = await page.request.get(`${BASE_URL}/sitemap.xml`);
    assert.equal(robots.status(), 200);
    assert.equal(sitemap.status(), 200);
    const rules = await robots.text();
    const urls = await sitemap.text();
    assert.match(urls, /<urlset\b/);
    if (urls.includes("<loc>")) {
      assert.match(rules, /Sitemap: https:\/\//);
      assert.match(urls, /\/es\/aprender\/python<\/loc>/);
      assert.match(urls, /\/en\/aprender\/python<\/loc>/);
      assert.doesNotMatch(urls, /\/perfil<|\/login<|\/examen\//);
      assert.match(await page.locator('link[rel="canonical"]').getAttribute("href"), /\/en\/aprender\/python$/);
    } else {
      assert.match(rules, /^Disallow: \/\s*$/m);
      assert.equal(await page.locator('link[rel="canonical"]').count(), 0);
      assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /\bnoindex\b/);
    }
  });
}

async function testAllCourseCataloguesAndEnglish(browser) {
  const courses = ["python", "javascript", "typescript", "java", "c", "cpp", "rust", "sql", "html", "css", "go", "python-cientifico", "express-node", "ciberseguridad-ctf"];
  const englishUnitOne = {
    python: "Python fundamentals",
    javascript: "Getting started with JavaScript",
    typescript: "Type system foundations",
    java: "Getting Started with Java",
    c: "C fundamentals and representation",
    cpp: "Modern C++17 from the ground up",
    rust: "First steps",
    sql: "SQL query fundamentals",
    html: "HTML5 foundations",
    css: "Fundamentals and cascade",
    go: "Getting started with Go",
    "python-cientifico": "Scientific NumPy and vectorized computing",
    "express-node": "Node.js backend foundations",
    "ciberseguridad-ctf": "Foundations, terminal, and reconnaissance",
  };
  const firstEnglishLesson = {
    html: "Anatomy of an HTML5 document",
    css: "CSS rules, basic selectors (element, .class, #id) and grouping",
    go: 'Anatomy of `package main`, `import "fmt"`, and `fmt.Println` / `fmt.Printf`',
    "python-cientifico": "Creating scientific arrays and NumPy data types",
    "express-node": "Node 20 asynchronous architecture, process, and EventEmitter",
    "ciberseguridad-ctf": "Responsible ethical hacking, the CIA triad, and CTF challenge anatomy (`FLAG{...}`)",
  };
  for (const slug of courses) {
    await withPage(browser, { viewport: DESKTOP_VIEWPORT, colorScheme: "light" }, async (page, pageErrors) => {
      await gotoOk(page, pageErrors, `/es/aprender/${slug}`);
      await assertNoHorizontalOverflow(page, `Spanish course ${slug}`);
      const lessons = page.locator(".sidebar-lesson");
      assert.ok(await lessons.count() >= 5, `${slug}: expected at least five lessons in Spanish course landing`);
    });
  }
  for (const slug of courses) {
    await withPage(browser, { viewport: DESKTOP_VIEWPORT, colorScheme: "dark" }, async (page, pageErrors) => {
      await gotoOk(page, pageErrors, `/en/aprender/${slug}`);
      assert.equal(await page.locator("html").getAttribute("lang"), "en");
      const lessons = page.locator(".sidebar-lesson");
      assert.ok(await lessons.count() >= 5, `${slug}: expected at least five English course lessons`);
      const unitHeaders = page.locator(".sidebar-unit-header");
      if (await unitHeaders.count() > 1) await unitHeaders.nth(1).click();
      const unitOneText = await page.locator(".sidebar-unit-header").first().evaluate((el) => {
        const label = el.querySelector(":scope > span");
        return label?.textContent?.replace(/^\s*\d+\s*/, "").trim() ?? "";
      });
      assert.equal(unitOneText, englishUnitOne[slug], `${slug}: first unit title should be localized in English`);
      if (firstEnglishLesson[slug]) {
        const firstFive = lessons.nth(0).locator("span:nth-of-type(2)");
        assert.equal((await firstFive.innerText()).trim(), firstEnglishLesson[slug], `${slug}: first lesson should be localized in English`);
        for (let index = 0; index < 5; index++) {
          assert.ok((await lessons.nth(index).locator("span:nth-of-type(2)").innerText()).trim().length > 0,
            `${slug}: localized lesson ${index + 1} should have a visible title`);
        }
      }
      const firstHref = await lessons.first().getAttribute("href");
      assert.ok(firstHref?.startsWith(`/en/aprender/${slug}/`), `${slug}: first lesson must remain localized`);
      await assertNoHorizontalOverflow(page, `English course ${slug}`);
    });
  }

  await withPage(browser, { viewport: DESKTOP_VIEWPORT }, async (page, pageErrors) => {
    await gotoOk(page, pageErrors, "/en/aprender/python");
    await Promise.all([
      page.waitForURL(/\/es\/aprender\/python$/),
      page.locator(".locale-switch").first().click(),
    ]);
    assert.equal(new URL(page.url()).pathname, "/es/aprender/python", "Locale switch must preserve the course route");
  });
}

async function testCtfToolkitAndTheme(browser) {
  await withPage(browser, { viewport: DESKTOP_VIEWPORT, colorScheme: "dark" }, async (page, pageErrors) => {
    await gotoOk(page, pageErrors, "/es/aprender/ciberseguridad-ctf");
    const firstLesson = await page.locator(".sidebar-lesson").first().getAttribute("href");
    assert.ok(firstLesson, "CTF course should expose its first lesson");
    await gotoOk(page, pageErrors, firstLesson);
    const toolkit = page.locator(".ctf-toolkit");
    await toolkit.waitFor({ state: "visible" });
    assert.equal(await page.locator('.course-shell[data-course-theme="ctf-terminal"]').count(), 1);
    const tabs = toolkit.getByRole("tab");
    assert.equal(await tabs.count(), 1, "CTF toolkit should initially show its recommended tool");
    await toolkit.getByRole("button", { name: "Ver todas las herramientas" }).click();
    assert.equal(await tabs.count(), 6, "Expected all six CTF tools after expanding the toolkit");
    await tabs.nth(1).click();
    assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
    await toolkit.locator(".ctf-tool-form input, .ctf-tool-form textarea").first().fill("synthetic evidence");
    await assertNoHorizontalOverflow(page, "CTF lesson desktop dark");
  });

  await withPage(browser, { viewport: MOBILE_VIEWPORT, colorScheme: "light" }, async (page, pageErrors) => {
    await gotoOk(page, pageErrors, "/es/aprender/ciberseguridad-ctf");
    const firstLesson = await page.locator(".sidebar-lesson").first().getAttribute("href");
    assert.ok(firstLesson);
    await gotoOk(page, pageErrors, firstLesson);
    await page.locator(".ctf-toolkit").waitFor({ state: "visible" });
    await assertNoHorizontalOverflow(page, "CTF lesson mobile light");
    const action = page.locator(".ctf-toolkit button").first();
    const box = await action.boundingBox();
    assert.ok(box && box.height >= 44, "CTF toolkit controls must meet 44px touch target");
  });
}

async function testAnonymousExecutePayloadLimit(browser) {
  await withPage(browser, { viewport: DESKTOP_VIEWPORT }, async (page, pageErrors) => {
    await gotoOk(page, pageErrors, "/en");
    const ctfSandboxResponse = await page.request.post(`${BASE_URL}/api/execute`, {
      data: {
        language: "ciberseguridad-ctf",
        lessonId: "sandbox",
        mode: "sandbox",
        code: "print('sandbox')",
      },
      timeout: 15_000,
    });
    assert.equal(ctfSandboxResponse.status(), 400, "CTF runtime must be available through lessons, not free sandbox execution");

    const response = await page.request.post(`${BASE_URL}/api/execute`, {
      data: { language: "python", lessonId: "sandbox", mode: "sandbox", code: "#".repeat(193 * 1024) },
      timeout: 15_000,
    });
    assert.equal(response.status(), 413, `Expected oversized anonymous execute payload to return 413, got ${response.status()}`);
  });
}

async function testSandboxPreviewAndScientificArtifacts(browser) {
  for (const viewport of [DESKTOP_VIEWPORT, MOBILE_VIEWPORT]) {
    await withPage(browser, { viewport, colorScheme: "dark" }, async (page, pageErrors) => {
      await gotoOk(page, pageErrors, "/es/sandbox");
      await assertNoHorizontalOverflow(page, `Sandbox ${viewport.width}x${viewport.height}`);
      await assertReadableText(page, `Sandbox ${viewport.width}x${viewport.height}`);
      const runButton = page.locator(".sandbox-page .run-button");
      await runButton.waitFor({ state: "visible" });
      const languageSelect = page.locator("#sandbox-language-select");
      const options = await languageSelect.locator("option").evaluateAll((items) => items.map((item) => item.value));
      assert.equal(options.length, 13, `Sandbox should offer the 13 non-CTF languages, found ${options.length}`);
      assert.ok(!options.includes("ciberseguridad-ctf"), "CTF belongs in the course lessons, not the free sandbox");
      if (viewport === MOBILE_VIEWPORT) {
        const runBox = await runButton.boundingBox();
        assert.ok(runBox && runBox.height >= 44, "Sandbox run action must meet 44px touch target");
      }

      if (options.includes("html")) {
        await languageSelect.selectOption("html");
        assert.match(page.url(), /[?&]lang=html(?:&|$)/);
        const preview = page.locator(".browser-preview-card");
        await preview.waitFor({ state: "visible" });
        const frame = preview.locator("iframe.browser-preview-frame");
        assert.equal(await frame.getAttribute("sandbox"), "");
        await preview.locator(".browser-preview-btn").last().click();
        await preview.locator(".browser-preview-inspector").waitFor({ state: "visible" });
      }
      if (options.includes("css")) {
        await languageSelect.selectOption("css");
        assert.match(page.url(), /[?&]lang=css(?:&|$)/);
        const cssPreview = page.locator(".browser-preview-card");
        await cssPreview.waitFor({ state: "visible" });
        assert.equal(await cssPreview.locator("iframe.browser-preview-frame").getAttribute("sandbox"), "");
        await assertReadableText(page, `CSS preview ${viewport.width}x${viewport.height}`);
      }
    });
  }

  await withPage(browser, { viewport: DESKTOP_VIEWPORT, colorScheme: "light" }, async (page, pageErrors) => {
    await page.route("**/api/execute", (route) => route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        status: "SUCCESS", stdout: "", stderr: "", correct: null,
        artifacts: [{
          filename: "grafico.png",
          mimeType: "image/png",
          dataBase64: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p6sAAAAASUVORK5CYII=",
        }],
      }),
    }));
    await gotoOk(page, pageErrors, "/es/sandbox?lang=python-cientifico");
    await page.locator(".sandbox-page .run-button").click();
    const artifact = page.locator(".execution-artifacts .execution-artifact-image");
    await artifact.waitFor({ state: "visible" });
    assert.match(await artifact.getAttribute("src"), /^data:image\/png;base64,iVBORw0KGgo/);
    await assertNoHorizontalOverflow(page, "Scientific Python artifact sandbox");
  });
}

async function main() {
  if (SCREENSHOT_DIR) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }

  const executablePath = findChromiumExecutable();
  console.log(`Using Chromium executable: ${executablePath}`);
  console.log(`Target BASE_URL: ${BASE_URL}`);

  const tests = [
    ["Test 1 — Home Desktop Dark & Light (1440x900)", testHomeDesktop],
    ["Test 2 — Interactive Home Controls", testInteractiveHomeControls],
    ["Test 3 — Home Mobile (390x844, dark)", testHomeMobile],
    ["Test 4 — Course Landing (/es/aprender/rust & /es/aprender/python)", testCourseLanding],
    ["Test 5 — Lesson View (/es/aprender/rust/<first-lesson-id>)", testLessonView],
    ["Test 6 — Profile & Login (/es/perfil & /es/login)", testProfileAndLogin],
    ["Test 7 — Unit Exams and Guest Locks", testCurriculumLocks],
    ["Test 8 — Guest Practice and Hidden Cases", testGuestPractice],
    ["Test 9 — Localized SEO and Brand", testMetadataAndBrand],
    ["Test 10 — All 14 Spanish and English Course Landings + Route-Preserving Locale", testAllCourseCataloguesAndEnglish],
    ["Test 11 — Responsive Sandbox, Isolated Browser Preview, Mock Scientific Artifact", testSandboxPreviewAndScientificArtifacts],
    ["Test 12 — CTF Toolkit Controls and Theme on Desktop/Mobile", testCtfToolkitAndTheme],
    ["Test 13 — Anonymous Execute Payload Rejected Above 192 KiB", testAnonymousExecutePayloadLimit],
  ];

  let passed = 0;
  let failed = 0;
  const browser = await chromium.launch({ executablePath, headless: true });

  try {
    for (const [name, fn] of tests) {
      try {
        await fn(browser);
        passed += 1;
        console.log(`[PASS] ${name}`);
      } catch (error) {
        failed += 1;
        console.error(`[FAIL] ${name}`);
        console.error(error?.stack || error?.message || String(error));
      }
    }
  } finally {
    await browser.close();
  }

  console.log(`\nVisual E2E Summary: ${passed} passed, ${failed} failed (${tests.length} total)`);
  process.exitCode = failed === 0 ? 0 : 1;
}

await main();
