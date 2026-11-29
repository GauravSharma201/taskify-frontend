import { FormCheckbox } from "@/components/common/form-checkbox";
import { FocusFirstError, FormErrorBanner } from "@/components/common/form-error-banner";
import { FormPasswordField, FormTextField } from "@/components/common/form-text-field";
import { TextLink } from "@/components/common/text-link";
import { Button } from "@/components/ui/button";

import { DemoFormik } from "../form-demos";
import { Demo, Showcase } from "../gallery";

export function FormOtherSection() {
  return (
    <>
      <Showcase
        id="form-checkbox"
        summary="Checkbox + label bound to a boolean Formik field (uses setValue; Radix has no onChange). `label` can hold links; an error shows once touched (e.g. must-accept terms)."
      >
        <Demo label="states">
          <DemoFormik initialValues={{ "fc-off": false }}>
            <FormCheckbox name="fc-off" label="Unchecked" />
          </DemoFormik>
          <DemoFormik initialValues={{ "fc-on": true }}>
            <FormCheckbox name="fc-on" label="Checked" />
          </DemoFormik>
          <DemoFormik initialValues={{ "fc-disabled": false }}>
            <FormCheckbox name="fc-disabled" label="Disabled" disabled />
          </DemoFormik>
        </Demo>
        <Demo label="label with links Â· touched with error" className="grid max-w-md gap-5">
          <DemoFormik initialValues={{ "fc-terms": false }} rules={{ "fc-terms": "acceptTerms" }}>
            <FormCheckbox
              name="fc-terms"
              label={
                <>
                  I agree to the <TextLink href="/terms" className="font-normal">Terms of service</TextLink> and{" "}
                  <TextLink href="/privacy" className="font-normal">Privacy policy</TextLink>.
                </>
              }
            />
          </DemoFormik>
          <DemoFormik
            initialValues={{ "fc-terms-error": false }}
            rules={{ "fc-terms-error": "acceptTerms" }}
            initialTouched={{ "fc-terms-error": true }}
            initialErrors={{ "fc-terms-error": "Agree to the Terms of service and Privacy policy to continue." }}
          >
            <FormCheckbox name="fc-terms-error" label="I agree to the Terms of service and Privacy policy." />
          </DemoFormik>
        </Demo>
      </Showcase>

      <Showcase
        id="form-error-banner"
        summary="FormErrorBanner shows Formik `status.formError`. FocusFirstError (same file, renders nothing) focuses the first invalid field after a failed submit."
      >
        <Demo label="banner with a message" className="grid max-w-md gap-3">
          <DemoFormik initialValues={{}} initialStatus={{ formError: "Sign-in isnâ€™t connected to a backend yet." }}>
            <FormErrorBanner />
          </DemoFormik>
        </Demo>
        <Demo label="FocusFirstError Â· submit empty, focus jumps to Email" className="grid max-w-md gap-3">
          <DemoFormik initialValues={{ "ff-email": "", "ff-password": "" }} rules={{ "ff-email": "email", "ff-password": "password" }}>
            <div className="flex flex-col gap-4">
              <FocusFirstError />
              <FormTextField name="ff-email" label="Email" type="email" required />
              <FormPasswordField name="ff-password" label="Password" required />
              <Button type="submit" className="w-fit">
                Submit
              </Button>
            </div>
          </DemoFormik>
        </Demo>
      </Showcase>
    </>
  );
}
