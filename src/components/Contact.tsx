import ContactButtons from "./ContactButtons";
import type { ChromeDict } from "@/i18n/en";

/* Closing call to action: a very large heading, one line, Telegram and email */
export default function Contact({
  cta,
  title,
  text,
  linkedin = false,
  id = "contact",
}: {
  cta: ChromeDict["cta"];
  title: string;
  text?: string;
  linkedin?: boolean;
  id?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="k-wrap scroll-mt-[84px] pb-[clamp(96px,12vw,160px)]">
      <h2 id={`${id}-title`} data-reveal="0" className="max-w-[14ch] text-[clamp(44px,9vw,128px)] leading-[.95] font-medium tracking-[-0.05em] text-balance">
        {title}
      </h2>
      {text && (
        <p data-reveal="1" className="k-lead mt-[clamp(24px,3vw,36px)] max-w-[34rem]">
          {text}
        </p>
      )}
      <div data-reveal="2" className="mt-[clamp(36px,4vw,56px)]">
        <ContactButtons t={cta} linkedin={linkedin} />
      </div>
    </section>
  );
}
