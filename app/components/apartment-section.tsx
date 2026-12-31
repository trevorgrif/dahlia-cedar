import { Carousel } from "./carousel/carousel-context";
import { FeatureTable } from "./feature-table";
import { FeatureTableNew } from "./feature-table-new";
import { H2 } from "./header-2";
import { SectionSmallHeader } from "./section-small-header";
import { ViewAvailabilityButton } from "./view-availability-button";

const photos = [
  "living_room_1",
  "living_room_2",
  "living_room_3",
  "living_room_4",
  "bedroom_1",
  "bedroom_2",
  "kitchen_1",
  "shelves",
  "balcony_1",
  "balcony_2",
  "bathroom_1",
  "bathroom_2",
];

export function ApartmentSection() {
  return (
    <section id="apartment" className="bg-white shrink scroll-mt-(--header)">
      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] md:max-h-min">
        <span className="flex flex-col gap-6 md:gap-8 justify-center px-6 py-10 md:px-16 md:py-8 h-fit">
          <SectionSmallHeader>The Apartment</SectionSmallHeader>
          <div className="flex flex-col text-3xl md:text-4xl">
            <H2>A cozy place for</H2>
            <H2>two to relax.</H2>
          </div>
          <div className="text-neutral-600 md:text-lg">
            Everything you need for a quiet getaway, so you can settle in and
            let the outside world wait.The apartment is tucked at the back of
            our home in a quiet neighborhood, with its own private entrance.
          </div>
          <FeatureTable />
          <ViewAvailabilityButton className="w-full md:w-fit text-neutral" />
        </span>

        {/* Mobile: photos on top with a fixed aspect ratio. Desktop: right column. */}
        <div className="relative aspect-4/3 md:aspect-auto">
          <div className="absolute inset-0">
            <Carousel>
              <Carousel.Slider>
                {photos.map((name) => (
                  <Carousel.Slide key={name}>
                    <img
                      src={`/photos/apartment/${name}.jpg`}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover"
                    />
                  </Carousel.Slide>
                ))}
              </Carousel.Slider>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ApartmentSectionNew() {
  return (
    <section
      id="apartment"
      className="bg-white shrink scroll-mt-(--header) mx-auto w-11/12 md:w-10/12 lg:w-9/12"
    >
      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] md:max-h-min">
        <span className="flex flex-col gap-6 md:gap-8 justify-center px-6 py-10 md:px-16 md:py-8 h-fit">
          <SectionSmallHeader>The Apartment</SectionSmallHeader>
          <div className="flex flex-col text-3xl md:text-4xl">
            <H2>A cozy place for</H2>
            <H2>two to relax.</H2>
          </div>
          <div className="text-neutral-600 md:text-lg">
            Everything you need for a quiet getaway, so you can settle in and
            let the outside world wait.The apartment is tucked at the back of
            our home in a quiet neighborhood, with its own private entrance.
          </div>
          <FeatureTableNew />
          <ViewAvailabilityButton className="w-full md:w-fit text-neutral" />
        </span>

        {/* Mobile: photos on top with a fixed aspect ratio. Desktop: right column. */}
        <div className="relative aspect-4/3 md:aspect-auto">
          <div className="absolute inset-0 flex flex-col justify-center">
            <Carousel>
              <Carousel.Slider styling={{ container: "h-180 w-full" }}>
                {photos.map((name) => (
                  <Carousel.Slide
                    key={name}
                    styling={{
                      container: "rounded-4xl m-8 overflow-clip shadow-xl",
                    }}
                  >
                    <img
                      src={`/photos/apartment/${name}.jpg`}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </Carousel.Slide>
                ))}
              </Carousel.Slider>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
}
