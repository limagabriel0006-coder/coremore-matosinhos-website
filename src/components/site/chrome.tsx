import { LanguageSelector, useLanguage } from "./language";
import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, Instagram, Phone, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import logoUrl from "@/assets/logo-coremore.png";
import { ADDRESS, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_LINK, WHATSAPP_URL } from "./primitives";

const NAV = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre Nós" },
  { href: "#aulas", label: "Aulas" },
  { href: "#horarios", label: "Horários" },
  { href: "#estudio", label: "Estúdio" },
  { href: "#testemunhos", label: "Testemunhos" },
  { href: "#equipa", label: "Equipa" },
  { href: "#contactos", label: "Contactos" },
];

export function Logo({ className }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <a
      href="#inicio"
      aria-label={t("Core&More Pilates Studio, voltar ao início")}
      className={cn("block leading-none", className)}
    >
      <img src={logoUrl} alt={t("Core&More Pilates Studio")} className="h-11 w-auto sm:h-12" />
    </a>
  );
}

export function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled || open
          ? "border-b border-border bg-background/95 backdrop-blur"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 sm:px-8">
        <Logo className="min-w-0" />

        <div className="flex items-center gap-2">
          <LanguageSelector />
          <nav className="hidden items-center gap-4 xl:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs tracking-[0.16em] uppercase text-muted-foreground transition-colors hover:text-foreground"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>
          <a
            href="#contactos"
            className="ml-2 hidden shrink-0 rounded-sm bg-primary px-5 py-3 text-xs tracking-[0.18em] uppercase text-primary-foreground transition-opacity hover:opacity-90 sm:inline-block"
          >
            {" " + t("Marcar Aula") + " "}
          </a>
          <button
            type="button"
            aria-label={open ? t("Fechar menu") : t("Abrir menu")}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 shrink-0 place-items-center rounded-sm border border-border text-foreground xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-border bg-background px-5 pb-6 sm:px-8 lg:hidden">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border/60 py-4 text-sm tracking-[0.16em] uppercase text-muted-foreground"
                >
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contactos"
            onClick={() => setOpen(false)}
            className="mt-6 block rounded-sm bg-primary px-5 py-4 text-center text-xs tracking-[0.18em] uppercase text-primary-foreground"
          >
            {" " + t("Marcar Aula") + " "}
          </a>
        </nav>
      ) : null}
    </header>
  );
}

export function WhatsAppFloating() {
  const { t } = useLanguage();
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("Falar connosco no WhatsApp")}
      className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-sage-deep px-5 py-4 text-xs tracking-[0.18em] uppercase text-primary-foreground shadow-lg transition-transform hover:scale-[1.03] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="size-5" />
      <span className="hidden sm:inline">{t("WhatsApp")}</span>
    </a>
  );
}

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-border bg-cream px-5 py-16 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {" " +
              t(
                "Studio de Pilates clássico e clínico em Matosinhos. Aulas individuais, em dupla e em pequenos grupos.",
              ) +
              " "}
          </p>
        </div>

        <div className="text-sm text-muted-foreground">
          <p className="eyebrow">{t("Contactos")}</p>
          <p className="mt-4 flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            {ADDRESS}
          </p>
          <p className="mt-3 flex items-center gap-2">
            <Phone className="size-4 shrink-0" />
            <a href={PHONE_LINK} className="hover:text-foreground">
              {PHONE_DISPLAY}
            </a>
          </p>
          <p className="mt-3 flex items-center gap-2">
            <Instagram className="size-4 shrink-0" />
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              {" " + t("@coreandmore_porto") + " "}
            </a>
          </p>
          <p className="mt-3 flex items-center gap-2">
            <MessageCircle className="size-4 shrink-0" />
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              {" " + t("WhatsApp") + " "}
            </a>
          </p>
        </div>

        <div className="text-sm text-muted-foreground">
          <p className="eyebrow">{t("Horário")}</p>
          <p className="mt-4">{t("Segunda a sexta feira: 08:00 às 20:00")}</p>
          <p className="mt-2">{t("Sábado: manhã")}</p>
          <p className="mt-2">{t("Domingo: encerrado")}</p>
          <p className="mt-4 text-xs leading-relaxed">
            {" " + t("Marcações obrigatórias. Número de vagas limitado por aula.") + " "}
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 w-full max-w-6xl border-t border-border pt-6 text-xs tracking-wider text-muted-foreground">
        © {new Date().getFullYear()}
        {" " + t("Core&More Pilates Studio. Todos os direitos reservados.") + " "}
      </div>
    </footer>
  );
}
