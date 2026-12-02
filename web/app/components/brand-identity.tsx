import Image from "next/image";

type Props = { className?: string };

/** Shared CodeNexus wordmark: the supplied penguin mark plus a live text label. */
export function BrandIdentity({ className = "" }: Props) {
  return (
    <span className={`brand-identity ${className}`.trim()}>
      <Image
        className="brand-identity-icon"
        src="/brand/codenexus-icon.png"
        alt=""
        width={512}
        height={512}
        sizes="40px"
        loading="eager"
      />
      <span className="brand-identity-name">CodeNexus</span>
    </span>
  );
}
