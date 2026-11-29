"use client";

import { useState } from "react";
import { Form, Formik } from "formik";
import { KeyRound } from "lucide-react";

import { FocusFirstError, FormErrorBanner } from "@/components/common/form-error-banner";
import { FormPasswordField, FormTextField } from "@/components/common/form-text-field";
import { IconBadge } from "@/components/common/icon-badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";

import { BackToLoginFooter } from "./back-to-login-footer";
import { ResetPasswordSuccess } from "./reset-password-success";
import { resetPasswordInitialValues, resetPasswordSchema, type ResetPasswordValues } from "./reset-password-schema";

/**
 * The reset-password card body. Swaps to a "Password updated" view after a valid submit,
 * so it owns the card header and footer too.
 */
export function ResetPasswordForm() {
  const [updated, setUpdated] = useState(false);

  if (updated) return <ResetPasswordSuccess />;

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
          onSubmit={async (_values, { setStatus }) => {
            setStatus(undefined); // clear the previous form-level message
            // `_values` is valid here: Yup already ran.
            // TODO: connect to backend (POST /auth/reset-password { token, newPassword })
            setUpdated(true);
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
