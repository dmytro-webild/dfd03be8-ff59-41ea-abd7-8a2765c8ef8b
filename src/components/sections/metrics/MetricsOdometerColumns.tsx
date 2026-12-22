import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import NickhoOdometer from "@/components/kit/NickhoOdometer";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Metric = { value: number | string;prefix?: string; suffix?: string; label: string };

type MetricsOdometerColumnsProps = {
  title?: string;
  items: Metric[];
  ariaLabel?: string;
  className?: string;
};

const columns = (count: number) => {
  if (count === 1) return "grid-cols-1";
  if (count === 2) return "grid-cols-2";
  if (count === 3) return "grid-cols-2 lg:grid-cols-3";
  if (count === 4) return "grid-cols-2 lg:grid-cols-4";
  if (count <= 6) return "grid-cols-2 lg:grid-cols-3";
  return "grid-cols-2 lg:grid-cols-4";
};

const MetricsOdometerColumns = ({ title, items, ariaLabel, className }: MetricsOdometerColumnsProps) => {
  const listRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const play = useInView(listRef, { once: true, amount: 0.3 });

  return (
    <section aria-label={ariaLabel ?? title ?? "Key figures"} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {title && <MaskedLineReveal tag="h2" text={title} from="110%" duration={0.6} stagger={0.04} ease={[0.16, 1, 0.3, 1]} className="mb-[clamp(2.5rem,5vw,4rem)] max-w-[16em] text-balance text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]" />}
        <ul ref={listRef} className={cn("grid gap-y-[clamp(1rem,3vw,2rem)]", columns(items.length))}>
          {items.map((item, index) => (
            <li key={index} className="relative flex min-w-0 flex-col gap-2 px-[clamp(1rem,2vw,1.5rem)] py-[clamp(1.5rem,3vw,2.5rem)] [container-type:inline-size]">
              <motion.div
                aria-hidden="true"
                initial={reduce ? false : { scaleY: 0 }}
                animate={play || reduce ? { scaleY: 1 } : undefined}
                transition={{ duration: 1.6, ease: [0.645, 0.045, 0.355, 1], delay: ((index * 7) % 5) * 0.06 }}
                className="absolute inset-y-0 left-0 w-px origin-top bg-foreground/10"
              />
              <NickhoOdometer
                value={item.value}
                prefix={item.prefix}
                suffix={item.suffix}
                play={play}
                delay={0.2 + index * 0.08}
                className="font-[family-name:var(--font-heading)] text-[length:min(calc(var(--text-display)*0.5),26cqi)] uppercase"
              />
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={play || reduce ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.4 + index * 0.08 }}
                className="text-balance text-[length:var(--text-small)] leading-[1.4] text-foreground/80"
              >
                {item.label}
              </motion.p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default MetricsOdometerColumns;
