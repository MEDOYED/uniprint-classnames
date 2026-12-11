import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  describe("strings only", () => {
    it("should return an empty string when no arguments are provided", () => {
      const result = cn();
      expect(result).toBe("");
    });

    it("should return a single class name without changes", () => {
      const result = cn("someClassName");
      expect(result).toBe("someClassName");
    });

    it("should join multiple class names with a single space", () => {
      const result = cn("button", "primary", "large");
      expect(result).toBe("button primary large");
    });

    it("should ignore empty class name string", () => {
      const result = cn("button", "", "primary");
      expect(result).toBe("button primary");
    });

    it("should ignore empty class name string with spaces: '    '", () => {
      const result = cn("button", "   ", "primary");
      expect(result).toBe("button primary");
    });

    it("should trim spaces at the beginning and at the end of class name string", () => {
      const result = cn("  button ", " primary   ");
      expect(result).toBe("button primary");
    });
  });

  describe("falsy values", () => {
    it("should correctly handle and ignore undefined values", () => {
      const result = cn("button", undefined, "active");
      expect(result).toBe("button active");
    });

    it("should correctly handle and ignore null values", () => {
      const result = cn("button", null, "active");
      expect(result).toBe("button active");
    });

    it("should return an empty string when all arguments are falsy or empty", () => {
      const result = cn(false && "button", null, "", undefined);
      expect(result).toBe("");
    });
  });

  describe("conditions", () => {
    it("should ignore boolean (false) params when conditions work", () => {
      const isActive = false;
      const result = cn(isActive && "active", "button");
      expect(result).toBe("button");
    });

    it("should handle different conditions", () => {
      const isActive = true;
      const isPrimary = true;
      const result = cn(
        isActive && "active",
        "button",
        isPrimary ? "primary" : "secondary",
      );
      expect(result).toBe("active button primary");
    });

    it("should ignore boolean true and not convert it to 'true' string", () => {
      const result = cn("button", true, "active");
      expect(result).toBe("button active");
    });
  });

  describe("objects", () => {
    it("should include keys with truthy values and ignore keys with falsy values", () => {
      const result = cn("button", {
        active: true,
        ignoredClass: false,
      });
      expect(result).toBe("button active");
    });

    it("should ignore falsy values in object (undefined, null, 0, empty string)", () => {
      const result = cn("button", {
        ["active"]: undefined,
        ["primary"]: null,
        ["disabled"]: 0,
        ["secondary"]: "",
      });
      expect(result).toBe("button");
    });

    it("should handle truthy non-boolean values in object", () => {
      const result = cn("button", {
        ["active"]: new Date(),
        ["primary"]: 14,
        ["name"]: "Max",
      });
      expect(result).toBe("button active primary name");
    });

    it("should return an empty string for an empty object", () => {
      const result = cn({});
      expect(result).toBe("");
    });

    it("should ignore an empty object", () => {
      const result = cn("button", {});
      expect(result).toBe("button");
    });

    it("should trim spaces from object keys", () => {
      const result = cn("button", {
        ["active  "]: true,
        ["  primary"]: 14,
        ["   name   "]: "Max",
      });
      expect(result).toBe("button active primary name");
    });

    it("should ignore empty string object keys and empty string with spaces object keys even with truthy values", () => {
      const result = cn("button", { [""]: true, ["    "]: true });
      expect(result).toBe("button");
    });

    it("should handle correctly a few objects", () => {
      const result = cn(
        "button",
        { active: true, falseClass: false },
        { primary: 4, secondFalseClass: 0 },
      );
      expect(result).toBe("button active primary");
    });
  });

  describe("mixed arguments", () => {
    it("should correctly handle a combination of strings, booleans, undefined, and objects", () => {
      const isOdd = true;
      const result = cn(
        "button",
        {
          ["active  "]: true,
          ["  primary"]: 14,
          ["undefinedClass"]: undefined,
        },
        isOdd && "isOdd",
        true,
        false,
        undefined,
      );
      expect(result).toBe("button active primary isOdd");
    });
  });
});
