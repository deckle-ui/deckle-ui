export default {
  rules: {
    "color-no-invalid-hex": true,
    "declaration-property-value-disallowed-list": {
      "text-transform": ["uppercase"],
      "backdrop-filter": ["/.*/"],
      "-webkit-backdrop-filter": ["/.*/"],
    },
    "color-hex-length": null,
    "function-disallowed-list": ["linear-gradient", "radial-gradient", "conic-gradient"],
    "media-feature-name-value-allowed-list": {
      "prefers-color-scheme": ["light"],
    },
  },
};
