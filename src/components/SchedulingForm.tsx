"use client";
import { useState, useRef } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import SectionHeader from "./SectionHeader";
import { sendGTMEvent } from "@next/third-parties/google";

// Simplified request form chosen by the client (Dec 2026): name, phone, BMW, and what they need.
interface FormValues {
  fullName: string;
  phone: string;
  bmwModel: string;
  message: string;
}

// Web3Forms access key. Public by design: it only allows sending to the inbox it was issued for.
const WEB3FORMS_ACCESS_KEY = "1526608b-df93-4dca-b701-d41831c45044";

export default function SchedulingForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const botcheckRef = useRef<HTMLInputElement>(null);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setSubmitting(true);
    setSubmitError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New service request — ${data.bmwModel} — ${data.fullName}`,
          from_name: "Precision BMW Repair Website",
          botcheck: botcheckRef.current?.checked ?? false,
          "Name": data.fullName,
          "Phone": data.phone,
          "BMW Model": data.bmwModel,
          "How Can We Help": data.message,
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message);
      setSubmitted(true);
      // Conversion event for GTM → GA4 (needs a "generate_lead" custom-event trigger in GTM)
      sendGTMEvent({ event: "generate_lead", form: "service_request" });
    } catch {
      setSubmitError(
        "Sorry, we couldn't send your request. Please try again, or call or text us at 603-679-3883."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section className="form-section">
        <div className="container">
          <div
            aria-live="polite"
            style={{
              background: "rgba(28,105,212,0.08)",
              border: "1px solid var(--color-accent)",
              borderRadius: "4px",
              padding: "48px 32px",
              textAlign: "center",
              maxWidth: "640px",
              margin: "0 auto",
            }}
          >
            <p
              style={{
                fontSize: "clamp(16px, 2vw, 20px)",
                fontWeight: 700,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: "#fff",
                marginBottom: "12px",
              }}
            >
              Request Received
            </p>
            <p style={{ color: "var(--color-muted)", lineHeight: 1.7 }}>
              Thanks! We&rsquo;ve received your request and will be in touch within
              1 business day to discuss your BMW and arrange an appointment.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="form-section" id="schedule">
      <div className="container">
        <SectionHeader
          label="Book Service"
          headline="Request BMW Service"
          subheadline="Tell us about your BMW and we'll contact you within 1 business day to arrange an appointment."
          centered
        />

        <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ maxWidth: "760px", margin: "0 auto" }}>
          {/* Honeypot for Web3Forms spam filtering, hidden from people and screen readers */}
          <input
            type="checkbox"
            ref={botcheckRef}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: "none" }}
          />
          <div className="form-grid">
            {/* Full Name */}
            <div className="form-group">
              <label htmlFor="fullName" className="form-label">
                Full Name<span className="required-star">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                aria-required="true"
                placeholder="Your name"
                aria-describedby={errors.fullName ? "fullName-error" : undefined}
                className={`form-input${errors.fullName ? " error" : ""}`}
                {...register("fullName", { required: "Please enter your name." })}
              />
              {errors.fullName && (
                <span id="fullName-error" className="form-error" role="alert">
                  {errors.fullName.message}
                </span>
              )}
            </div>

            {/* Phone */}
            <div className="form-group">
              <label htmlFor="phone" className="form-label">
                Phone Number<span className="required-star">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                aria-required="true"
                placeholder="(603) 000-0000"
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={`form-input${errors.phone ? " error" : ""}`}
                {...register("phone", {
                  required: "Please enter your phone number.",
                  pattern: {
                    value: /^[+\d][\d\s\-().]{6,}$/,
                    message: "Please enter a valid phone number.",
                  },
                })}
              />
              {errors.phone && (
                <span id="phone-error" className="form-error" role="alert">
                  {errors.phone.message}
                </span>
              )}
            </div>

            {/* BMW Year and Model */}
            <div className="form-group full">
              <label htmlFor="bmwModel" className="form-label">
                BMW Year and Model<span className="required-star">*</span>
              </label>
              <input
                id="bmwModel"
                type="text"
                autoComplete="off"
                aria-required="true"
                placeholder="Example: 2018 BMW 540i"
                aria-describedby={errors.bmwModel ? "bmwModel-error" : undefined}
                className={`form-input${errors.bmwModel ? " error" : ""}`}
                {...register("bmwModel", { required: "Please enter your BMW's year and model." })}
              />
              {errors.bmwModel && (
                <span id="bmwModel-error" className="form-error" role="alert">
                  {errors.bmwModel.message}
                </span>
              )}
            </div>

            {/* How can we help? */}
            <div className="form-group full">
              <label htmlFor="message" className="form-label">
                How Can We Help?<span className="required-star">*</span>
              </label>
              <textarea
                id="message"
                rows={5}
                aria-required="true"
                placeholder="Tell us about your BMW's service needs..."
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`form-input form-textarea${errors.message ? " error" : ""}`}
                {...register("message", { required: "Please tell us what your BMW needs." })}
              />
              {errors.message && (
                <span id="message-error" className="form-error" role="alert">
                  {errors.message.message}
                </span>
              )}
            </div>
          </div>

          <div style={{ marginTop: "32px", textAlign: "center" }}>
            <button
              type="submit"
              className="btn-primary form-submit"
              style={{ minWidth: "220px", opacity: submitting ? 0.7 : 1 }}
              disabled={submitting}
              aria-busy={submitting}
            >
              {submitting ? "Sending…" : "Request Service"}
            </button>
            {submitError && (
              <p className="form-error" role="alert" style={{ marginTop: "16px" }}>
                {submitError}
              </p>
            )}
            <p style={{ marginTop: "20px", fontSize: "14px", color: "var(--color-muted)" }}>
              Prefer to text or call?{" "}
              <a
                href="sms:6036793883?body=I'd%20like%20to%20schedule%20an%20appointment."
                style={{ color: "#fff", fontWeight: 500, textDecoration: "underline", textUnderlineOffset: "3px" }}
              >
                Text
              </a>{" "}
              or{" "}
              <a href="tel:6036793883" style={{ color: "#fff", fontWeight: 500, textDecoration: "underline", textUnderlineOffset: "3px" }}>
                call
              </a>{" "}
              603-679-3883
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
