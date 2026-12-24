import Chaos from "@/components/Chaos";
import Faq from "@/components/Faq";
import Layers from "@/components/Layers";
import ServiceStack from "@/components/ServiceStack";
import Swipe from "@/components/Swipe";
import { process } from "@/data/content";

const gutter = "px-6 sm:px-10 lg:px-16 xl:px-24";

/** How far each step sits below the top one, so the four climb to launch. */
const climb = ["lg:mt-60", "lg:mt-40", "lg:mt-20", ""];

export default function Services() {
  return (
    <>
      <Layers />

      <div className={gutter}>
        <Chaos />
      </div>

      <ServiceStack />

      <section className={`${gutter} relative border-t border-border bg-background pt-24`}>
        <div className="relative">
          {/* Sits in the space above the lower steps. */}
          <h2 className="display-2 lg:absolute lg:left-0 lg:top-0">How it works.</h2>
          <Swipe
            as="ol"
            className="mt-12 grid gap-y-10 max-[60rem]:gap-0 lg:mt-0 lg:grid-cols-4 lg:gap-y-0"
          >
            {process.map((step, i) => (
              <li
                key={step.title}
                className={`border-t border-accent pt-5 max-[60rem]:w-[min(78%,22rem)] max-[60rem]:pr-8 lg:border-l lg:pb-10 lg:pl-6 lg:pr-6 ${climb[i]}`}
              >
                <h3 className="text-2xl font-medium tracking-tight xl:text-3xl">
                  <span className="text-accent">{i + 1}.</span> {step.title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </Swipe>
        </div>

        <Faq />
      </section>
    </>
  );
}
