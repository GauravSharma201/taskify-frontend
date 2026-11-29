import { FormPasswordField, FormTextField } from "@/components/common/form-text-field";
import { TextLink } from "@/components/common/text-link";

import { DemoFormik } from "../form-demos";
import { Demo, Showcase } from "../gallery";

export function FormFieldsSection() {
  return (
    <>
      <Showcase
        id="form-text-field"
        summary="Formik-aware Label + Input + optional `description` hint + error. Reads value, error and touched from Formik by `name`; the error shows once the field is touched. Render inside <Formik>."
      >
        <Demo label="states" className="grid max-w-md gap-5">
          <DemoFormik initialValues={{ "ft-empty": "" }} rules={{ "ft-empty": "email" }}>
            <FormTextField
              name="ft-empty"
              label="Empty Â· required (blur it to validate)"
              type="email"
              placeholder="you@company.com"
              required
            />
          </DemoFormik>
          <DemoFormik
            initialValues={{ "ft-error": "not-an-email" }}
            rules={{ "ft-error": "email" }}
            initialTouched={{ "ft-error": true }}
            initialErrors={{ "ft-error": "Enter a valid email address, like you@company.com." }}
          >
            <FormTextField name="ft-error" label="Touched with error" type="email" required />
          </DemoFormik>
          <DemoFormik initialValues={{ "ft-value": "Grace Song" }} rules={{ "ft-value": "name" }}>
            <FormTextField name="ft-value" label="Optional Â· with value" />
          </DemoFormik>
          <DemoFormik initialValues={{ "ft-description": "" }} rules={{ "ft-description": "organisationName" }}>
            <FormTextField
              name="ft-description"
              label="With description"
              placeholder="e.g. Acme Engineering"
              required
              description={
                <>
                  Your URL: <span className="font-semibold text-ink">taskify.app/your-organisation</span>
                </>
              }
            />
          </DemoFormik>
          <DemoFormik initialValues={{ "ft-disabled": "you@company.com" }}>
            <FormTextField name="ft-disabled" label="Disabled" disabled />
          </DemoFormik>
        </Demo>
      </Showcase>

      <Showcase
        id="form-password-field"
        summary="FormTextField with PasswordInput (Show / Hide). `labelAside` puts a link on the label row; `showStrength` adds the strength meter (type to see it fill)."
      >
        <Demo label="states" className="grid max-w-md gap-5">
          <DemoFormik initialValues={{ "fp-empty": "" }} rules={{ "fp-empty": "password" }}>
            <FormPasswordField
              name="fp-empty"
              label="Password"
              placeholder="Enter password"
              required
              labelAside={
                <TextLink href="/forgot-password" className="text-label">
                  Forgot password?
                </TextLink>
              }
            />
          </DemoFormik>
          <DemoFormik
            initialValues={{ "fp-error": "short" }}
            rules={{ "fp-error": "newPassword" }}
            initialTouched={{ "fp-error": true }}
            initialErrors={{ "fp-error": "Use at least 8 characters." }}
          >
            <FormPasswordField name="fp-error" label="New password Â· touched with error" required />
          </DemoFormik>
          <DemoFormik initialValues={{ "fp-strength": "" }} rules={{ "fp-strength": "newPassword" }}>
            <FormPasswordField
              name="fp-strength"
              label="New password Â· showStrength + description"
              placeholder="Create a password"
              required
              showStrength
              description="Use 8+ characters with upper and lower case letters, a number and a symbol."
            />
          </DemoFormik>
          <DemoFormik initialValues={{ "fp-strength-typed": "Abcdefg1" }} rules={{ "fp-strength-typed": "newPassword" }}>
            <FormPasswordField
              name="fp-strength-typed"
              label="showStrength Â· typed (3 of 4)"
              required
              showStrength
              description="Use 8+ characters with upper and lower case letters, a number and a symbol."
            />
          </DemoFormik>
          <DemoFormik initialValues={{ "fp-disabled": "secret-password" }}>
            <FormPasswordField name="fp-disabled" label="Disabled" disabled />
          </DemoFormik>
        </Demo>
      </Showcase>
    </>
  );
}
