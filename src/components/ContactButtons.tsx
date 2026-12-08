import type { ChromeDict } from "@/i18n/en";
import { CONTACT } from "@/lib/site";

const btn = "k-btn h-[54px] px-[30px] text-[16px]";

/* The site's one call to action: Telegram first, then email (and LinkedIn where asked) */
export default function ContactButtons({
  t,
  telegramLabel = t.telegram,
  linkedin = false,
  className = "",
}: {
  t: ChromeDict["cta"];
  /** page-specific wording for the Telegram button */
  telegramLabel?: string;
  linkedin?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={CONTACT.telegram} target="_blank" rel="noopener noreferrer" data-magnetic className={`${btn} k-btn-primary`}>
        {telegramLabel}
      </a>
      <a href={`mailto:${CONTACT.email}`} data-magnetic className={`${btn} k-btn-ghost`}>
        {t.email}
      </a>
      {linkedin && (
        <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" data-magnetic className={`${btn} k-btn-ghost`}>
          {t.linkedin}
        </a>
      )}
    </div>
  );
}
