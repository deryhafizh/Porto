import { useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  AlertCircle,
  ArrowUp,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Pause,
  Play,
  Send,
} from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { WaveDivider } from "./WaveDivider";
import { EdgeTitle } from "./EdgeTitle";
import { EditorialMarquee } from "./EditorialMarquee";
import { PastelMotes } from "./PastelMotes";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

type ContactFooterProps = {
  wavesPaused?: boolean;
  onToggleWaves?: () => void;
};

type FormValues = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = {
  name?: string | undefined;
  email?: string | undefined;
  message?: string | undefined;
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Tuliskan nama Anda minimal 2 karakter.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Masukkan alamat email yang valid.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Tuliskan pesan singkat minimal 10 karakter agar jelas konteksnya.";
  }
  return errors;
}

export function ContactFooter({ wavesPaused = false, onToggleWaves }: ContactFooterProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useGSAP(
    () => {
      if (typeof window === "undefined" || !headingRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const split = SplitText.create(headingRef.current, {
        type: "words",
        mask: "words",
        aria: "auto",
      });
      gsap.from(split.words, {
        yPercent: 100,
        opacity: 0,
        duration: 0.72,
        ease: "power4.out",
        stagger: 0.04,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 86%",
          once: true,
        },
      });
      return () => split.revert();
    },
    { scope: sectionRef },
  );
  const [values, setValues] = useState<FormValues>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<{
    mailtoHref: string;
    plainText: string;
    senderName: string;
  } | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = `Halo Dery, pesan dari ${values.name.trim()}`;
    const body = `Halo Dery,\n\nNama: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\nPesan:\n${values.message.trim()}`;
    const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSubmittedDraft({
      mailtoHref,
      plainText: body,
      senderName: values.name.trim(),
    });
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) return;
    try {
      await navigator.clipboard.writeText(submittedDraft.plainText);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      // Fallback: focus remains on the mailto link.
    }
  };

  const handleReset = () => {
    setSubmittedDraft(null);
    setCopiedDraft(false);
    setValues({ name: "", email: "", message: "" });
    setErrors({});
  };

  return (
    <>
      <section
        id="kontak"
        ref={sectionRef}
        className="relative overflow-x-clip bg-background py-16 sm:py-24"
      >
        <EdgeTitle label="Kontak" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8 xl:pl-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left column: direct channels */}
            <div className="lg:col-span-5">
              <p className="editorial-kicker">06 &middot; Kontak</p>
              <h2
                ref={headingRef}
                className="mt-2 font-display font-semibold tracking-[-0.02em] text-foreground"
                style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)", lineHeight: 1.1 }}
              >
                Punya ide proyek atau ingin{" "}
                <span className="italic font-medium text-accent-ink">berkolaborasi?</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Saya terbuka untuk diskusi proyek web, belajar bareng, maupun peluang kolaborasi.
                Kirim pesan lewat formulir di samping atau hubungi langsung melalui email dan media
                sosial di bawah.
              </p>

              <div className="mt-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-border bg-surface p-3.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex min-h-[44px] flex-1 items-center gap-2.5 px-2 text-sm font-semibold text-foreground transition-colors hover:text-accent-ink"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
                    <span className="break-all">{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-outline !min-h-[44px] !px-3.5 !py-2 !text-xs"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
                        <span>Email tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline flex-1 sm:flex-none"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline flex-1 sm:flex-none"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right column: functional contact form */}
            <div className="lg:col-span-7">
              <div className="card-pastel corner-frame p-6 sm:p-8">
                {submittedDraft ? (
                  <div role="status" aria-live="polite" className="space-y-4">
                    <div className="inline-flex items-center gap-2 rounded-xl bg-tint px-3 py-1.5 text-xs font-semibold text-accent-ink">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Draf pesan siap dikirim</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      Terima kasih, {submittedDraft.senderName}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Klik tombol di bawah untuk langsung membuka aplikasi email Anda dengan pesan
                      yang sudah terisi, atau salin draf teksnya jika lebih nyaman mengirim lewat
                      browser.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a href={submittedDraft.mailtoHref} className="btn-pastel">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Buka di Aplikasi Email</span>
                      </a>
                      <button type="button" onClick={handleCopyDraft} className="btn-outline">
                        {copiedDraft ? (
                          <>
                            <Check className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                            <span>Draf Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>Salin Draf Pesan</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[44px] items-center px-3 text-sm font-semibold text-accent-ink hover:underline"
                      >
                        Tulis pesan baru
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-foreground"
                        >
                          Nama Lengkap
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          value={values.name}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                          placeholder="Nama Anda"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border-strong bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent-ink"
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error-ink"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-foreground"
                        >
                          Alamat Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={values.email}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                          placeholder="nama@email.com"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-border-strong bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent-ink"
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error-ink"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-foreground"
                      >
                        Pesan
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={values.message}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message)
                            setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "contact-message-error" : undefined}
                        placeholder="Ceritakan singkat ide proyek, pertanyaan, atau topik diskusi Anda..."
                        className="mt-1.5 w-full rounded-xl border border-border-strong bg-background px-3.5 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent-ink"
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error-ink"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <p className="text-xs text-muted-foreground">
                        Pesan diformat otomatis ke email tujuan {profile.email}.
                      </p>
                      <button type="submit" className="btn-pastel">
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Siapkan Pesan</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial marquee + flowing pastel wave footer */}
      <EditorialMarquee />
      <footer className="relative bg-background">
        <div className="relative">
          <PastelMotes variant="footer" />
          <WaveDivider variant="footer" />
        </div>
        <div className="bg-tint">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 xl:pl-16">
            <div>
              <p className="font-display text-lg font-semibold italic text-foreground">
                {profile.name}
              </p>
              <p className="mt-1 text-xs font-medium text-accent-ink">
                &copy; {new Date().getFullYear()} {profile.university} &middot; {profile.major}{" "}
                &apos;25
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center font-medium text-foreground transition-colors hover:text-accent-ink"
                >
                  {item.label}
                </a>
              ))}
              {onToggleWaves && (
                <button
                  type="button"
                  onClick={onToggleWaves}
                  aria-pressed={wavesPaused}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-medium text-accent-ink transition-colors hover:underline"
                >
                  {wavesPaused ? (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Putar animasi</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Jeda animasi</span>
                    </>
                  )}
                </button>
              )}
              <a
                href="#beranda"
                aria-label="Kembali ke atas halaman"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-accent-ink/30 bg-background px-3.5 py-2 text-xs font-semibold text-accent-ink transition-colors hover:border-accent-ink"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ke Atas</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
