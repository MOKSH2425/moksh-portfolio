export default function TreePose() {
  const paths = [
    "M100 8 C72 34 70 74 86 98",
    "M100 8 C128 34 130 74 114 98",
    "M86 98 Q100 90 114 98",
    "M86 98 C94 122 94 146 90 172",
    "M114 98 C106 122 106 146 110 172",
    "M90 172 Q100 179 110 172",
    "M110 172 C108 208 103 244 103 282 L120 284",
    "M90 172 C76 188 62 198 50 206 C68 214 86 220 101 224",
  ];
  return (
    <svg className="tree" viewBox="0 0 200 300" role="img" aria-label="Line drawing of a person in tree pose">
      <circle cx="100" cy="112" r="84" fill="#f2b45a" opacity="0.12" />
      <g fill="none" stroke="#9fd8c0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="100" cy="68" r="15" pathLength="1" />
        {paths.map((d) => (
          <path key={d} d={d} pathLength="1" />
        ))}
      </g>
      <path d="M45 288 H165" stroke="#f2b45a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
