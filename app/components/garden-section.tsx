import { H2 } from "./header-2";
import { SectionSmallHeader } from "./section-small-header";

const photos = [
  "flowers_1",
  "spa",
  "fire_1",
  "fire_2",
  "sauna",
  "treehouse",
  "pond",
  "flowers_2",
  "flowers_3",
  "flowers_4",
  "flowers_5",
  "flowers_6",
  "flowers_7",
];

export function GardenSection() {
  return (
    <section id="garden" className="scroll-mt-(--header) page-stack">
      <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] h-full">
        {/* Mobile: photos on top with a fixed aspect ratio. Desktop: left column. */}
        <div className="relative order-2 lg:order-0 aspect-4/3 lg:aspect-auto">
          <div className="grid grid-cols-2 gap-4">
            <img
              src={`/photos/garden/flowers_1.jpg`}
              alt=""
              loading="lazy"
              className="rounded-4xl overflow-clip shadow-xl h-80 w-full object-cover col-span-2"
            />
            <img
              src={`/photos/garden/spa.jpg`}
              alt=""
              loading="lazy"
              className="rounded-4xl overflow-clip shadow-xl h-80 w-full object-cover"
            />
            <img
              src={`/photos/garden/fire_1.jpg`}
              alt=""
              loading="lazy"
              className="rounded-4xl overflow-clip shadow-xl h-80 w-full object-cover"
            />
            <img
              src={`/photos/garden/fire_2.jpg`}
              alt=""
              loading="lazy"
              className="rounded-4xl overflow-clip shadow-xl h-80 w-full object-cover"
            />
            <img
              src={`/photos/garden/pond.jpg`}
              alt=""
              loading="lazy"
              className="rounded-4xl overflow-clip shadow-xl h-80 w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="shrink flex flex-col justify-center items-center gap-6 lg:gap-8 px-6 py-16 lg:px-8 lg:py-3">
            <SectionSmallHeader>Just beyond your door,</SectionSmallHeader>
            <H2
              styling={{
                container: "text-black text-center",
              }}
            >
              room to slow down.
            </H2>
            <div className="text-black w-full max-w-xl text-pretty text-center leading-7 lg:leading-8 lg:text-lg">
              The backyard garden is shared with your hosts. Wander the paths,
              sit by the pond, soak in the hot tub, warm up in the sauna, linger
              by the fire pit, or climb up to the treehouse to sip your morning
              coffee. Your hosts are usually nearby if you need anything.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
