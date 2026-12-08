"use client";

import Link from "next/link";
import LangSwitch from "./LangSwitch";
import { useLocale } from "./LocaleProvider";
import { localePath } from "@/i18n/config";
import { CONTACT } from "@/lib/site";

const link = "k-link inline-flex min-h-9 items-center";

/* One quiet row: name, place, channels, privacy, language */
export default function Footer() {
  const { locale, t } = useLocale();
  const f = t.footer;
  return (
    <footer>
      <div className="k-wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line/12 py-9 text-[15px] text-muted">
        <p>
          <span className="text-fg">{f.brand}</span> · {f.place}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <a href={CONTACT.telegram} target="_blank" rel="noopener noreferrer" className={link}>
              Telegram
            </a>
          </li>
          <li>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${CONTACT.email}`} className={link}>
              {t.cta.email}
            </a>
          </li>
          <li>
            <Link href={localePath(locale, "/privacy")} className={link}>
              {f.privacy}
            </Link>
          </li>
          <li>
            <LangSwitch />
          </li>
        </ul>
      </div>
    </footer>
  );
}
