import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { site } from "../config/site";
import { usePageMeta } from "../lib/meta";
import { PageHeader } from "../components/PageHeader";
import { SocialLinks, socialList } from "../components/Footer";

type Status = "idle" | "sending" | "ok" | "error";

export default function Contact() {
  usePageMeta("Contacto", "Escríbeme para una VOD review, una colaboración o cualquier duda sobre Fortnite competitivo.");
  const [status, setStatus] = useState<Status>("idle");
  const key = site.contact.web3formsKey;
  const hasForm = Boolean(key || site.contact.email);
  const links = socialList.filter((s) => site.socials[s.key]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("botcheck")) return; // trampa para bots

    if (!key) {
      // Sin clave de Web3Forms: se abre el correo del visitante.
      const subject = encodeURIComponent(`Mensaje de ${fd.get("name")} desde la web`);
      const body = encodeURIComponent(`${fd.get("message")}\n\nMi email: ${fd.get("email")}`);
      window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      fd.append("access_key", key);
      fd.append("subject", `Nuevo mensaje desde la web de ${site.name}`);
      const r = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd });
      const json = await r.json();
      if (json.success) {
        setStatus("ok");
        form.reset();
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Hablemos"
        title="Contacto"
        text={hasForm ? "Escríbenos para comentar una review o proponer una colaboración." : "La forma más rápida de hablar con nosotros es por Discord o por X."}
      />
      {!hasForm && (
        <section className="container-x">
          <ul className="grid gap-4 sm:grid-cols-2">
            {links.map(({ key: k, label, Icon }) => (
              <li key={k}>
                <a
                  href={site.socials[k]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover flex items-center gap-4 p-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-volt/15 text-blue-200">
                    <Icon size={24} />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold text-white">{label}</span>
                    <span className="text-sm text-muted">Abrir en una pestaña nueva</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className={`container-x grid gap-8 lg:grid-cols-[1.4fr_1fr] ${hasForm ? "" : "hidden"}`}>
        <form onSubmit={onSubmit} className="card space-y-5 p-6 sm:p-8" noValidate={false}>
          {status === "ok" ? (
            <div role="status" className="flex flex-col items-center gap-3 py-10 text-center">
              <CheckCircle2 className="text-emerald-400" size={40} />
              <h2 className="text-2xl">Mensaje enviado</h2>
              <p className="text-muted">Gracias. Te responderé lo antes posible.</p>
              <button type="button" className="btn btn-ghost mt-2" onClick={() => setStatus("idle")}>Enviar otro</button>
            </div>
          ) : (
            <>
              <div>
                <label htmlFor="name" className="label">Nombre</label>
                <input id="name" name="name" required maxLength={80} autoComplete="name" className="input" />
              </div>
              <div>
                <label htmlFor="email" className="label">Email</label>
                <input id="email" name="email" type="email" required maxLength={120} autoComplete="email" className="input" />
              </div>
              <div>
                <label htmlFor="message" className="label">Mensaje</label>
                <textarea id="message" name="message" required rows={6} maxLength={2000} className="input resize-y" />
              </div>
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              {status === "error" && (
                <p role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">
                  No se pudo enviar. Inténtalo otra vez o escríbeme a {site.contact.email}.
                </p>
              )}
              <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
                {status === "sending" ? "Enviando..." : <>Enviar mensaje <Send size={16} /></>}
              </button>
              {!key && (
                <p className="text-xs text-slate-500">Al enviar se abrirá tu programa de correo con el mensaje preparado.</p>
              )}
            </>
          )}
        </form>

        <aside className="space-y-6">
          <section className="card p-6">
            <h2 className="mb-3 text-lg">También por aquí</h2>
            <p className="mb-4 text-sm text-muted">Las redes son la forma más rápida de hablar conmigo.</p>
            <SocialLinks />
          </section>
          {site.contact.email && (
            <section className="card p-6">
              <h2 className="mb-3 flex items-center gap-2 text-lg"><Mail size={18} /> Email</h2>
              <p className="select-all break-all text-sm text-slate-300">{site.contact.email}</p>
            </section>
          )}
        </aside>
      </section>
    </>
  );
}
