import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, LoaderCircle, RotateCcw, TriangleAlert } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { submitEnquiry } from "../../lib/api";
import {
  ENQUIRY_LIMITS,
  sanitizeEnquiry,
  truncateForDisplay,
  validateEnquiry,
} from "./validation";
import type { EnquiryFormData, EnquiryFormErrors } from "../../types";
import { fabricCategories } from "../../data/products";

type FormStatus = "idle" | "submitting" | "success" | "error";

const EMPTY_FORM: EnquiryFormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  category: "",
  mcq: "",
  moq: "",
  quantityUnit: "",
  message: "",
};

const inputClasses =
  "w-full rounded-lg border border-ink/15 bg-paper/60 px-4 py-3 text-base leading-relaxed text-ink placeholder:text-ink/40 transition-colors focus:border-clay focus:bg-white focus:outline-none sm:text-[15px] max-sm:px-2.5 max-sm:py-2.5 max-sm:text-[13px]";

const labelClasses = "mb-2 block text-[13px] leading-snug font-bold tracking-wide text-ink max-sm:mb-1.5 max-sm:text-[11px]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-clay-deep">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [form, setForm] = useState<EnquiryFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof EnquiryFormData, boolean>>
  >({});
  const [status, setStatus] = useState<FormStatus>("idle");
  // Honeypot for bots — real users never fill this. Kept out of
  // EnquiryFormData so it is never sent to the API.
  const [website, setWebsite] = useState("");
  // Client-side spam throttle: ignore submits within 5s of the last attempt.
  const lastSubmitRef = useRef(0);

  const isPending = status === "submitting";

  /** Errors are only shown for fields the user has interacted with
   *  (blurred) or after a submit attempt — never on initial load. */
  const visibleErrors: EnquiryFormErrors = {};
  (Object.keys(errors) as Array<keyof EnquiryFormData>).forEach((field) => {
    if (touched[field]) {
      visibleErrors[field] = errors[field];
    }
  });

  const setField = (field: keyof EnquiryFormData) => (value: string) => {
    const nextForm = { ...form, [field]: value };
    setForm(nextForm);
    // Live re-validate fields the user has already interacted with so
    // messages update/disappear as the field is corrected.
    if (touched[field]) {
      const fieldErrors = validateEnquiry(nextForm);
      setErrors((previous) => ({
        ...previous,
        [field]: fieldErrors[field],
      }));
    } else if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }
  };

  const handleBlur = (field: keyof EnquiryFormData) => () => {
    setTouched((previous) => ({ ...previous, [field]: true }));
    const fieldErrors = validateEnquiry(form);
    setErrors((previous) => ({ ...previous, [field]: fieldErrors[field] }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    // Throttle rapid re-submits (bots / double-clicks).
    const now = Date.now();
    if (now - lastSubmitRef.current < 5000 && status === "error") return;
    lastSubmitRef.current = now;

    const clean = sanitizeEnquiry(form);
    const nextErrors = validateEnquiry(clean);
    setErrors(nextErrors);
    // Mark every field as touched so all relevant errors appear after
    // an invalid submit.
    setTouched({
      name: true,
      company: true,
      email: true,
      phone: true,
      country: true,
      category: true,
      mcq: true,
      moq: true,
      quantityUnit: true,
      message: true,
    });
    if (Object.keys(nextErrors).length > 0) {
      // Move focus to the first invalid field for keyboard users.
      const firstInvalid = (
        ["name", "email", "phone", "category", "mcq", "moq", "quantityUnit", "message"] as Array<
          keyof EnquiryFormData
        >
      ).find((field) => nextErrors[field]);
      if (firstInvalid) {
        document
          .getElementById(
            firstInvalid === "message"
              ? "enquiry-message"
              : firstInvalid === "category"
                ? "enquiry-category"
                : firstInvalid === "quantityUnit"
                  ? "enquiry-quantity-unit"
                : `enquiry-${firstInvalid}`,
          )
          ?.focus({ preventScroll: false });
      }
      return;
    }

    setStatus("submitting");
    // Honeypot hit → pretend success without a network request so bots
    // get no signal. Never send the honeypot value anywhere.
    if (website.trim()) {
      window.setTimeout(() => setStatus("success"), 600);
      return;
    }
    setForm(clean);
    submitEnquiry(clean)
      .then(() => setStatus("success"))
      .catch(() => setStatus("error"));
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setTouched({});
    setStatus("idle");
    setWebsite("");
    lastSubmitRef.current = 0;
  };

  if (status === "success") {
    const displayName =
      truncateForDisplay(form.name.split(/\s+/)[0] || "", 40) || "there";
    const displayEmail = truncateForDisplay(form.email, 60);
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-full min-h-[26rem] flex-col items-center justify-center rounded-xl border border-ink/10 bg-white p-10 text-center shadow-card"
      >
        <CheckCircle2 className="size-14 text-clay" strokeWidth={1.5} />
        <h3 className="mt-6 font-display text-3xl font-medium">Enquiry received.</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed break-words text-ink/65">
          Thank you, {displayName}. Our sourcing team will review
          your requirement and reply to <strong>{displayEmail}</strong> shortly.
        </p>
        <Button variant="outlineLight" className="mt-8" onClick={handleReset}>
          <RotateCcw className="size-3.5" strokeWidth={2.25} />
          Send Another Enquiry
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="enquiry-form-heading"
      className="rounded-xl border border-ink/10 bg-white p-6 shadow-card sm:p-9 max-sm:p-4"
    >
      <div className="mb-7 max-sm:mb-5">
        <h3
          id="enquiry-form-heading"
          className="font-display text-2xl font-medium tracking-tight text-ink sm:text-[1.75rem]"
        >
          Tell us what you need.
        </h3>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        <div>
          <label htmlFor="enquiry-name" className={labelClasses}>
            Name <span aria-hidden="true" className="text-clay">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={ENQUIRY_LIMITS.name.max}
            value={form.name}
            onChange={(event) => setField("name")(event.target.value)}
            onBlur={handleBlur("name")}
            aria-invalid={Boolean(visibleErrors.name)}
            aria-describedby={visibleErrors.name ? "enquiry-name-error" : undefined}
            placeholder="Your full name"
            className={inputClasses}
          />
          <FieldError id="enquiry-name-error" message={visibleErrors.name} />
        </div>

        <div>
          <label htmlFor="enquiry-company" className={labelClasses}>
            Company
          </label>
          <input
            id="enquiry-company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={ENQUIRY_LIMITS.company.max}
            value={form.company}
            onChange={(event) => setField("company")(event.target.value)}
            placeholder="Company / brand"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="enquiry-email" className={labelClasses}>
            Email <span aria-hidden="true" className="text-clay">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={ENQUIRY_LIMITS.email.max}
            value={form.email}
            onChange={(event) => setField("email")(event.target.value)}
            onBlur={handleBlur("email")}
            aria-invalid={Boolean(visibleErrors.email)}
            aria-describedby={visibleErrors.email ? "enquiry-email-error" : undefined}
            placeholder="you@company.com"
            className={inputClasses}
          />
          <FieldError id="enquiry-email-error" message={visibleErrors.email} />
        </div>

        <div>
          <label htmlFor="enquiry-phone" className={labelClasses}>
            Phone / WhatsApp
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={ENQUIRY_LIMITS.phone.max}
            value={form.phone}
            onChange={(event) => setField("phone")(event.target.value)}
            onBlur={handleBlur("phone")}
            aria-invalid={Boolean(visibleErrors.phone)}
            aria-describedby={visibleErrors.phone ? "enquiry-phone-error" : undefined}
            placeholder="+00 000 000 000"
            className={inputClasses}
          />
          <FieldError id="enquiry-phone-error" message={visibleErrors.phone} />
        </div>

        <div>
          <label htmlFor="enquiry-country" className={labelClasses}>
            Country
          </label>
          <input
            id="enquiry-country"
            name="country"
            type="text"
            autoComplete="country-name"
            maxLength={ENQUIRY_LIMITS.country.max}
            value={form.country}
            onChange={(event) => setField("country")(event.target.value)}
            placeholder="Where should we ship?"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="enquiry-category" className={labelClasses}>
            Fabric Category <span aria-hidden="true" className="text-clay">*</span>
          </label>
          <select
            id="enquiry-category"
            name="category"
            required
            value={form.category}
            onChange={(event) => setField("category")(event.target.value)}
            onBlur={handleBlur("category")}
            aria-invalid={Boolean(visibleErrors.category)}
            aria-describedby={visibleErrors.category ? "enquiry-category-error" : undefined}
            className={`${inputClasses} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2212%22%20height%3D%228%22%3E%3Cpath%20d%3D%22M1%201l5%205%205-5%22%20stroke%3D%22%2323201a%22%20stroke-width%3D%222%22%20fill%3D%22none%22/%3E%3C/svg%3E')] bg-[position:right_1rem_center] bg-no-repeat pr-10 ${form.category ? "" : "text-ink/40"}`}
          >
            <option value="" disabled>
              Select a category
            </option>
            {fabricCategories.map((category) => (
              <option key={category.id} value={category.title}>
                {category.title}
              </option>
            ))}
            <option value="Other / Multiple">Other / Multiple</option>
          </select>
          <FieldError id="enquiry-category-error" message={visibleErrors.category} />
        </div>

        <div className="col-span-2">
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <div>
              <label htmlFor="enquiry-mcq" className={labelClasses}>
                MCQ <span className="font-normal text-ink/50">(minimum colour quantity)</span>
              </label>
              <input
                id="enquiry-mcq"
                name="mcq"
                type="text"
                inputMode="numeric"
                maxLength={15}
                value={form.mcq}
                onChange={(event) => setField("mcq")(event.target.value)}
                onBlur={handleBlur("mcq")}
                aria-invalid={Boolean(visibleErrors.mcq)}
                aria-describedby={visibleErrors.mcq ? "enquiry-mcq-error" : "enquiry-quantity-hint"}
                placeholder="e.g. 1,000"
                className={inputClasses}
              />
              <FieldError id="enquiry-mcq-error" message={visibleErrors.mcq} />
            </div>

            <div>
              <label htmlFor="enquiry-moq" className={labelClasses}>
                MOQ <span className="font-normal text-ink/50">(minimum order quantity)</span>
              </label>
              <input
                id="enquiry-moq"
                name="moq"
                type="text"
                inputMode="numeric"
                maxLength={15}
                value={form.moq}
                onChange={(event) => setField("moq")(event.target.value)}
                onBlur={handleBlur("moq")}
                aria-invalid={Boolean(visibleErrors.moq)}
                aria-describedby={visibleErrors.moq ? "enquiry-moq-error" : "enquiry-quantity-hint"}
                placeholder="e.g. 3,000"
                className={inputClasses}
              />
              <FieldError id="enquiry-moq-error" message={visibleErrors.moq} />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-5 sm:items-end">
            <div>
              <label htmlFor="enquiry-quantity-unit" className={labelClasses}>
                Unit for MCQ and MOQ
              </label>
              <select
                id="enquiry-quantity-unit"
                name="quantityUnit"
                value={form.quantityUnit}
                onChange={(event) => setField("quantityUnit")(event.target.value)}
                onBlur={handleBlur("quantityUnit")}
                aria-invalid={Boolean(visibleErrors.quantityUnit)}
                aria-describedby={visibleErrors.quantityUnit ? "enquiry-quantity-unit-error" : "enquiry-quantity-hint"}
                className={`${inputClasses} ${form.quantityUnit ? "" : "text-ink/40"}`}
              >
                <option value="">Select kilograms or yards</option>
                <option value="kg">Kilograms (kg)</option>
                <option value="yards">Yards</option>
              </select>
              <FieldError id="enquiry-quantity-unit-error" message={visibleErrors.quantityUnit} />
            </div>
            <p id="enquiry-quantity-hint" className="col-span-2 pb-3 text-xs leading-relaxed text-ink/50 max-sm:pb-0">
              Add MCQ, MOQ, or both. Use kilograms or yards for the quantities.
            </p>
          </div>
        </div>

        <div className="col-span-2">
          <label htmlFor="enquiry-message" className={labelClasses}>
            Fabric Requirement <span aria-hidden="true" className="text-clay">*</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            required
            rows={4}
            maxLength={ENQUIRY_LIMITS.message.max}
            value={form.message}
            onChange={(event) => setField("message")(event.target.value)}
            onBlur={handleBlur("message")}
            aria-invalid={Boolean(visibleErrors.message)}
            aria-describedby={
              visibleErrors.message ? "enquiry-message-error" : "enquiry-message-hint"
            }
            placeholder="Construction, composition, weight (GSM), width, quantity and target delivery window — as much detail as you have."
            className={`${inputClasses} resize-y`}
          />
          {!visibleErrors.message && (
            <p id="enquiry-message-hint" className="mt-1.5 text-xs text-ink/45">
              The more specific your brief, the faster our first proposal.
            </p>
          )}
          <FieldError id="enquiry-message-error" message={visibleErrors.message} />
        </div>
      </div>

      {/* Honeypot anti-spam: hidden from users, bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          autoComplete="off"
          tabIndex={-1}
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div
              role="alert"
              className="mt-5 flex items-start gap-3 rounded-lg border border-clay/30 bg-clay/5 p-4"
            >
              <TriangleAlert className="mt-0.5 size-4 shrink-0 text-clay-deep" strokeWidth={2} />
              <p className="text-xs leading-relaxed text-clay-deep">
                Something went wrong while sending your enquiry. Please try again — or
                email us directly if the issue persists.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        type="submit"
        size="lg"
        className="mt-7 w-full sm:w-auto"
        disabled={isPending}
        ariaLabel="Submit fabric enquiry"
      >
        {isPending ? (
          <>
            <LoaderCircle className="size-4 animate-spin" strokeWidth={2.25} />
            Sending…
          </>
        ) : (
          <>
            Submit Enquiry
            <ArrowRight className="size-4" strokeWidth={2.25} />
          </>
        )}
      </Button>
    </form>
  );
}
