"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Star, Info, Briefcase, Image, Phone, Palette } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SiteContent } from "@/types";

interface EditorPanelProps {
  content: SiteContent;
  onChange: (updated: SiteContent) => void;
}

type Section = "branding" | "hero" | "about" | "services" | "gallery" | "contact";

const SECTIONS: { id: Section; label: string; icon: React.ElementType }[] = [
  { id: "branding", label: "Branding & Colors", icon: Palette },
  { id: "hero", label: "Hero Section", icon: Star },
  { id: "about", label: "About Section", icon: Info },
  { id: "services", label: "Services", icon: Briefcase },
  { id: "gallery", label: "Gallery", icon: Image },
  { id: "contact", label: "Contact", icon: Phone },
];

export default function EditorPanel({ content, onChange }: EditorPanelProps) {
  const [openSection, setOpenSection] = useState<Section>("hero");

  function update(path: string, value: unknown) {
    // Deep update using dot-notation path like "hero.headline"
    const keys = path.split(".");
    const updated = JSON.parse(JSON.stringify(content)); // deep clone
    let obj: Record<string, unknown> = updated;
    for (let i = 0; i < keys.length - 1; i++) {
      obj = obj[keys[i]] as Record<string, unknown>;
    }
    obj[keys[keys.length - 1]] = value;
    onChange(updated as SiteContent);
  }

  function updateServiceItem(index: number, field: string, value: string) {
    const updated = { ...content };
    updated.services = { ...updated.services };
    updated.services.items = [...updated.services.items];
    updated.services.items[index] = { ...updated.services.items[index], [field]: value };
    onChange(updated);
  }

  function updateHighlight(index: number, value: string) {
    const updated = { ...content };
    updated.about = { ...updated.about };
    updated.about.highlights = [...updated.about.highlights];
    updated.about.highlights[index] = value;
    onChange(updated);
  }

  return (
    <div className="divide-y divide-white/5">
      {SECTIONS.map(({ id, label, icon: Icon }) => (
        <div key={id}>
          <button
            onClick={() => setOpenSection(openSection === id ? ("" as Section) : id)}
            className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Icon className="w-4 h-4 text-brand-400" />
              <span className="text-sm font-medium text-white/80">{label}</span>
            </div>
            {openSection === id
              ? <ChevronDown className="w-4 h-4 text-white/30" />
              : <ChevronRight className="w-4 h-4 text-white/30" />
            }
          </button>

          {openSection === id && (
            <div className="px-4 pb-4 space-y-3 animate-fade-in">
              {/* Branding */}
              {id === "branding" && (
                <>
                  <Field label="Business Name">
                    <input className="editor-input" value={content.businessName}
                      onChange={(e) => update("businessName", e.target.value)} />
                  </Field>
                  <Field label="Tagline">
                    <input className="editor-input" value={content.tagline}
                      onChange={(e) => update("tagline", e.target.value)} />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Primary Color">
                      <div className="flex gap-2 items-center">
                        <input type="color" value={content.primaryColor}
                          onChange={(e) => update("primaryColor", e.target.value)}
                          className="w-9 h-9 rounded cursor-pointer border-0 bg-transparent" />
                        <input className="editor-input flex-1 font-mono text-xs" value={content.primaryColor}
                          onChange={(e) => update("primaryColor", e.target.value)} />
                      </div>
                    </Field>
                    <Field label="Secondary Color">
                      <div className="flex gap-2 items-center">
                        <input type="color" value={content.secondaryColor}
                          onChange={(e) => update("secondaryColor", e.target.value)}
                          className="w-9 h-9 rounded cursor-pointer border-0 bg-transparent" />
                        <input className="editor-input flex-1 font-mono text-xs" value={content.secondaryColor}
                          onChange={(e) => update("secondaryColor", e.target.value)} />
                      </div>
                    </Field>
                  </div>
                </>
              )}

              {/* Hero */}
              {id === "hero" && (
                <>
                  <Field label="Headline">
                    <input className="editor-input" value={content.hero.headline}
                      onChange={(e) => update("hero.headline", e.target.value)} />
                  </Field>
                  <Field label="Subheadline">
                    <textarea className="editor-input resize-none" rows={3} value={content.hero.subheadline}
                      onChange={(e) => update("hero.subheadline", e.target.value)} />
                  </Field>
                  <Field label="CTA Button Text">
                    <input className="editor-input" value={content.hero.ctaText}
                      onChange={(e) => update("hero.ctaText", e.target.value)} />
                  </Field>
                </>
              )}

              {/* About */}
              {id === "about" && (
                <>
                  <Field label="Section Title">
                    <input className="editor-input" value={content.about.title}
                      onChange={(e) => update("about.title", e.target.value)} />
                  </Field>
                  <Field label="Description">
                    <textarea className="editor-input resize-none" rows={4} value={content.about.description}
                      onChange={(e) => update("about.description", e.target.value)} />
                  </Field>
                  <Field label="Key Highlights">
                    <div className="space-y-2">
                      {content.about.highlights.map((h, i) => (
                        <input key={i} className="editor-input" value={h}
                          onChange={(e) => updateHighlight(i, e.target.value)} />
                      ))}
                    </div>
                  </Field>
                </>
              )}

              {/* Services */}
              {id === "services" && (
                <>
                  <Field label="Section Title">
                    <input className="editor-input" value={content.services.title}
                      onChange={(e) => update("services.title", e.target.value)} />
                  </Field>
                  <Field label="Subtitle">
                    <input className="editor-input" value={content.services.subtitle}
                      onChange={(e) => update("services.subtitle", e.target.value)} />
                  </Field>
                  <div className="space-y-4">
                    {content.services.items.map((service, i) => (
                      <div key={i} className="bg-white/5 rounded-xl p-3 space-y-2">
                        <div className="text-xs text-white/40 font-medium uppercase tracking-wider">Service {i + 1}</div>
                        <Field label="Name">
                          <input className="editor-input" value={service.name}
                            onChange={(e) => updateServiceItem(i, "name", e.target.value)} />
                        </Field>
                        <Field label="Description">
                          <textarea className="editor-input resize-none" rows={2} value={service.description}
                            onChange={(e) => updateServiceItem(i, "description", e.target.value)} />
                        </Field>
                        <div className="grid grid-cols-2 gap-2">
                          <Field label="Price (optional)">
                            <input className="editor-input" value={service.price || ""}
                              onChange={(e) => updateServiceItem(i, "price", e.target.value)} />
                          </Field>
                          <Field label="Icon (emoji)">
                            <input className="editor-input" value={service.icon || ""}
                              onChange={(e) => updateServiceItem(i, "icon", e.target.value)} />
                          </Field>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* Gallery */}
              {id === "gallery" && (
                <>
                  <Field label="Section Title">
                    <input className="editor-input" value={content.gallery.title}
                      onChange={(e) => update("gallery.title", e.target.value)} />
                  </Field>
                  <Field label="Subtitle">
                    <input className="editor-input" value={content.gallery.subtitle}
                      onChange={(e) => update("gallery.subtitle", e.target.value)} />
                  </Field>
                  <p className="text-xs text-white/30 italic">Gallery image captions:</p>
                  {content.gallery.images.map((img, i) => (
                    <Field key={i} label={`Image ${i + 1} Caption`}>
                      <input className="editor-input" value={img.caption}
                        onChange={(e) => {
                          const updated = { ...content };
                          updated.gallery = { ...updated.gallery };
                          updated.gallery.images = [...updated.gallery.images];
                          updated.gallery.images[i] = { ...img, caption: e.target.value };
                          onChange(updated);
                        }} />
                    </Field>
                  ))}
                </>
              )}

              {/* Contact */}
              {id === "contact" && (
                <>
                  <Field label="Section Title">
                    <input className="editor-input" value={content.contact.title}
                      onChange={(e) => update("contact.title", e.target.value)} />
                  </Field>
                  {["address", "phone", "email", "hours"].map((field) => (
                    <Field key={field} label={field.charAt(0).toUpperCase() + field.slice(1)}>
                      <input className="editor-input"
                        value={(content.contact as Record<string, string>)[field] || ""}
                        onChange={(e) => update(`contact.${field}`, e.target.value)} />
                    </Field>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      ))}

      <style jsx>{`
        .editor-input {
          width: 100%;
          padding: 0.5rem 0.75rem;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 0.5rem;
          color: rgba(255,255,255,0.85);
          font-size: 0.8125rem;
          outline: none;
          transition: border-color 0.15s;
        }
        .editor-input:focus {
          border-color: rgba(100, 113, 241, 0.5);
        }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-medium text-white/40 mb-1.5 uppercase tracking-wider">
        {label}
      </label>
      {children}
    </div>
  );
}
