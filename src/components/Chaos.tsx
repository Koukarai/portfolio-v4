import { CSSProperties } from "react";
import {
  LuCalendarX,
  LuNotebookPen,
  LuPhoneMissed,
  LuReceipt,
  LuSheet,
} from "react-icons/lu";
import { SiWhatsapp } from "react-icons/si";

/* The things a business run by hand piles up. The badges are illustration. */
const clutter = [
  { Icon: SiWhatsapp, badge: "99+", x: "4%", y: "34%", tilt: "-9deg", wide: true },
  { Icon: LuNotebookPen, badge: "Page torn", x: "24%", y: "6%", tilt: "8deg" },
  { Icon: LuPhoneMissed, badge: "7", x: "58%", y: "4%", tilt: "-6deg" },
  { Icon: LuCalendarX, badge: "Double booked", x: "82%", y: "30%", tilt: "10deg", wide: true },
  { Icon: LuSheet, badge: "final_v3", x: "14%", y: "80%", tilt: "7deg" },
  { Icon: LuReceipt, badge: "Unpaid?", x: "74%", y: "82%", tilt: "-8deg" },
];

const pains = [
  "Bookings in a notebook end up double booked.",
  "Orders in a chat get buried under other chats.",
  "Figures in a spreadsheet are out of date by Friday.",
];

export default function Chaos() {
  return (
    <div className="relative mt-24 border-y border-border py-32 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 hidden size-full fill-none stroke-muted/50 md:block"
        >
          {[
            "M9 33 Q18 26 24 15",
            "M63 11 Q78 12 83 29",
            "M19 79 Q9 68 8 48",
            "M73 86 Q60 92 52 80",
          ].map((d) => (
            <path key={d} d={d} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {clutter.map(({ Icon, badge, x, y, tilt, wide }, i) => (
          <span
            key={badge}
            // The two beside the headline have no room on a phone.
            className={`clutter absolute size-14 items-center justify-center rounded-2xl border border-border bg-background shadow-xl sm:size-16 ${wide ? "hidden md:flex" : "flex"}`}
            style={
              { left: x, top: y, rotate: tilt, animationDelay: `${i * -1.1}s` } as CSSProperties
            }
          >
            <Icon className="size-7" />
            <span className="absolute -right-3 -top-2 whitespace-nowrap rounded-full bg-[#b91c1c] px-2 py-0.5 text-[11px] font-medium text-white">
              {badge}
            </span>
          </span>
        ))}
      </div>

      <h2 className="mx-auto max-w-[12em] text-center text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-tight">
        Running it by hand gets messy.
      </h2>
      <ul className="mx-auto mt-12 grid max-w-4xl gap-6 text-center sm:grid-cols-3">
        {pains.map((pain) => (
          <li key={pain} className="mx-auto max-w-[16rem] font-mono text-sm text-muted">
            {pain}
          </li>
        ))}
      </ul>
    </div>
  );
}
