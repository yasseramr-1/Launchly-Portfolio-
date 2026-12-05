import { describe, expect, it } from "vitest";
import { caseStudies } from "@/components/launchly/data";

describe("Project results", () => {
  it("uses the supplied Dar Attar conversion rates of 1.7% before and 4% after", () => {
    const project = caseStudies.find((item) => item.name === "Dar Attar");
    expect(project?.conversionResult).toEqual({ before: 1.7, after: 4 });
  });
  it("uses HeoMed's confirmed sales multiplier of 3", () => {
    const project = caseStudies.find((item) => item.name === "HeoMed");
    expect(project?.salesResult?.multiplier).toBe(3);
  });
});