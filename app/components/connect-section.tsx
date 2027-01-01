import { ConnectForm } from "./connect-form";
import { H2 } from "./header-2";
import { SectionSmallHeader } from "./section-small-header";

export function ConnectSection() {
  return (
    <section
      id="connect"
      className="relative shrink w-full scroll-mt-(--header) overflow-clip"
    >
      <img
        src="/photos/apartment/balcony_2.jpg"
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover object-[0%_55%]"
      />
      <div className="relative min-h-164 px-6 py-12 lg:p-32 bg-primary-2/70 backdrop-blur-xs">
        <div className="page-stack grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col justify-center gap-6 lg:gap-8">
            <SectionSmallHeader>Connect with us</SectionSmallHeader>
            <H2 styling={{ container: "text-white" }}>
              Your garden escape is waiting.
            </H2>
          </div>
          <ConnectForm />
        </div>
      </div>
    </section>
  );
}
