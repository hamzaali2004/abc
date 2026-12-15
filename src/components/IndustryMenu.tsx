import { Link } from "@tanstack/react-router";
import { guideClusters } from "@/content/automation-guides";
import {
  ArrowUpRight,
  Bot,
  Calculator,
  Code2,
  Globe,
  Headphones,
  Layers,
  LineChart,
  Lock,
  Monitor,
  ShieldCheck,
  Wallet,
  Workflow,
} from "@/components/icons";

const industryIcons = [
  LineChart,
  Calculator,
  ShieldCheck,
  Wallet,
  Layers,
  Globe,
  Bot,
  Monitor,
  Workflow,
  Wallet,
  Globe,
  ShieldCheck,
  Lock,
  Headphones,
  ShieldCheck,
  Calculator,
  Workflow,
  Code2,
  LineChart,
  Monitor,
  Layers,
];

export function IndustryMenu({
  onSelect,
  mobile = false,
}: {
  onSelect: () => void;
  mobile?: boolean;
}) {
  return (
    <nav
      aria-label="Industries navigation"
      className={
        mobile ? "space-y-7 py-5" : "mx-auto grid max-w-[1300px] grid-cols-5 gap-6 px-6 py-8"
      }
    >
      {guideClusters.map((cluster) => {
        return (
          <div key={cluster.id} className="min-w-0">
            <h2 className="mb-4 text-[13px] font-normal leading-5 text-body-copy">
              {cluster.label}
            </h2>
            <div className="space-y-1">
              {cluster.guides.map((guide, index) => {
                const Icon = industryIcons[guide.number - 1] ?? Layers;
                return (
                  <Link
                    key={guide.key}
                    to="/integrations/$slug"
                    params={{ slug: guide.key }}
                    onClick={onSelect}
                    className="nav-item group flex min-w-0 items-center gap-2.5 rounded-lg px-2 py-2.5 transition-colors hover:bg-primary/5 focus-visible:outline focus-visible:outline-primary"
                    style={{ "--d": `${index * 35}ms` } as React.CSSProperties}
                  >
                    <span
                      className="icon-tile grid size-9 shrink-0 place-items-center rounded-lg"
                      style={
                        {
                          "--h": `${[28, 350, 45, 15, 330, 60][(guide.number - 1) % 6]}`,
                        } as React.CSSProperties
                      }
                    >
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="min-w-0 text-[12px] font-medium leading-[1.5]">
                      {guide.industry}
                    </span>
                    <ArrowUpRight className="ml-auto size-3 shrink-0 text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
