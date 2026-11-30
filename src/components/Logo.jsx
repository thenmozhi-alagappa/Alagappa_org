/**
 * Crisp, resolution-independent Alagappa Group logo.
 * - "A" mark and script tagline are vector traces (public/brand/*.svg) of the
 *   original artwork, so they stay sharp on any screen.
 * - The wordmark is real Arial text, stretched with textLength to the exact
 *   line widths of the original logo.png (coordinates measured from it).
 */
export default function Logo({ className = "", title = "Alagappa Group of Educational Institutions" }) {
  return (
    <svg
      className={`logo-svg ${className}`}
      viewBox="10 66 812 216"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <image href="/brand/mark.svg" x="17" y="72" width="208" height="187" />
      <g fontFamily="Arial, 'Helvetica Neue', Helvetica, sans-serif" fontWeight="400">
        <text x="231" y="132" fontSize="82" fill="#0B52D2" stroke="#0B52D2" strokeWidth="0.9" textLength="575" lengthAdjust="spacingAndGlyphs">
          Alagappa Group
        </text>
        <text x="226" y="197" fontSize="53" fill="#1048B6" stroke="#1048B6" strokeWidth="0.6" textLength="583" lengthAdjust="spacingAndGlyphs">
          of Educational Institutions
        </text>
      </g>
      <image href="/brand/tagline.svg" x="225" y="208" width="600" height="78" />
    </svg>
  );
}
