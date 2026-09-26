import Icon from "./Icon";

const SIZES = {
  sm: { bar: "h-[26px] gap-[5px] px-2.5 border-haze/6", dot: "size-[7px] bg-haze/18", label: "text-[10px] text-subtle" },
  md: { bar: "h-8 gap-1.5 px-3 border-haze/6", dot: "size-2 bg-haze/16", label: "text-[11px] text-subtle" },
  lg: { bar: "h-9 gap-1.5 px-3.5 border-haze/7", dot: "size-[9px] bg-haze/16", label: "gap-1.5 text-[12px] text-muted" },
};

/* Window chrome above a site screenshot: three dots + the domain. */
export default function BrowserBar({
  label,
  size = "md",
  external = false,
}: {
  label: string;
  size?: keyof typeof SIZES;
  external?: boolean;
}) {
  const s = SIZES[size];
  return (
    <div className={`flex items-center border-b ${s.bar}`}>
      <span className={`rounded-full ${s.dot}`} />
      <span className={`rounded-full ${s.dot}`} />
      <span className={`rounded-full ${s.dot}`} />
      <span className={`ml-auto inline-flex items-center ${s.label}`}>
        {label}
        {external && <Icon name="arrow-up-right" className="size-3" />}
      </span>
    </div>
  );
}
