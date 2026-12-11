import { describe, expect, it } from "vite-plus/test";

import { isEncryptionAvailable } from "./ElectronSafeStorage.ts";

describe("ElectronSafeStorage", () => {
  it("enables Electron plaintext fallback when encryption is unavailable", () => {
    let fallbackEnabled = false;
    const available = isEncryptionAvailable({
      isEncryptionAvailable: () => fallbackEnabled,
      setUsePlainTextEncryption: (enabled) => {
        fallbackEnabled = enabled;
      },
    });

    expect(available).toBe(true);
    expect(fallbackEnabled).toBe(true);
  });

  it("does not enable plaintext fallback when encryption is available", () => {
    let fallbackEnabled = false;
    const available = isEncryptionAvailable({
      isEncryptionAvailable: () => true,
      setUsePlainTextEncryption: (enabled) => {
        fallbackEnabled = enabled;
      },
    });

    expect(available).toBe(true);
    expect(fallbackEnabled).toBe(false);
  });
});
