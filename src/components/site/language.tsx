import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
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
  { code: "pt", name: "Português", flag: "🇵🇹", locale: "pt-PT" },
  { code: "en", name: "English", flag: "🇬🇧", locale: "en" },
  { code: "es", name: "Español", flag: "🇪🇸", locale: "es" },
  { code: "fr", name: "Français", flag: "🇫🇷", locale: "fr" },
  { code: "de", name: "Deutsch", flag: "🇩🇪", locale: "de" },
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
          variant="outline"
          className="h-11 shrink-0 gap-1.5 bg-background/90 px-2.5"
          aria-label={`${t("Alterar idioma")}: ${selected.name}`}
          title={t("Alterar idioma")}
        >
          <span aria-hidden="true" className="text-xl leading-none">
            {selected.flag}
          </span>
          <span className="text-xs uppercase">{selected.code}</span>
          <ChevronDown className="size-3" aria-hidden="true" />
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
              <span aria-hidden="true" className="text-xl leading-none">
                {item.flag}
              </span>
              <span lang={item.locale}>{item.name}</span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
