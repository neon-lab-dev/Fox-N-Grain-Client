import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import emailjs from "@emailjs/browser";

const SERVICE_ID = "service_4ibnb1n";
const TEMPLATE_ID = "template_ip99ggb";
const PUBLIC_KEY = "LBeRI_Me8NVE4wxce";

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{
    show: boolean;
    type: "success" | "error";
    message: string;
  }>({ show: false, type: "success", message: "" });

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ show: true, type, message });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 4000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Matching the exact template variables from the screenshot:
    // {{name}}, {{phoneNumber}}, {{email}}, {{interestedProduct}}, {{message}}
    const templateParams = {
      name: formData.get("name") as string,
      phoneNumber: formData.get("phoneNumber") as string,
      email: (formData.get("email") as string) || "Not provided",
      interestedProduct:
        (formData.get("interestedProduct") as string) || "Not specified",
      message: (formData.get("message") as string) || "No message provided",
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      form.reset();
      showToast(
        "success",
        "We have received your inquiry. We'll reach out to you soon.",
      );
    } catch (error) {
      console.error("EmailJS error:", error);
      showToast("error", "Failed to send inquiry. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-28">
      {/* Toast Notification - Top Center */}
      {toast.show && (
        <div
          className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3.5 rounded-xl shadow-lg text-sm font-medium transition-all ${
            toast.type === "success"
              ? "bg-primary text-primary-foreground"
              : "bg-red-600 text-white"
          }`}
        >
          {toast.message}
        </div>
      )}

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs tracking-[0.3em] uppercase text-gold font-medium">
            Contact
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl text-primary">
            Get in <span className="italic text-gradient-gold">touch.</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            For bulk orders, distribution partnerships or export inquiries —
            we'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {[
              {
                icon: MapPin,
                label: "Visit Us",
                value: "Nandgola, Malsalami, Patna City 800008",
              },
              { icon: Phone, label: "Call Us", value: "+91 7479697250" },
              { icon: Mail, label: "Email Us", value: "foxngrain@gmail.com" },
              {
                icon: Clock,
                label: "Business Hours",
                value: "Mon – Sat · 10:00AM – 10:00PM",
              },
            ].map((c) => (
              <div
                key={c.label}
                className="flex gap-4 p-5 rounded-2xl bg-card border border-border"
              >
                <div className="h-12 w-12 shrink-0 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-gold">
                    {c.label}
                  </div>
                  <div className="mt-1 text-foreground whitespace-pre-line">
                    {c.value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 p-8 sm:p-10 rounded-3xl bg-card border border-gold/30 shadow-luxe space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label="Name"
                name="name"
                placeholder="Your name"
                required
              />
              <Field
                label="Phone"
                name="phoneNumber"
                placeholder="+91 …"
                required
              />
            </div>

            <Field
              label="Email"
              name="email"
              type="email"
              placeholder="you@email.com"
            />

            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">
                Product Interested In
              </label>
              <select
                name="interestedProduct"
                className="mt-2 w-full px-4 py-3.5 rounded-xl bg-background border border-border focus:border-gold focus:outline-none transition-colors"
              >
                <option value="">Select a grade…</option>
                {[
                  "4 HP",
                  "4+ HP",
                  "5 HP",
                  "5+ HP",
                  "6 HP",
                  "6+ HP",
                  "7+ HP",
                  "Bulk / Custom",
                ].map((g) => (
                  <option key={g} value={`${g} Makhana`}>
                    {g} Makhana
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us a bit about your requirement…"
                className="mt-2 w-full px-4 py-3.5 rounded-xl bg-background border border-border focus:border-gold focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-primary text-primary-foreground font-medium shadow-luxe hover:translate-y-[-2px] transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? "Sending..." : "Send Inquiry"}
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-xs uppercase tracking-wider text-muted-foreground"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full px-4 py-3.5 rounded-xl bg-background border border-border focus:border-gold focus:outline-none transition-colors"
      />
    </div>
  );
}
