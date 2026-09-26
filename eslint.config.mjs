import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [...nextVitals];
eslintConfig.push({
  files: ["app/layout.js"],
  rules: { "@next/next/no-page-custom-font": "off" },
});

export default eslintConfig;
