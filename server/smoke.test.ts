import { describe, expect, it } from "vitest";
import { UNAUTHED_ERR_MSG } from "../shared/const";

describe("shared const", () => {
  it("exports UNAUTHED_ERR_MSG", () => {
    expect(typeof UNAUTHED_ERR_MSG).toBe("string");
  });
});
