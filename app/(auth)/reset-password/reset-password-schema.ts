import * as yup from "yup";

import { confirmPasswordRule, newPasswordRule } from "@/lib/validation/rules";

// Same rule as signup (newPasswordRule), not the design's checklist.
export const resetPasswordSchema = yup.object({
  password: newPasswordRule,
  confirmPassword: confirmPasswordRule("password"),
});

export type ResetPasswordValues = yup.InferType<typeof resetPasswordSchema>;

export const resetPasswordInitialValues: ResetPasswordValues = {
  password: "",
  confirmPassword: "",
};
