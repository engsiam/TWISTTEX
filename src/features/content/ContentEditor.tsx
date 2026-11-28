import { useEffect, useRef, useState } from "react";
import { Download, ImagePlus, Pencil, Plus, RotateCcw, Upload, X } from "lucide-react";
import { isWhatsAppUrl, normalizeSiteContent, PLACEHOLDER_WHATSAPP_URL, useSiteContent } from "./SiteContentProvider";

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-ink/15 bg-white px-3 py-2.5 text-sm text-ink outline-none transition focus:border-clay focus:ring-2 focus:ring-clay/15";
const labelClass = "block text-xs font-semibold text-ink/75";

export function ContentEditor() {
  const { content, setContent, resetContent } = useSiteContent();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [triggerVisible, setTriggerVisible] = useState(true);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const uploadRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setEditMode(new URLSearchParams(window.location.search).get("edit") === "1");
  }, []);

  useEffect(() => {
    const updateVisibility = () => setTriggerVisible(window.scrollY < 120);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [open]);

  if (!editMode) return null;

  const update = <K extends keyof typeof content>(key: K, value: (typeof content)[K]) => {
    setContent((current) => ({ ...current, [key]: value }));
    setMessage("Draft saved in this browser.");
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "twisttex-site-content.json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage("Content JSON exported.");
  };

  const importJson = async (file?: File) => {
    if (!file) return;
    try {
      const imported = normalizeSiteContent(JSON.parse(await file.text()));
      setContent(imported);
      setMessage("Content JSON imported and previewed.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not read this content file.");
    } finally {
      if (uploadRef.current) uploadRef.current.value = "";
    }
  };

  const updateSwatch = (index: number, key: "title" | "note" | "image", value: string) => {
    update(
      "showcaseSwatches",
      content.showcaseSwatches.map((swatch, itemIndex) =>
        itemIndex === index ? { ...swatch, [key]: value } : swatch
      )
    );
  };

  const updateFabricCategory = (index: number, key: "title" | "description", value: string) => {
    update(
      "fabricCategories",
      content.fabricCategories.map((category, itemIndex) =>
        itemIndex === index ? { ...category, [key]: value } : category
      )
    );
  };

  const updateFabricTags = (index: number, key: "tags" | "futureTags", value: string) => {
    const tags = value.split(",").map((tag) => tag.trim()).filter(Boolean);
    update(
      "fabricCategories",
      content.fabricCategories.map((category, itemIndex) =>
        itemIndex === index ? { ...category, [key]: tags } : category
      )
    );
  };

  const updateCertification = (index: number, key: "name" | "logoSrc", value: string) => {
    update(
      "certifications",
      content.certifications.map((mark, itemIndex) =>
        itemIndex === index ? { ...mark, [key]: value } : mark
      )
    );
  };

  const updateBuyer = (index: number, key: "name" | "market" | "logoSrc", value: string) => {
    update(
      "buyers",
      content.buyers.map((buyer, itemIndex) =>
        itemIndex === index ? { ...buyer, [key]: value } : buyer
      )
    );
  };

  const updateMinimum = (key: keyof typeof content.sampleMinimumReference, value: string) => {
    update("sampleMinimumReference", {
      ...content.sampleMinimumReference,
      [key]: value,
    });
  };

  const updateRoute = (index: number, key: "location" | "shortLabel" | "title" | "description", value: string) => {
    update(
      "logisticsRoute",
      content.logisticsRoute.map((stage, itemIndex) =>
        itemIndex === index ? { ...stage, [key]: value } : stage
      )
    );
  };

  const updateSourcingRegion = (index: number, key: "name" | "left" | "top", value: string) => {
    const nextValue = key === "name" ? value : Number(value);
    if (key !== "name" && !Number.isFinite(nextValue)) return;
    update(
      "sourcingRegions",
      content.sourcingRegions.map((region, itemIndex) =>
        itemIndex === index ? { ...region, [key]: nextValue } : region
      )
    );
  };

  const updateTestimonial = (index: number, key: "quote" | "name" | "role" | "company", value: string) => {
    update(
      "testimonials",
      content.testimonials.map((testimonial, itemIndex) =>
        itemIndex === index ? { ...testimonial, [key]: value } : testimonial
      )
    );
  };

  return (
    <>
      {triggerVisible && (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open site content editor"
          title="Edit site content"
          className="fixed bottom-4 left-4 z-[95] flex size-11 items-center justify-center rounded-full border border-paper/20 bg-night/95 text-paper shadow-panel backdrop-blur-sm transition-colors hover:border-clay-soft hover:bg-night focus-visible:outline-paper"
        >
          <Pencil aria-hidden="true" className="size-4" />
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-[110] flex justify-end bg-night/60 p-0 backdrop-blur-sm sm:p-3">
          <button
            type="button"
            aria-label="Close content editor"
            className="absolute inset-0 cursor-default"
            onClick={() => setOpen(false)}
          />
          <aside
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="content-editor-title"
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-hidden bg-paper text-ink shadow-panel sm:rounded-xl"
          >
            <header className="flex items-start justify-between gap-4 border-b border-ink/10 px-5 py-5 sm:px-7">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-clay">Site content</p>
                <h2 id="content-editor-title" className="mt-1 font-display text-2xl font-medium">Edit this preview</h2>
                <p className="mt-1 text-xs leading-relaxed text-ink/60">
                  Changes preview immediately and save in this browser only.
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close content editor"
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-colors hover:bg-ink/5 focus-visible:outline-clay"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </header>

            <div className="flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-7">
              <section aria-labelledby="editor-copy-title">
                <h3 id="editor-copy-title" className="font-display text-lg font-medium">Homepage copy</h3>
                <label className={`${labelClass} mt-4`}>
                  Hero headline <span className="font-normal text-ink/50">(one line per row)</span>
                  <textarea
                    rows={3}
                    value={content.heroTitle}
                    onChange={(event) => update("heroTitle", event.target.value)}
                    className={fieldClass}
                  />
                </label>
                <label className={`${labelClass} mt-4`}>
                  Hero introduction
                  <textarea
                    rows={3}
                    value={content.heroDescription}
                    onChange={(event) => update("heroDescription", event.target.value)}
                    className={fieldClass}
                  />
                </label>
              </section>

              <section aria-labelledby="editor-hero-images-title" className="border-t border-ink/10 pt-6">
                <h3 id="editor-hero-images-title" className="font-display text-lg font-medium">Hero image paths</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink/55">Add a file under public/images, then enter its path here.</p>
                {([
                  ["denim", "Denim image"],
                  ["linen", "Linen image"],
                  ["fabric", "Fabric image"],
                ] as const).map(([key, label]) => (
                  <label key={key} className={`${labelClass} mt-3`}>
                    {label}
                    <input
                      value={content.heroImages[key]}
                      onChange={(event) => update("heroImages", { ...content.heroImages, [key]: event.target.value })}
                      className={fieldClass}
                    />
                  </label>
                ))}
              </section>

              <section aria-labelledby="editor-fabrics-title" className="border-t border-ink/10 pt-6">
                <h3 id="editor-fabrics-title" className="font-display text-lg font-medium">Fabric category copy</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink/55">Edit the category titles, descriptions and card tags.</p>
                <div className="mt-3 space-y-2">
                  {content.fabricCategories.map((category, index) => (
                    <details key={category.id} className="group rounded-lg border border-ink/10 bg-white px-3 py-2.5">
                      <summary className="cursor-pointer list-none text-sm font-semibold">{category.title}</summary>
                      <label className={`${labelClass} mt-3`}>
                        Title
                        <input value={category.title} onChange={(event) => updateFabricCategory(index, "title", event.target.value)} className={fieldClass} />
                      </label>
                      <label className={`${labelClass} mt-3`}>
                        Description
                        <textarea rows={3} value={category.description} onChange={(event) => updateFabricCategory(index, "description", event.target.value)} className={fieldClass} />
                      </label>
                      <label className={`${labelClass} mt-3`}>
                        Tags <span className="font-normal text-ink/50">(separate with commas)</span>
                        <textarea rows={3} value={category.tags.join(", ")} onChange={(event) => updateFabricTags(index, "tags", event.target.value)} className={fieldClass} />
                      </label>
                      {category.futureTags && (
                        <label className={`${labelClass} mt-3`}>
                          Future tags <span className="font-normal text-ink/50">(separate with commas)</span>
                          <input value={category.futureTags.join(", ")} onChange={(event) => updateFabricTags(index, "futureTags", event.target.value)} className={fieldClass} />
                        </label>
                      )}
                    </details>
                  ))}
                </div>
              </section>

              <section aria-labelledby="editor-showcase-title" className="border-t border-ink/10 pt-6">
                <h3 id="editor-showcase-title" className="font-display text-lg font-medium">Fabric showcase</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink/55">Update the label, note and photo path for each swatch.</p>
                <div className="mt-3 space-y-2">
                  {content.showcaseSwatches.map((swatch, index) => (
                    <details key={swatch.id} className="group rounded-lg border border-ink/10 bg-white px-3 py-2.5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold">
                        {swatch.title}
                        <ImagePlus aria-hidden="true" className="size-4 text-clay" />
                      </summary>
                      <label className={`${labelClass} mt-3`}>
                        Name
                        <input value={swatch.title} onChange={(event) => updateSwatch(index, "title", event.target.value)} className={fieldClass} />
                      </label>
                      <label className={`${labelClass} mt-3`}>
                        Note
                        <input value={swatch.note} onChange={(event) => updateSwatch(index, "note", event.target.value)} className={fieldClass} />
                      </label>
                      <label className={`${labelClass} mt-3`}>
                        Image path
                        <input value={swatch.image ?? ""} onChange={(event) => updateSwatch(index, "image", event.target.value)} className={fieldClass} />
                      </label>
                    </details>
                  ))}
                </div>
              </section>

              <section aria-labelledby="editor-whatsapp-title" className="border-t border-ink/10 pt-6">
                <h3 id="editor-whatsapp-title" className="font-display text-lg font-medium">WhatsApp contact</h3>
                <label className={`${labelClass} mt-3`}>
                  WhatsApp link
                  <input
                    type="url"
                    value={content.whatsappUrl}
                    onChange={(event) => update("whatsappUrl", event.target.value)}
                    placeholder={PLACEHOLDER_WHATSAPP_URL}
                    className={fieldClass}
                    aria-invalid={!isWhatsAppUrl(content.whatsappUrl)}
                  />
                </label>
                <p className={`mt-2 text-xs ${isWhatsAppUrl(content.whatsappUrl) ? "text-ink/55" : "text-red-700"}`}>
                  {isWhatsAppUrl(content.whatsappUrl)
                    ? "Placeholder is prefilled so the floating button appears. Replace it with the real WhatsApp link before using it."
                    : "Enter a secure wa.me or WhatsApp link."}
                </p>
              </section>

              <section aria-labelledby="editor-minimum-title" className="border-t border-ink/10 pt-6">
                <h3 id="editor-minimum-title" className="font-display text-lg font-medium">Sample MOQ / MCQ reference</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink/55">Values are labeled as one sample article. Confirm units before presenting them as a general policy.</p>
                {([
                  ["article", "Article"],
                  ["composition", "Composition"],
                  ["construction", "Construction"],
                  ["weight", "Weight"],
                  ["finish", "Finish"],
                  ["mcq", "MCQ"],
                  ["moq", "MOQ"],
                  ["unitNote", "Unit note"],
                ] as const).map(([key, label]) => (
                  <label key={key} className={`${labelClass} mt-3`}>
                    {label}
                    <input
                      value={content.sampleMinimumReference[key]}
                      onChange={(event) => updateMinimum(key, event.target.value)}
                      className={fieldClass}
                    />
                  </label>
                ))}
              </section>

              <section aria-labelledby="editor-route-title" className="border-t border-ink/10 pt-6">
                <h3 id="editor-route-title" className="font-display text-lg font-medium">China–Hong Kong–Bangladesh route</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink/55">Edit the route labels and details shown in the Trade section.</p>
                <div className="mt-3 space-y-2">
                  {content.logisticsRoute.map((stage, index) => (
                    <details key={stage.id} className="group rounded-lg border border-ink/10 bg-white px-3 py-2.5">
                      <summary className="cursor-pointer list-none text-sm font-semibold">{stage.location}</summary>
                      <label className={`${labelClass} mt-3`}>
                        Location
                        <input value={stage.location} onChange={(event) => updateRoute(index, "location", event.target.value)} className={fieldClass} />
                      </label>
                      <label className={`${labelClass} mt-3`}>
                        Globe label
                        <input value={stage.shortLabel} onChange={(event) => updateRoute(index, "shortLabel", event.target.value)} className={fieldClass} />
                      </label>
                      <label className={`${labelClass} mt-3`}>
                        Heading
                        <input value={stage.title} onChange={(event) => updateRoute(index, "title", event.target.value)} className={fieldClass} />
                      </label>
                      <label className={`${labelClass} mt-3`}>
                        Details
                        <textarea rows={3} value={stage.description} onChange={(event) => updateRoute(index, "description", event.target.value)} className={fieldClass} />
                      </label>
                    </details>
                  ))}
                </div>
              </section>

              <section aria-labelledby="editor-regions-title" className="border-t border-ink/10 pt-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 id="editor-regions-title" className="font-display text-lg font-medium">Sourcing regions</h3>
                  <button
                    type="button"
                    onClick={() => update("sourcingRegions", [...content.sourcingRegions, { id: `region-${Date.now()}`, name: "New region", left: 68, top: 50 }])}
                    className="inline-flex items-center gap-1 rounded-full border border-ink/15 px-3 py-2 text-xs font-semibold hover:bg-white"
                  ><Plus aria-hidden="true" className="size-3.5" /> Add region</button>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-ink/55">The four province names came from the review draft and are indicative. Confirm actual mill locations before publishing. Marker positions use percentages across the globe.</p>
                <label className={`${labelClass} mt-3`}>
                  Region note
                  <textarea rows={2} value={content.sourcingRegionNote} onChange={(event) => update("sourcingRegionNote", event.target.value)} className={fieldClass} />
                </label>
                <div className="mt-3 space-y-3">
                  {content.sourcingRegions.map((region, index) => (
                    <div key={region.id} className="rounded-lg border border-ink/10 bg-white p-3">
                      <div className="flex items-start gap-2">
                        <label className={`${labelClass} flex-1`}>
                          Province / region
                          <input value={region.name} onChange={(event) => updateSourcingRegion(index, "name", event.target.value)} className={fieldClass} />
                        </label>
                        <button
                          type="button"
                          aria-label={`Remove ${region.name}`}
                          onClick={() => update("sourcingRegions", content.sourcingRegions.filter((_, itemIndex) => itemIndex !== index))}
                          className="mt-5 flex size-10 shrink-0 items-center justify-center rounded-lg text-ink/55 hover:bg-red-50 hover:text-red-700 focus-visible:outline-clay"
                        ><X aria-hidden="true" className="size-4" /></button>
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-3">
                        {(["left", "top"] as const).map((key) => (
                          <label key={key} className={labelClass}>
                            {key === "left" ? "Horizontal position (%)" : "Vertical position (%)"}
                            <input type="number" min={key === "left" ? 10 : 15} max={key === "left" ? 90 : 85} value={region[key]} onChange={(event) => updateSourcingRegion(index, key, event.target.value)} className={fieldClass} />
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section aria-labelledby="editor-certifications-title" className="border-t border-ink/10 pt-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 id="editor-certifications-title" className="font-display text-lg font-medium">Certification marks</h3>
                  <button
                    type="button"
                    onClick={() => update("certifications", [...content.certifications, { id: `mark-${Date.now()}`, name: "New mark", logoSrc: "" }])}
                    className="inline-flex items-center gap-1 rounded-full border border-ink/15 px-3 py-2 text-xs font-semibold hover:bg-white"
                  ><Plus aria-hidden="true" className="size-3.5" /> Add mark</button>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-ink/55">Use official files supplied by the certification owner. A text label appears until a logo path is added.</p>
                <div className="mt-3 space-y-3">
                  {content.certifications.map((mark, index) => (
                    <div key={mark.id} className="rounded-lg border border-ink/10 bg-white p-3">
                      <div className="flex items-start gap-2">
                        <label className={`${labelClass} flex-1`}>
                          Name
                          <input value={mark.name} onChange={(event) => updateCertification(index, "name", event.target.value)} className={fieldClass} />
                        </label>
                        <button
                          type="button"
                          aria-label={`Remove ${mark.name}`}
                          onClick={() => update("certifications", content.certifications.filter((_, itemIndex) => itemIndex !== index))}
                          className="mt-5 flex size-10 shrink-0 items-center justify-center rounded-lg text-ink/55 hover:bg-red-50 hover:text-red-700 focus-visible:outline-clay"
                        ><X aria-hidden="true" className="size-4" /></button>
                      </div>
                      <label className={`${labelClass} mt-2`}>
                        Official logo path
                        <input value={mark.logoSrc ?? ""} onChange={(event) => updateCertification(index, "logoSrc", event.target.value)} placeholder="/images/certification-logo.svg" className={fieldClass} />
                      </label>
                    </div>
                  ))}
                </div>
              </section>

              <section aria-labelledby="editor-buyers-title" className="border-t border-ink/10 pt-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 id="editor-buyers-title" className="font-display text-lg font-medium">Buyer names and logos</h3>
                  <button
                    type="button"
                    onClick={() => update("buyers", [...content.buyers, { name: "New buyer", market: "", logoSrc: "" }])}
                    className="inline-flex items-center gap-1 rounded-full border border-ink/15 px-3 py-2 text-xs font-semibold hover:bg-white"
                  ><Plus aria-hidden="true" className="size-3.5" /> Add buyer</button>
                </div>
                <div className="mt-3 space-y-3">
                  {content.buyers.map((buyer, index) => (
                    <div key={`${buyer.name}-${index}`} className="rounded-lg border border-ink/10 bg-white p-3">
                      <div className="flex gap-2">
                        <label className={`${labelClass} flex-1`}>
                          Buyer
                          <input value={buyer.name} onChange={(event) => updateBuyer(index, "name", event.target.value)} className={fieldClass} />
                        </label>
                        <button type="button" aria-label={`Remove ${buyer.name}`} onClick={() => update("buyers", content.buyers.filter((_, itemIndex) => itemIndex !== index))} className="mt-5 flex size-10 shrink-0 items-center justify-center rounded-lg text-ink/55 hover:bg-red-50 hover:text-red-700 focus-visible:outline-clay"><X aria-hidden="true" className="size-4" /></button>
                      </div>
                      <label className={`${labelClass} mt-2`}>
                        Market
                        <input value={buyer.market} onChange={(event) => updateBuyer(index, "market", event.target.value)} className={fieldClass} />
                      </label>
                      <label className={`${labelClass} mt-2`}>
                        Logo path
                        <input value={buyer.logoSrc ?? ""} onChange={(event) => updateBuyer(index, "logoSrc", event.target.value)} placeholder="/images/buyer-logo.svg" className={fieldClass} />
                      </label>
                    </div>
                  ))}
                </div>
              </section>

              <section aria-labelledby="editor-testimonials-title" className="border-t border-ink/10 pt-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 id="editor-testimonials-title" className="font-display text-lg font-medium">Testimonials</h3>
                  <button
                    type="button"
                    onClick={() => update("testimonials", [...content.testimonials, { id: `quote-${Date.now()}`, quote: "", name: "", role: "", company: "" }])}
                    className="inline-flex items-center gap-1 rounded-full border border-ink/15 px-3 py-2 text-xs font-semibold hover:bg-white"
                  ><Plus aria-hidden="true" className="size-3.5" /> Add quote</button>
                </div>
                <div className="mt-3 space-y-3">
                  {content.testimonials.map((testimonial, index) => (
                    <div key={testimonial.id} className="rounded-lg border border-ink/10 bg-white p-3">
                      <label className={labelClass}>
                        Quote
                        <textarea rows={3} value={testimonial.quote} onChange={(event) => updateTestimonial(index, "quote", event.target.value)} className={fieldClass} />
                      </label>
                      {(["name", "role", "company"] as const).map((key) => (
                        <label key={key} className={`${labelClass} mt-2`}>
                          {key === "name" ? "Name" : key === "role" ? "Role" : "Company"}
                          <input value={testimonial[key]} onChange={(event) => updateTestimonial(index, key, event.target.value)} className={fieldClass} />
                        </label>
                      ))}
                      <button type="button" onClick={() => update("testimonials", content.testimonials.filter((_, itemIndex) => itemIndex !== index))} className="mt-3 text-xs font-semibold text-red-700 underline underline-offset-2">Remove quote</button>
                    </div>
                  ))}
                  {!content.testimonials.length && <p className="text-xs text-ink/55">No testimonials added. Add only approved customer quotes.</p>}
                </div>
              </section>
            </div>

            <footer className="border-t border-ink/10 bg-paper px-5 py-4 sm:px-7">
              <p role="status" aria-live="polite" className="mb-3 min-h-4 text-xs text-ink/60">
                {message || "Drafts remain in this browser until exported or applied to the site build."}
              </p>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={exportJson} className="inline-flex items-center gap-2 rounded-full bg-night px-4 py-2.5 text-xs font-semibold text-paper hover:bg-night-raised">
                  <Download aria-hidden="true" className="size-4" /> Export JSON
                </button>
                <button type="button" onClick={() => uploadRef.current?.click()} className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2.5 text-xs font-semibold hover:bg-white">
                  <Upload aria-hidden="true" className="size-4" /> Import JSON
                </button>
                <input ref={uploadRef} type="file" accept="application/json,.json" className="hidden" onChange={(event) => void importJson(event.currentTarget.files?.[0])} />
                <button type="button" onClick={() => { resetContent(); setMessage("Default content restored in this browser."); }} className="ml-auto inline-flex items-center gap-2 rounded-full px-3 py-2.5 text-xs font-semibold text-ink/60 hover:bg-white hover:text-ink">
                  <RotateCcw aria-hidden="true" className="size-4" /> Reset
                </button>
              </div>
            </footer>
          </aside>
        </div>
      )}
    </>
  );
}
