import type { PropsWithChildren } from "react";
import { ChevronDown } from "lucide-react";
import { H2 } from "./header-2";
import { SectionSmallHeader } from "./section-small-header";

export function FAQSection() {
  return (
    <section
      id="faq"
      className="shrink scroll-mt-(--header) mx-auto w-11/12 md:w-10/12 lg:w-9/12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 px-6 py-12 md:p-32">
        <div className="flex flex-col justify-center gap-6 md:gap-8">
          <SectionSmallHeader>Good to know</SectionSmallHeader>
          <div className="flex flex-col gap-2">
            <H2>Frequently asked</H2>
            <H2>questions.</H2>
          </div>
        </div>
        <div className="flex flex-col gap-8 border rounded-2xl border-primary-1/50 py-8 divide-y divide-primary-1/50">
          <Details>
            <Summary>Is the apartment private?</Summary>
            <Content>
              <p>
                Yes. The Garden Apartment is tucked at the back of our home,
                with its own private entrance. We share the backyard garden, hot
                tub, sauna, fire pit and treehouse with our guests, but we'll
                always give you your space while you're enjoying them.
              </p>
            </Content>
          </Details>
          <Details>
            <Summary>Where do guests park?</Summary>
            <Content>
              <p>
                A reserved parking space is located in front of the wooden
                privacy gate. From there, a landscaped sidewalk leads to your
                private entrance.
              </p>
            </Content>
          </Details>
          <Details>
            <Summary>Can guests use the outdoor amenities?</Summary>
            <Content>
              <p>
                Yes. Guests are welcome to enjoy the hot tub, sauna, fire pit
                and treehouse. Because these are in shared areas, we simply ask
                that you let us know when you plan to use them so we can give
                you privacy.
              </p>
            </Content>
          </Details>
          <Details>
            <Summary>What are the check-in and checkout times?</Summary>
            <Content>
              <p>
                Check-in is at 3:00 PM or anytime afterward. Checkout is at
                11:00 AM.
              </p>
            </Content>
          </Details>
          <Details>
            <Summary>Is the apartment suitable for children?</Summary>
            <Content>
              <p>
                For safety reasons, we don't allow children. The loft and open
                stairs just aren't made for little ones.
              </p>
            </Content>
          </Details>
          <Details>
            <Summary>
              How far is the apartment from downtown Coeur d'Alene?
            </Summary>
            <Content>
              <p>
                The apartment is in a quiet neighborhood, a couple miles from
                downtown Coeur d'Alene, about a 10-minute drive.
              </p>
            </Content>
          </Details>
        </div>
      </div>
    </section>
  );
}

function Details({ children }: PropsWithChildren) {
  return (
    <details className="px-6 group flex flex-col gap-4 hover:cursor-pointer [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-hidden details-content:opacity-0 details-content:transition-[height,opacity,content-visibility] details-content:duration-300 details-content:ease-in-out details-content:transition-discrete open:details-content:h-auto open:details-content:opacity-100 motion-reduce:details-content:transition-none">
      {children}
    </details>
  );
}

function Summary({ children }: PropsWithChildren) {
  return (
    <summary className="text-black flex list-none items-center justify-between gap-4 text-lg font-georgia [&::-webkit-details-marker]:hidden">
      <span>{children}</span>
      <ChevronDown
        aria-hidden="true"
        className="size-5 shrink-0 transition-transform duration-300 ease-in-out group-open:rotate-180 motion-reduce:transition-none text-accent-2"
      />
    </summary>
  );
}

function Content({ children }: PropsWithChildren) {
  return <div className="text-neutral-600 py-4">{children}</div>;
}
