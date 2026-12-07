/**
 * BrandMint AI logo lockup: clean transparent circular symbol on the left,
 * paired directly with the "BrandMint AI" wordmark on the right.
 */
export default function BrandWordmark({
  className = "",
  size = "md",
  mark = true,
  sub,
}: {
  className?: string;
  size?: "sm" | "md";
  mark?: boolean;
  sub?: string;
}) {
  return (
    <span className={`bm-logo bm-logo-${size} ${className}`}>
      {mark && (
        <img
          src="/brandmint-symbol.png"
          alt=""
          aria-hidden="true"
          className="bm-logo-mark"
          width={size === "sm" ? 30 : 36}
          height={size === "sm" ? 30 : 36}
        />
      )}
      <span className="bm-logo-text">
        <span className="bm-wordmark">
          <span className="bm-w-brand">Brand</span>
          <span className="bm-w-mint">Mint</span>{" "}
          <span className="bm-w-ai">AI</span>
        </span>
        {sub && <small className="bm-logo-sub">{sub}</small>}
      </span>
    </span>
  );
}
