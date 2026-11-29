"use client";

import { useState } from "react";
import { Form, Formik } from "formik";
import { KeyRound } from "lucide-react";
import { useMutation } from "@tanstack/react-query";

import { FocusFirstError, FormErrorBanner } from "@/components/common/form-error-banner";
import { FormPasswordField, FormTextField } from "@/components/common/form-text-field";
import { IconBadge } from "@/components/common/icon-badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { ApiError } from "@/lib/api/errors";
import { applyApiErrorToForm, type ApiFormErrorMap } from "@/lib/api/form-errors";
import { resetPassword, type ResetPasswordRequest } from "@/lib/api/endpoints/auth";

import { BackToLoginFooter } from "./back-to-login-footer";
import { ResetPasswordInvalidLink } from "./reset-password-invalid-link";
import { ResetPasswordSuccess } from "./reset-password-success";
import { resetPasswordInitialValues, resetPasswordSchema, type ResetPasswordValues } from "./reset-password-schema";

const RESET_API_ERRORS: ApiFormErrorMap<ResetPasswordValues> = {
  fields: { newPassword: "password" },
  codes: {},
};

function toResetRequest(values: ResetPasswordValues, token: string): ResetPasswordRequest {
  return { token, newPassword: values.password };
  // confirmPassword is UI-only — the backend rejects unknown fields with 400
}

/**
 * The reset-password card body. Swaps to a "Password updated" view after a valid submit,
 * so it owns the card header and footer too.
 */
export function ResetPasswordForm({ token }: { token: string }) {
  const [updated, setUpdated] = useState(false);
  const [linkInvalid, setLinkInvalid] = useState(false);

  const resetMutation = useMutation({ mutationFn: resetPassword });

  if (updated) return <ResetPasswordSuccess />;
  if (linkInvalid) return <ResetPasswordInvalidLink />;

  return (
    <>
      <CardHeader className="justify-items-center gap-1 px-0 text-center">
        <IconBadge icon={KeyRound} className="mb-3" />
        <CardTitle>
          <h1 className="text-heading-1">Set a new password</h1>
        </CardTitle>
      </CardHeader>

      <CardContent className="px-0">
        <Formik<ResetPasswordValues>
          initialValues={resetPasswordInitialValues}
          validationSchema={resetPasswordSchema}
          onSubmit={async (values, helpers) => {
            helpers.setStatus(undefined); // clear the previous form-level message
            try {
              await resetMutation.mutateAsync(toResetRequest(values, token));
              setUpdated(true);
            } catch (error) {
              if (error instanceof ApiError && error.status === 400 && !error.fieldErrors.length) {
                // Link expired or already used mid-form — show the same view as a missing token
                setLinkInvalid(true);
                return;
              }
              applyApiErrorToForm(error, helpers, RESET_API_ERRORS);
            }
          }}
        >
          {({ isSubmitting }) => (
            // noValidate: Yup shows errors in our style instead of browser popups
            <Form noValidate>
              <FocusFirstError />
              <FieldGroup className="gap-5">
                <FormPasswordField
                  name="password"
                  label="New password"
                  autoComplete="new-password"
                  placeholder="Enter new password"
                  required
                  showStrength
                  description="Use 8+ characters with upper and lower case letters, a number and a symbol."
                />
                <FormTextField
                  name="confirmPassword"
                  label="Confirm new password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Re-enter new password"
                  required
                />
                <FormErrorBanner />
                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Updating…" : "Update password"}
                </Button>
              </FieldGroup>
            </Form>
          )}
        </Formik>
      </CardContent>

      <BackToLoginFooter />
    </>
  );
}
