export default function TreePose() {
  return (
    <svg className="tree" viewBox="0 0 200 300" role="img" aria-label="Illustration of a person in tree pose">
      <circle cx="100" cy="112" r="88" fill="#f2b45a" opacity="0.14" />
      <circle cx="100" cy="46" r="19" fill="#9fd8c0" />
      <path d="M78 80 Q100 68 122 80 L113 164 Q100 172 87 164 Z" fill="#9fd8c0" />
      <g fill="none" stroke="#9fd8c0" strokeLinecap="round" strokeLinejoin="round">
        <path d="M82 84 L58 130 L96 112 M118 84 L142 130 L104 112" strokeWidth="12" />
        <path d="M107 160 L105 222 L103 280 L118 282" strokeWidth="16" />
        <path d="M93 160 L44 204 L95 226" strokeWidth="15" />
      </g>
      <path d="M100 94 L108 118 H92 Z M100 97 V118" fill="#9fd8c0" stroke="#0e2420" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M45 292 H165" stroke="#f2b45a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
