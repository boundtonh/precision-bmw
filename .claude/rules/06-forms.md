# Scheduling Form Rules

## Usage
The request form appears at the bottom of every page.
It is a REQUEST form — not a live booking system.
Simplified to the client's preferred version in Dec 2026 (from his website audit).

## Header
- Label: "Book Service"
- Headline: "Request BMW Service"
- Subheadline: "Tell us about your BMW and we'll contact you within 1 business day to arrange an appointment."

## Fields (in order) — all required
1. Full Name — text input
2. Phone Number — tel input, valid phone format
3. BMW Year and Model — free text, placeholder "Example: 2018 BMW 540i"
4. How Can We Help? — textarea

## Below the submit button
"Prefer to text or call?" with an SMS link (pre-written "I'd like to schedule an appointment.") and a tel link to 6036793883.

## Submission
- React Hook Form for validation
- Submit button: "Request Service"
- Sends to Web3Forms (fields: Name, Phone, BMW Model, How Can We Help). Web3Forms emails the client and fires the Zapier webhook that texts him.
- Fires GTM event "generate_lead" on success
- Success message: "Thanks! We've received your request and will be in touch within 1 business day to discuss your BMW and arrange an appointment."
- Success message announced via aria-live="polite"
