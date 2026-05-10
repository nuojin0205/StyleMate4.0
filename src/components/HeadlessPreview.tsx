import type { OutfitLook } from "../types";

type Props = {
  preview: OutfitLook["preview"];
  label?: string;
};

/** Editorial-style flat illustration — headless, no real faces */
export function HeadlessPreview({ preview, label }: Props) {
  const { topColor, bottomColor, outerColor, shoeColor, silhouette } = preview;
  const wideLeg = silhouette === "a-line";

  return (
    <div className="headless-preview" aria-label={label || "无头虚拟人穿搭示意"}>
      <svg viewBox="0 0 200 320" className="headless-preview__svg" role="img">
        <defs>
          <linearGradient id="skin" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E8D5C4" />
            <stop offset="100%" stopColor="#D4B8A5" />
          </linearGradient>
        </defs>
        {/* neck */}
        <ellipse cx="100" cy="68" rx="14" ry="10" fill="url(#skin)" />
        {/* shoulders */}
        <path
          d="M 60 78 Q 100 88 140 78 L 145 110 Q 100 125 55 110 Z"
          fill={topColor}
          opacity={0.95}
        />
        {/* outer layer */}
        {outerColor && (
          <path
            d="M 52 85 Q 100 98 148 85 L 158 175 Q 100 195 42 175 Z"
            fill={outerColor}
            opacity={0.88}
          />
        )}
        {/* torso top */}
        <rect
          x="68"
          y="92"
          width="64"
          height="72"
          rx="10"
          fill={topColor}
          stroke="#2F2A26"
          strokeOpacity={0.06}
          strokeWidth="1"
        />
        {/* waist hint */}
        <rect x="78" y="130" width="44" height="6" rx="2" fill="#2F2A26" opacity={0.08} />
        {/* bottom */}
        {wideLeg ? (
          <path
            d="M 72 168 L 62 270 L 92 275 L 100 190 L 108 275 L 138 270 L 128 168 Z"
            fill={bottomColor}
          />
        ) : (
          <path
            d="M 74 168 L 68 268 L 132 268 L 126 168 Z"
            fill={bottomColor}
          />
        )}
        {/* shoes */}
        <ellipse cx="82" cy="288" rx="22" ry="10" fill={shoeColor} />
        <ellipse cx="118" cy="288" rx="22" ry="10" fill={shoeColor} />
      </svg>
      <span className="headless-preview__cap">示意预览</span>
    </div>
  );
}
