import { describe, expect, it } from "vitest";
import { advance, canContinue, goBack, initialProgress } from "@/lib/birthday/content";
describe("Birthday story interaction rules", () => {
  it("only advances when explicitly called", () => {
    expect(initialProgress.scene).toBe(0);
    expect(advance(initialProgress).scene).toBe(1);
  });
  it("requires cutting, sharing and feeding the cake before continuing", () => {
    expect(canContinue({ ...initialProgress, scene: 2, cake: 0 })).toBe(false);
    expect(canContinue({ ...initialProgress, scene: 2, cake: 1 })).toBe(false);
    expect(canContinue({ ...initialProgress, scene: 2, cake: 2 })).toBe(false);
    expect(advance({ ...initialProgress, scene: 2, cake: 3 }).scene).toBe(3);
  });
  it("reveals exactly three wishes individually on Continue", () => {
    let p = { ...initialProgress, scene: 3 };
    expect(advance(p).wish).toBe(0);
    p = advance({ ...p, wishOpened: [true, false, false] });
    expect(p.wish).toBe(1);
    expect(p.scene).toBe(3);
    p = advance({ ...p, wishOpened: [true, true, false] });
    expect(p.wish).toBe(2);
    expect(p.scene).toBe(3);
    expect(advance({ ...p, wishOpened: [true, true, true] }).scene).toBe(4);
  });
  it("has exactly two memory moments", () => {
    const second = advance({ ...initialProgress, scene: 4 });
    expect(second.scene).toBe(4);
    expect(second.memory).toBe(1);
    expect(advance(second).scene).toBe(5);
  });
  it("requires opening the letter", () => {
    expect(advance({ ...initialProgress, scene: 5 }).scene).toBe(5);
    expect(advance({ ...initialProgress, scene: 5, letterOpened: true }).scene).toBe(6);
  });
  it("preserves completed interactions on back navigation", () => {
    const p = goBack({
      ...initialProgress,
      scene: 6,
      cake: 3,
      letterOpened: true,
      wishOpened: [true, true, true],
    });
    expect(p.scene).toBe(5);
    expect(p.cake).toBe(3);
    expect(p.letterOpened).toBe(true);
    expect(p.wishOpened).toEqual([true, true, true]);
  });
  it("ends at the eighth scene", () => {
    expect(advance({ ...initialProgress, scene: 7 }).scene).toBe(7);
  });
});
