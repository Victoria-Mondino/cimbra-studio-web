"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import { useForm, type Resolver, type UseFormRegisterReturn } from "react-hook-form";
import { CheckCircle2, Loader2, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/content/config";
import type { ContactMessages, Dictionary, Locale } from "@/content/types";
import type { ContactFormValues } from "@/lib/contact-schema";
import { sendContact } from "@/app/actions/contact";
import { cn } from "@/lib/utils";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "loading" | "success" | "error";

/**
 * Resolver de Zod con carga diferida: Zod y el esquema (~45 KB) se descargan recién
 * en la primera validación, no al cargar la página. Mejora LCP y TBT en mobile.
 * Los mensajes de error salen del idioma de la página.
 */
function createLazyZodResolver(messages: ContactMessages): Resolver<ContactFormValues> {
  return async (values, context, options) => {
    const [{ zodResolver }, { createContactSchema }] = await Promise.all([
      import("@hookform/resolvers/zod"),
      import("@/lib/contact-schema"),
    ]);
    return zodResolver(createContactSchema(messages))(values, context, options);
  };
}

type ContactoProps = {
  contactSection: Dictionary["contactSection"];
  hours: string;
  honeypotLabel: string;
  locale: Locale;
};

/**
 * CONTACTO
 * Formulario con React Hook Form + Zod (mismo esquema que valida la Server Action).
 * - Errores accesibles: aria-invalid + aria-describedby + foco en el primer campo con error.
 * - Estados de carga, éxito y error anunciados con aria-live.
 * - Honeypot anti-spam invisible.
 */
export function Contacto({ contactSection, hours, honeypotLabel, locale }: ContactoProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const f = contactSection.fields;
  const resolver = useMemo(() => createLazyZodResolver(contactSection.messages), [contactSection.messages]);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver,
    mode: "onTouched",
    defaultValues: { nombre: "", whatsapp: "", email: "", sitio: "", mensaje: "", empresa_web: "" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("loading");
    setServerMessage("");
    try {
      const result = await sendContact(values, locale);
      if (result.ok) {
        setStatus("success");
        reset();
        return;
      }
      // Errores de validación que devuelve el servidor
      if (result.fieldErrors) {
        (Object.entries(result.fieldErrors) as [keyof ContactFormValues, string[] | undefined][]).forEach(
          ([field, messages]) => messages?.[0] && setError(field, { message: messages[0] }),
        );
      }
      setServerMessage(result.message);
      setStatus("error");
    } catch {
      setServerMessage(contactSection.error);
      setStatus("error");
    }
  };

  const titleId = `${contactSection.id}-titulo`;

  return (
    <section
      id={contactSection.id}
      aria-labelledby={titleId}
      className="bg-ciruela-gradient grain section-y relative z-10"
    >
      <div className="container-x relative z-[2] grid gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Columna izquierda: título y canales directos */}
        <div className="flex flex-col gap-10 lg:col-span-5">
          <SectionTitle id={titleId} eyebrow={contactSection.eyebrow} title={contactSection.title} />
          <p className="max-w-md text-base leading-relaxed text-malva">{contactSection.description}</p>
          <ul className="flex flex-col gap-4 text-blanco-roto">
            <ContactLink href={`mailto:${site.contact.email}`} icon={<Mail size={18} />}>
              {site.contact.email}
            </ContactLink>
            <ContactLink href={site.contact.whatsappHref} icon={<MessageCircle size={18} />} external>
              WhatsApp {site.contact.phone}
            </ContactLink>
            <ContactLink href={site.contact.phoneHref} icon={<Phone size={18} />}>
              {hours}
            </ContactLink>
          </ul>
        </div>

        {/* Formulario */}
        <div className="lg:col-span-7 lg:col-start-6">
          <div className="card-glow p-6 md:p-10">
            {status === "success" ? (
              <div role="status" aria-live="polite" className="relative z-[1] flex flex-col items-start gap-6 py-10">
                <CheckCircle2 size={44} aria-hidden="true" className="text-magenta-claro" />
                <p className="text-h3 font-medium text-blanco-roto">{contactSection.success.title}</p>
                <p className="max-w-md text-malva">{contactSection.success.text}</p>
                <Button variant="light" onClick={() => setStatus("idle")}>
                  {contactSection.success.again}
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                aria-describedby="form-estado"
                className="relative z-[1] grid gap-x-8 gap-y-8 md:grid-cols-2"
              >
                <Field label={f.nombre.label} error={errors.nombre?.message} reg={register("nombre")} placeholder={f.nombre.placeholder} autoComplete="name" />
                <Field
                  label={f.whatsapp.label}
                  error={errors.whatsapp?.message}
                  reg={register("whatsapp")}
                  placeholder={f.whatsapp.placeholder}
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                />
                <Field
                  label={f.email.label}
                  error={errors.email?.message}
                  reg={register("email")}
                  placeholder={f.email.placeholder}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                />
                <Field
                  label={f.sitio.label}
                  error={errors.sitio?.message}
                  reg={register("sitio")}
                  placeholder={f.sitio.placeholder}
                  autoComplete="url"
                  inputMode="url"
                  required={false}
                />
                <Field
                  label={f.mensaje.label}
                  error={errors.mensaje?.message}
                  reg={register("mensaje")}
                  placeholder={f.mensaje.placeholder}
                  multiline
                  className="md:col-span-2"
                />

                {/* Honeypot: oculto para personas, visible para bots */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="empresa_web">{honeypotLabel}</label>
                  <input id="empresa_web" tabIndex={-1} autoComplete="off" {...register("empresa_web")} />
                </div>

                <div className="flex flex-col gap-5 md:col-span-2 md:flex-row md:items-center md:justify-between">
                  <p className="max-w-xs text-xs leading-relaxed text-malva">
                    {contactSection.privacy.before}{" "}
                    <a href={contactSection.privacy.href} className="underline underline-offset-2 hover:text-blanco-roto">
                      {contactSection.privacy.link}
                    </a>
                    {contactSection.privacy.after}
                  </p>
                  <Button type="submit" disabled={status === "loading"} className="self-start md:self-auto">
                    <span className="inline-flex items-center gap-2">
                      {status === "loading" && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
                      {status === "loading" ? contactSection.submitting : contactSection.submit}
                    </span>
                  </Button>
                </div>

                {/* Mensajes de estado para lectores de pantalla y usuarios */}
                <p
                  id="form-estado"
                  role="status"
                  aria-live="polite"
                  className={cn("text-sm md:col-span-2", status === "error" ? "text-magenta-claro" : "sr-only")}
                >
                  {status === "loading" && contactSection.submitting}
                  {status === "error" && (serverMessage || contactSection.error)}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Subcomponentes ------------------------------ */

type FieldProps = {
  label: string;
  reg: UseFormRegisterReturn;
  error?: string;
  placeholder?: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "url";
  multiline?: boolean;
  required?: boolean;
  className?: string;
};

/** Campo sin caja, solo con línea inferior. Label real + error asociado por aria-describedby. */
function Field({
  label,
  reg,
  error,
  placeholder,
  type = "text",
  autoComplete,
  inputMode,
  multiline,
  required = true,
  className,
}: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const shared = {
    id,
    placeholder,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    "aria-required": required || undefined,
    className: cn(
      "w-full resize-none border-0 border-b bg-transparent px-0 pb-3 pt-1 text-base text-blanco-roto outline-none transition-colors duration-300",
      "placeholder:text-malva/60 focus-visible:outline-none",
      error ? "border-magenta-claro" : "border-white/25 hover:border-white/50 focus:border-magenta-claro",
    ),
    ...reg,
  };

  return (
    <div className={cn("group relative flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm text-malva transition-colors group-focus-within:text-blanco-roto">
        {label}
      </label>
      <div className="relative">
        {multiline ? <textarea rows={4} {...shared} /> : <input type={type} inputMode={inputMode} {...shared} />}
        {/* Línea que crece al enfocar (foco visible sin caja) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-magenta-claro transition-transform duration-500 ease-[var(--ease-out-expo)] group-focus-within:scale-x-100"
        />
      </div>
      {error && (
        <p id={errorId} className="text-sm text-magenta-claro">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactLink({ href, icon, children, external }: { href: string; icon: ReactNode; children: ReactNode; external?: boolean }) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group inline-flex items-center gap-4"
      >
        <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-magenta-claro transition-colors duration-300 group-hover:bg-magenta group-hover:text-blanco-roto">
          {icon}
        </span>
        <span className="text-base">{children}</span>
      </a>
    </li>
  );
}
