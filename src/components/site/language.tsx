import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import translations from "./translations.json";

export const LANGUAGES = [
  { code: "pt", name: "Português", locale: "pt-PT" },
  { code: "en", name: "English", locale: "en" },
  { code: "es", name: "Español", locale: "es" },
  { code: "fr", name: "Français", locale: "fr" },
  { code: "de", name: "Deutsch", locale: "de" },
] as const;

type Language = (typeof LANGUAGES)[number]["code"];
const dictionary: Record<string, Partial<Record<Language, string>>> = translations;
const isLanguage = (value: string | null): value is Language =>
  LANGUAGES.some((item) => item.code === value);

const LanguageContext = createContext({
  language: "pt" as Language,
  setLanguage: (_value: Language) => {},
  t: (text: string) => text,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("pt");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("coremore-language");
      if (isLanguage(saved)) setLanguageState(saved);
    } catch {
      // The selector still works when browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang =
      LANGUAGES.find((item) => item.code === language)?.locale ?? "pt-PT";
  }, [language]);

  const setLanguage = (value: Language) => {
    setLanguageState(value);
    try {
      localStorage.setItem("coremore-language", value);
    } catch {
      // Saving a preference is optional, changing the language is not.
    }
  };
  const t = (text: string) => (language === "pt" ? text : (dictionary[text]?.[language] ?? text));

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();
  const selected = LANGUAGES.find((item) => item.code === language) ?? LANGUAGES[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-11 shrink-0 rounded-sm"
          aria-label={`${t("Alterar idioma")}: ${selected.name}`}
          title={t("Alterar idioma")}
        >
          <Flag code={selected.code} className="h-[18px] w-[27px]" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        <DropdownMenuRadioGroup
          value={language}
          onValueChange={(value) => {
            if (isLanguage(value)) setLanguage(value);
          }}
        >
          {LANGUAGES.map((item) => (
            <DropdownMenuRadioItem key={item.code} value={item.code} className="gap-3 py-3">
              <Flag code={item.code} className="h-4 w-6" />
              <span lang={item.locale}>{item.name}</span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Flag({ code, className }: { code: Language; className?: string }) {
  const art: Record<Language, ReactNode> = {
    pt: (
      <>
        <rect width="60" height="40" fill="#da291c" />
        <rect width="24" height="40" fill="#046a38" />
        <circle cx="24" cy="20" r="7" fill="#ffe900" />
        <path d="M20 15h8v7a4 4 0 0 1-8 0z" fill="#da291c" stroke="#fff" strokeWidth="1" />
      </>
    ),
    en: (
      <>
        <rect width="60" height="40" fill="#012169" />
        <path d="M0 0L60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
        <path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" strokeWidth="3" />
        <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="12" />
        <path d="M30 0v40M0 20h60" stroke="#c8102e" strokeWidth="7" />
      </>
    ),
    es: (
      <>
        <rect width="60" height="40" fill="#aa151b" />
        <rect y="10" width="60" height="20" fill="#f1bf00" />
      </>
    ),
    fr: (
      <>
        <rect width="60" height="40" fill="#fff" />
        <rect width="20" height="40" fill="#002654" />
        <rect x="40" width="20" height="40" fill="#ce1126" />
      </>
    ),
    de: (
      <>
        <rect width="60" height="40" fill="#000" />
        <rect y="13.33" width="60" height="13.34" fill="#dd0000" />
        <rect y="26.67" width="60" height="13.33" fill="#ffce00" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 60 40"
      aria-hidden="true"
      preserveAspectRatio="none"
      className={`shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/10 ${className ?? ""}`}
    >
      {art[code]}
    </svg>
  );
}
