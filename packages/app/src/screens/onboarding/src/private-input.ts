// free signals: https://194-242-56-10.sslip.io/m/gh
/**
 * Keeps browsers, password managers and mobile keyboards from storing,
 * correcting or learning what is typed into a secret field.
 */
export const PRIVATE_INPUT = {
  autoComplete: "off",
  autoCorrect: "off",
  autoCapitalize: "none",
  spellCheck: false,
  "data-1p-ignore": "",
  "data-lpignore": "true",
  "data-bwignore": "",
  "data-form-type": "other",
} as const;
