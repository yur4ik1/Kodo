import CodeWindow, { GlossBadge } from "./CodeWindow";
import type { IconName } from "./Icon";
import type { ServiceId } from "@/views/ServiceView";

const depthLayer = "transition-transform duration-[600ms] ease-out-soft";

type Art = {
  file: string;
  lang: "ts" | "js" | "html";
  path: string[];
  icon: IconName;
  status: string;
  highlight: number;
  lines: string[];
};

/* One code window per service page, written the way we ship it there */
const ART: Record<ServiceId, Art> = {
  /* Webflow: scroll reveals with GSAP from the site's custom code */
  webflow: {
    file: "reveal.js",
    lang: "js",
    path: ["webflow", "custom-code", "reveal.js"],
    icon: "webflow",
    status: "GSAP",
    highlight: 11,
    lines: [
      '[[kw:import]] { gsap } [[kw:from]] [[str:"gsap"]];',
      '[[kw:import]] { ScrollTrigger } [[kw:from]] [[str:"gsap/ScrollTrigger"]];',
      "",
      "gsap.[[fn:registerPlugin]](ScrollTrigger);",
      "",
      'gsap.utils.[[fn:toArray]]([[str:"[data-reveal]"]]).[[fn:forEach]]((el) => {',
      "  gsap.[[fn:from]](el, {",
      "    [[prop:y]]: [[num:24]],",
      "    [[prop:opacity]]: [[num:0]],",
      '    [[prop:ease]]: [[str:"power3.out"]],',
      '    [[prop:scrollTrigger]]: { [[prop:trigger]]: el, [[prop:start]]: [[str:"top 85%"]] },',
      "  });",
      "});",
    ],
  },
  /* React: a client dashboard on TanStack Query */
  react: {
    file: "Dashboard.tsx",
    lang: "ts",
    path: ["app", "dashboard", "Dashboard.tsx"],
    icon: "atom",
    status: "TypeScript",
    highlight: 10,
    lines: [
      '[[str:"use client"]];',
      "",
      '[[kw:import]] { useQuery } [[kw:from]] [[str:"@tanstack/react-query"]];',
      '[[kw:import]] { getMetrics } [[kw:from]] [[str:"@/lib/api"]];',
      '[[kw:import]] { Chart } [[kw:from]] [[str:"@/components/chart"]];',
      "",
      "[[kw:export function]] [[fn:Dashboard]]({ teamId }) {",
      "  [[kw:const]] { data, isPending } = [[fn:useQuery]]({",
      '    [[prop:queryKey]]: [[[str:"metrics"]], teamId],',
      "    [[prop:queryFn]]: () => [[fn:getMetrics]](teamId),",
      "  });",
      "",
      "  [[kw:if]] (isPending) [[kw:return]] <[[fn:Chart.Skeleton]] />;",
      "  [[kw:return]] <[[fn:Chart]] [[prop:data]]={data.series} />;",
      "}",
    ],
  },
  /* HubSpot: a theme module editors fill in, in HubL */
  hubspot: {
    file: "module.html",
    lang: "html",
    path: ["theme", "modules", "hero.module", "module.html"],
    icon: "hubspot",
    status: "HubL",
    highlight: 8,
    lines: [
      '<[[fn:section]] [[prop:class]]=[[str:"hero hero--{{ module.style }}"]]>',
      "  <[[fn:h1]]>[[kw:{{]] module.title [[kw:}}]]</[[fn:h1]]>",
      "  [[kw:{% if]] module.subtitle [[kw:%}]]",
      '    <[[fn:p]] [[prop:class]]=[[str:"hero__lead"]]>[[kw:{{]] module.subtitle [[kw:}}]]</[[fn:p]]>',
      "  [[kw:{% endif %}]]",
      '  <[[fn:div]] [[prop:class]]=[[str:"hero__cards"]]>',
      "    [[kw:{% for]] card [[kw:in]] module.cards [[kw:%}]]",
      '      <[[fn:a]] [[prop:class]]=[[str:"card"]] [[prop:href]]=[[str:"{{ card.link.url.href }}"]]>',
      "        [[kw:{{]] card.title [[kw:}}]]",
      "      </[[fn:a]]>",
      "    [[kw:{% endfor %}]]",
      "  </[[fn:div]]>",
      "</[[fn:section]]>",
    ],
  },
};

/* Hero art for a service page: its code window on an indigo bloom, with the
   platform mark as the glossy badge */
export default function ServiceArt({ id }: { id: ServiceId }) {
  const a = ART[id];
  return (
    <div className="relative mx-auto max-w-[600px] lg:mx-0">
      <div aria-hidden="true" className="k-bloom inset-[-6%_-12%_-16%_-6%]" />
      <div data-depth="0.6" className={depthLayer}>
        <div className="lg:origin-[60%_50%] lg:[transform:perspective(1800px)_rotateY(14deg)_rotateX(5deg)_rotateZ(-2deg)]">
          <CodeWindow
            file={a.file}
            lang={a.lang}
            path={a.path}
            lines={a.lines}
            highlight={a.highlight}
            status={<span aria-hidden="true">{a.status}</span>}
          />
        </div>
      </div>
      <div data-depth="1.3" className={`${depthLayer} absolute top-[38%] right-[-10px] lg:right-[-32px]`}>
        <GlossBadge icon={a.icon} className="size-16 lg:size-[84px]" />
      </div>
    </div>
  );
}
