
import Image from "next/image";
import { Archivo } from "next/font/google";
import ParticleText from "@/components/ParticleText";
import ExploreHub from "@/components/about/ExploreHub";
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
});

export default function AboutPage() {
  return (
    <main
      className={`${archivo.className} min-h-screen bg-[#0D0D0D] text-white`}
    >
      <section
        className="
          mx-auto grid min-h-screen w-full max-w-[1500px]
          grid-cols-1 items-center gap-10
          px-6 py-28 sm:px-10
          md:grid-cols-[minmax(300px,0.68fr)_minmax(0,1.32fr)]
          md:gap-6 md:px-10
          lg:gap-8 lg:px-12
        "
      >
        {/* LEFT: ABOUT HEADING */}
        <div className="flex min-w-0 items-center">
          <div className="group relative inline-block cursor-pointer">

            <h1
              className="
                font-extrabold leading-[0.95] tracking-tight
                [font-stretch:125%]
                text-[clamp(64px,7vw,108px)]
                transition-opacity duration-200
                group-hover:opacity-0
              "
            >
              ABOUT
            </h1>

            {/* Particle text on hover */}
            <div
              className="
                pointer-events-auto absolute inset-0
                opacity-0 transition-opacity duration-200
                group-hover:opacity-100
              "
            >
              <ParticleText
                text="ABOUT"
                color="#FFFFFF"
                highlightColor="#E5E8EB"
                particleSize={2}
                density={4}
                fontSize="clamp(64px, 7vw, 108px)"
                fontWeight={800}
                fontFamily="inherit"
                trigger="hover"
                intro="gather"
                glow={false}
                clickBurst={false}
                pointerRepel={25}
                className="!min-h-0 h-full w-full"
              />
            </div>
          </div>
        </div>

        {/* RIGHT: INTERACTIVE ROBOTICS IMAGE */}
        <div className="hero-image group relative aspect-[2/1] w-full overflow-hidden rounded-[10px]">

          {/* Robotics photograph */}
          <Image
            src="/images/robotics-hero.png"
            alt="Robotics project built by Robotics Club VIT Chennai"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 70vw"
            className="
              object-cover
              transition-transform duration-700 ease-out
              group-hover:scale-[1.06]
            "
          />

          {/* Dark gradient */}
          <div
            className="
              absolute inset-0 z-10
              bg-gradient-to-r
              from-black/75 via-black/40 to-black/10
              transition-opacity duration-500
              group-hover:from-black/65
            "
          />

          {/* Light sweep */}
          <span className="hero-shine" aria-hidden="true" />

          {/* Description */}
          <div className="absolute inset-0 z-30 flex items-center p-6 sm:p-8 lg:p-10 [perspective:1000px]">
            <p className="
    hero-copy
    max-w-[34rem]
    text-[clamp(17px,1.6vw,22.5px)]
    leading-[1.55]
    text-[#E5E8EB]
  ">
    The Robotics Club at VIT Chennai is a dynamic
    student-driven community dedicated to innovation,
    learning, and collaboration in robotics and automation.
    We provide a platform to explore cutting-edge
    technologies such as artificial intelligence,
    machine learning, and embedded systems.
  </p>

</div>

        </div>
      </section>
    <ExploreHub />
    </main>
  );
}
