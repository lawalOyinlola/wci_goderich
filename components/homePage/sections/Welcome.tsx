import CaretButton from "@/components/ui/caret-button";
import { ParallaxImage, Reveal } from "@/components/motion";
import { CHURCH_INFO } from "@/lib/constants";

export default function Welcome() {
  const { ABOUT_US } = CHURCH_INFO;

  return (
    <section className="overflow-x-clip bg-muted-foreground/10">
      {/* overflow-x-clip: the slide-in article starts offset to the right.
          Unclipped, it widens the page on phones, which pushes the fixed
          countdown ribbon partly below the screen. */}
      <div className="container max-w-500 pl-0 flex flex-col md:flex-row items-stretch gap-10">
        <Reveal
          variant="slide-right"
          className="md:w-1/2 relative h-[400px] md:h-auto"
        >
          <ParallaxImage
            src="/images/church.webp"
            alt="WCI Goderich Church Welcome"
            className="absolute inset-0"
            sizes="(max-width: 768px) 100vw, 50vw"
            preload
          />
        </Reveal>
        <Reveal
          as="article"
          variant="slide-left"
          className="md:w-1/2 py-20 flex flex-col gap-6 items-start px-4"
        >
          <h2 className="heading-1">Connect, Grow and Serve with us</h2>

          <div className="text-muted-foreground leading-7 max-lg:line-clamp-7">
            {ABOUT_US.map((about, index) => (
              <div key={index}>
                <p>{about}</p>
                {index !== ABOUT_US.length - 1 && <br />}
              </div>
            ))}
          </div>

          <CaretButton
            href="/about"
            text="Read More"
            aria-label="Find out more about our church"
          />
        </Reveal>
      </div>
    </section>
  );
}
