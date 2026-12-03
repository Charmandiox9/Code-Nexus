FROM python:3.11-slim

ARG TARGETARCH

# Crear usuario no-root para seguridad
RUN useradd --uid 10001 --no-create-home --shell /usr/sbin/nologin sandboxuser

WORKDIR /app

# Instalar dependencias del sistema: compiladores y herramientas
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    wget \
    gcc \
    default-jdk \
    g++ \
    postgresql-client \
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && npm install -g typescript @types/node express@4.21.2 \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Official Go release, pinned and checked against its per-architecture SHA-256.
RUN set -eux; \
    target_arch="${TARGETARCH:-amd64}"; \
    case "$target_arch" in \
      amd64) go_sha256="7226736c2339719cda28fbf3a54d71aa63bcefe376e98cef00034268dab24840" ;; \
      arm64) go_sha256="3392582988a273a87ab5043ee1b2c9c17a2c3c00580bf9326c47a2e0aaaeac92" ;; \
      *) echo "Unsupported Go target architecture: $target_arch" >&2; exit 1 ;; \
    esac; \
    curl -fsSL "https://go.dev/dl/go1.27.4.linux-${target_arch}.tar.gz" -o /tmp/go.tar.gz; \
    echo "$go_sha256  /tmp/go.tar.gz" | sha256sum -c -; \
    tar -C /usr/local -xzf /tmp/go.tar.gz; \
    rm /tmp/go.tar.gz; \
    /usr/local/go/bin/go version

ENV PATH="/usr/local/go/bin:${PATH}" \
    GOTOOLCHAIN=local \
    NODE_PATH=/usr/lib/node_modules

# Instalar Rust via rustup (versión estable, evita el rustc desactualizado de apt)
ENV RUSTUP_HOME=/usr/local/rustup \
    CARGO_HOME=/usr/local/cargo \
    PATH=/usr/local/cargo/bin:$PATH
RUN curl https://sh.rustup.rs -sSf | sh -s -- -y --no-modify-path --default-toolchain stable \
    && chmod -R a+rwx /usr/local/rustup /usr/local/cargo

# Instalar dependencias de Python (pika para RabbitMQ)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copiar el worker
COPY worker.py .

CMD ["python", "worker.py"]
