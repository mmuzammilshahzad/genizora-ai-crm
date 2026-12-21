import { describe, expect, it } from "vitest";
import { getTemplate } from "./templates";
import { validateStepsForActivation, validateTriggerForActivation } from "./validate";

describe("Genizora repeat purchase draft", () => {
  it("starts only on an explicitly configured delivery tag", () => {
    const template = getTemplate("repeat_purchase_30d")!;
    expect(template.trigger_type).toBe("tag_added");
    expect(validateTriggerForActivation(template.trigger_type, template.trigger_config))
      .toEqual(expect.arrayContaining([expect.objectContaining({ path: "trigger.tag_id" })]));
  });

  it("waits 30 days then sends only on the positive consent branch", () => {
    const template = getTemplate("repeat_purchase_30d")!;
    expect(template.steps).toEqual([
      { step_type: "wait", step_config: { amount: 30, unit: "days" } },
      { step_type: "condition", step_config: { subject: "tag_presence", operand: "" } },
      { step_type: "send_template", step_config: { template_name: "", language: "en" }, parent_index: 1, branch: "yes" },
    ]);
    const invalid = validateStepsForActivation(
      template.steps.map((step) => ({
        step_type: step.step_type,
        step_config: step.step_config as Record<string, unknown>,
      })),
    );
    expect(invalid.map((issue) => issue.path)).toEqual([
      "steps[1].operand",
      "steps[2].template_name",
    ]);
  });

  it("supports configured tags and an approved template name structurally", () => {
    expect(validateTriggerForActivation("tag_added", { tag_id: "delivery-tag" })).toEqual([]);
    expect(validateStepsForActivation([
      { step_type: "wait", step_config: { amount: 30, unit: "days" } },
      { step_type: "condition", step_config: { subject: "tag_presence", operand: "marketing-consent" }, branches: {
        yes: [{ step_type: "send_template", step_config: { template_name: "repeat_purchase", language: "en" } }],
        no: [],
      } },
    ])).toEqual([]);
  });
});
