import type { ChromeDict } from "@/i18n/en";
import ModalButton from "./ModalButton";
import { CONTACT } from "@/lib/site";

const btn = "k-btn h-[54px] px-[30px] text-[16px]";

/* The site's one call to action: the project form first, then email (and LinkedIn where asked) */
export default function ContactButtons({
  t,
  label = t.project,
  projectType,
  linkedin = false,
  className = "",
}: {
  t: ChromeDict["cta"];
  /** page-specific wording for the form button */
  label?: string;
  /** preselected project type in the form */
  projectType?: string;
  linkedin?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <ModalButton magnetic projectType={projectType} track={["click_cta", { section: "contact" }]} className={`${btn} k-btn-primary`}>
        {label}
      </ModalButton>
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
