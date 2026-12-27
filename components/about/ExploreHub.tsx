
"use client";
import {
  Camera,
  Network,
  MapPin,
  Mail,
} from "lucide-react";
import CircularText from "@/components/CircularText";
import CurvedLoop from "@/components/CurvedLoop";
import ReachUsDock from "@/components/about/ReachUsDock";
import { Dock, DockIcon } from "@/components/ui/dock";
import Image from "next/image";
import { useEffect, useState, type PointerEvent } from "react";
import styles from "./ExploreHub.module.css";

import StorySlider from "@/components/about/story/StorySlider";
import CircularGallery, {
  type GalleryItem,
} from "@/components/CircularGallery";
import FlexCarousel, {
  type FlexCarouselItem,
} from "@/components/FlexCarousel";
import { Marquee } from "@/components/ui/marquee";

/* TYPES */

type PanelId =
  | "vision"
  | "mission"
  | "story"
  | "achievements"
  | "next";

type PanelContent = {
  eyebrow: string;
  lead: string;
  image: string;
  alt: string;
  caption: string;
  heading: string;
  description: string;
  subheading: string;
  extra: string;
  actions: string[];
};

/* FLOATING LABELS */

const pills: {
  id: PanelId;
  label: string;
  mark: string;
  position: string;
  image: string;
}[] = [
  {
    id: "vision",
    label: "OUR VISION",
    mark: "◈",
    position: "visionPosition",
    image: "/images/vision.jpeg",
  },
  {
    id: "mission",
    label: "OUR MISSION",
    mark: "✳",
    position: "missionPosition",
    image: "/images/mission.jpeg",
  },
  {
    id: "story",
    label: "OUR STORY",
    mark: "〰",
    position: "storyPosition",
    image: "/images/robo3.jpeg",
  },
  {
    id: "achievements",
    label: "ACHIEVEMENTS",
    mark: "▦",
    position: "achievementPosition",
    image: "/images/robo4.jpeg",
  },
  {
    id: "next",
    label: "WHAT'S NEXT?",
    mark: "↗",
    position: "nextPosition",
    image: "/images/robo5.jpeg",
  },
];

/* VISION AND MISSION CONTENT */

const visionMissionContent: Record<
  "vision" | "mission",
  PanelContent
> = {
  vision: {
    eyebrow: "THE FUTURE WE'RE BUILDING",
    lead:
      "To create a community where curiosity turns into innovation, and students are empowered to design robotic solutions that make a meaningful difference.",
    image: "/images/vision.jpeg",
    alt: "Robotics Club VIT Chennai vision",
    caption: "Curiosity into creation",
    heading: "A community of creators",
    description:
      "We envision RCVITC as a space where students can explore ideas beyond the classroom, experiment across disciplines and grow into confident creators through robotics and automation.",
    subheading: "Innovation that matters",
    extra:
      "We aspire to encourage thoughtful robotic solutions that are safe, accessible and useful to people, while inspiring the next generation of innovators.",
    actions: [
      "Encourage curiosity, creativity and independent thinking.",
      "Create opportunities to explore emerging technologies.",
      "Promote collaboration and innovation across disciplines.",
      "Build solutions that address meaningful real-world challenges.",
    ],
  },

  mission: {
    eyebrow: "OUR PURPOSE · OUR COMMITMENT",
    lead:
      "To make robotics a hands-on, collaborative learning experience where students learn, build, experiment and transform ideas into working solutions.",
    image: "/images/mission.jpeg",
    alt: "Robotics Club VIT Chennai mission",
    caption: "Learning through building",
    heading: "Learn by doing",
    description:
      "We organise hands-on workshops in mechanics, electronics and programming, giving members the practical foundations to design, build and program robots.",
    subheading: "From skills to real-world experience",
    extra:
      "Through projects, workshops and competitions, members strengthen their technical abilities, teamwork and creativity while developing solutions to real-world challenges.",
    actions: [
      "Conduct hands-on workshops in mechanics, electronics and programming.",
      "Build robots and participate in inter-college competitions.",
      "Invite industry professionals to teach, mentor and share their experience.",
      "Help members build a portfolio of practical projects.",
      "Take on projects that are safe, accessible and useful to people.",
    ],
  },
};

/* VISION AND MISSION POPUP */

function VisionMissionPanel({
  panel,
}: {
  panel: "vision" | "mission";
}) {
  const content = visionMissionContent[panel];

  return (
    <div className={styles.visionMissionContent}>
      <div className={styles.panelIntro}>
        <span className={styles.panelEyebrow}>
          {content.eyebrow}
        </span>

        <p className={styles.panelLead}>
          {content.lead}
        </p>
      </div>

      <figure className={styles.panelImageWrap}>
        <Image
          src={content.image}
          alt={content.alt}
          fill
          priority
          sizes="(max-width: 768px) 90vw, 950px"
          className={styles.panelImage}
        />

        <figcaption className={styles.imageCaption}>
          {content.caption}
        </figcaption>
      </figure>

      <div className={styles.panelDetails}>
        <article>
          <span className={styles.detailNumber}>
            01 / THE IDEA
          </span>

          <h3>{content.heading}</h3>
          <p>{content.description}</p>
        </article>

        <article>
          <span className={styles.detailNumber}>
            02 / THE PURPOSE
          </span>

          <h3>{content.subheading}</h3>
          <p>{content.extra}</p>
        </article>
      </div>

      <div className={styles.panelCommitments}>
        <span className={styles.detailNumber}>
          {panel === "vision"
            ? "WHAT WE ASPIRE TO"
            : "HOW WE MAKE IT HAPPEN"}
        </span>

        <ul className={styles.panelList}>
          {content.actions.map((action, index) => (
            <li key={index}>
              <span
                className={styles.listMarker}
                aria-hidden="true"
              />
              <span>{action}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.panelFooter}>
        ROBOTICS CLUB · VIT CHENNAI
      </div>
    </div>
  );
}

/* ACHIEVEMENTS GALLERY DATA */

const achievementGalleryItems: GalleryItem[] = [
  {
    image: "/images/vision.jpeg",
    text: "Our Vision",
    alt: "Robotics Club vision photograph",
    description:
      "An introduction to the ideas and ambitions that guide RCVITC.",
  },
  {
    image: "/images/mission.jpeg",
    text: "Our Mission",
    alt: "Robotics Club mission photograph",
    description:
      "A glimpse of the club's focus on hands-on learning, collaboration and building.",
  },
  {
    image: "/images/robo3.jpeg",
    text: "Ideas in Motion",
    alt: "Robotics Club photograph",
    description:
      "A moment from the curiosity, experimentation and creativity behind robotics.",
  },
  {
    image: "/images/robo4.jpeg",
    text: "Building Together",
    alt: "Robotics Club photograph",
    description:
      "A glimpse into the teamwork and shared problem-solving that drive the club.",
  },
  {
    image: "/images/robo5.jpeg",
    text: "Exploring Robotics",
    alt: "Robotics Club photograph",
    description:
      "Exploring robotics through practical learning, curiosity and experimentation.",
  },
  {
    image: "/images/robo6.jpeg",
    text: "Learning by Doing",
    alt: "Robotics Club photograph",
    description:
      "A snapshot of the practical experiences that help members grow as creators.",
  },
  {
    image: "/images/robo7.jpeg",
    text: "Beyond the Classroom",
    alt: "Robotics Club photograph",
    description:
      "The club encourages students to explore ideas beyond the classroom.",
  },
  {
    image: "/images/robotics-hero.png",
    text: "The RCVITC Journey",
    alt: "Robotics Club VIT Chennai",
    description:
      "A visual snapshot of the curiosity and creativity at the heart of RCVITC.",
  },
];



/* SHOW INTEREST / REACH US */

function ReachUsSection() {
  const slideshowImages = [
    "/images/robotics-hero.png",
    "/images/vision.jpeg",
    "/images/mission.jpeg",
    "/images/robo3.jpeg",
    "/images/robo4.jpeg",
    "/images/robo5.jpeg",
    "/images/robo6.jpeg",
    "/images/robo7.jpeg",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentImage((previous) =>
        (previous + 1) % slideshowImages.length
      );
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const contact = String(formData.get("contact") || "");
    const message = String(formData.get("message") || "");

    const subject = encodeURIComponent(
      `Website enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nVIT Email: ${email}\nContact: ${contact}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:contact@rcvitc.in?subject=${subject}&body=${body}`;
  }

  const fieldStyle: React.CSSProperties = {
    width: "100%",
    boxSizing: "border-box",
    padding: "17px 18px",
    background: "#101010",
    border: "1px solid #383838",
    borderRadius: "9px",
    color: "#FFFFFF",
    fontSize: "14px",
    outline: "none",
    fontFamily: "inherit",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    color: "#EEEEEE",
    fontSize: "14px",
    fontWeight: 600,
    marginBottom: "10px",
  };

  return (
    <section
      id="reach-us"
      style={{
        width: "100%",
        padding: "90px 20px 100px",
        background: "#0D0D0D",
        color: "#FFFFFF",
      }}
    >
      <div
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
        }}
      >
        {/* SECTION HEADING */}

        <div
          style={{
            textAlign: "center",
            marginBottom: "48px",
          }}
        >
          <span
            style={{
              color: "#92999F",
              fontSize: "11px",
              letterSpacing: "0.22em",
            }}
          >
            LET'S CONNECT
          </span>

          <h2
            style={{
              fontSize: "clamp(36px, 5vw, 58px)",
              fontWeight: 800,
              letterSpacing: "-0.045em",
              margin: "13px 0 0",
            }}
          >
            SHOW INTEREST
          </h2>
        </div>

        {/* SPLIT LAYOUT */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
            gap: "clamp(30px, 5vw, 65px)",
            alignItems: "stretch",
          }}
        >
          {/* LEFT: AUTOMATIC IMAGE SLIDESHOW */}

          <div
            style={{
              position: "relative",
              minHeight: "530px",
              height: "100%",
              overflow: "hidden",
              borderRadius: "15px",
              background: "#191622",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            {slideshowImages.map((image, index) => (
              <div
                key={image}
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: currentImage === index ? 1 : 0,
                  transition: "opacity 650ms ease",
                }}
              >
                <Image
                  src={image}
                  alt={`Robotics Club VIT Chennai moment ${index + 1}`}
                  fill
                  sizes="(max-width: 800px) 90vw, 550px"
                  priority={index === 0}
                  style={{
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
              </div>
            ))}

            {/* IMAGE OVERLAY */}

            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.85), transparent 65%)",
                pointerEvents: "none",
              }}
            />

            {/* SLIDESHOW TEXT */}

            <div
              style={{
                position: "absolute",
                bottom: "35px",
                left: "30px",
                right: "30px",
                zIndex: 2,
              }}
            >
              <span
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  color: "#D0D0D0",
                }}
              >
                ROBOTICS CLUB · VIT CHENNAI
              </span>

              <h3
                style={{
                  fontSize: "clamp(24px, 3vw, 34px)",
                  lineHeight: 1.2,
                  fontWeight: 700,
                  marginTop: "12px",
                  maxWidth: "380px",
                }}
              >
                Building ideas.
                <br />
                Creating possibilities.
              </h3>

              {/* SLIDE INDICATORS */}

              <div
                style={{
                  display: "flex",
                  gap: "7px",
                  marginTop: "25px",
                }}
              >
                {slideshowImages.map((image, index) => (
                  <span
                    key={image}
                    style={{
                      width: currentImage === index ? "27px" : "8px",
                      height: "4px",
                      borderRadius: "10px",
                      background:
                        currentImage === index
                          ? "#FFFFFF"
                          : "rgba(255,255,255,0.4)",
                      transition: "width 300ms ease",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: CONTACT FORM */}

          <div
            style={{
              padding: "clamp(5px, 2vw, 18px) 0",
            }}
          >
            <h3
              style={{
                fontSize: "clamp(25px, 3vw, 34px)",
                fontWeight: 700,
                margin: "0 0 12px",
                letterSpacing: "-0.03em",
              }}
            >
              Let's hear from you.
            </h3>

            <p
              style={{
                color: "#999999",
                fontSize: "13px",
                lineHeight: 1.7,
                marginBottom: "32px",
              }}
            >
              Interested in robotics, collaboration or joining
              our community? Drop us a message.
            </p>

            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "22px",
              }}
            >
              {/* NAME */}

              <div>
                <label htmlFor="contact-name" style={labelStyle}>
                  Your name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  required
                  style={fieldStyle}
                />
              </div>

              {/* VIT EMAIL */}

              <div>
                <label htmlFor="contact-email" style={labelStyle}>
                  Your email (VIT)
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="yourname@vitstudent.ac.in"
                  required
                  style={fieldStyle}
                />
              </div>

              {/* CONTACT NUMBER */}

              <div>
                <label htmlFor="contact-number" style={labelStyle}>
                  Your contact
                </label>

                <input
                  id="contact-number"
                  name="contact"
                  type="tel"
                  placeholder="Enter your phone number"
                  required
                  style={fieldStyle}
                />
              </div>

              {/* MESSAGE */}

              <div>
                <label htmlFor="contact-message" style={labelStyle}>
                  Leave a message for us
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us what you have in mind..."
                  required
                  rows={6}
                  style={{
                    ...fieldStyle,
                    minHeight: "155px",
                    resize: "vertical",
                    lineHeight: 1.7,
                  }}
                />
              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                style={{
                  width: "fit-content",
                  minWidth: "190px",
                  padding: "17px 27px",
                  border: "none",
                  borderRadius: "9px",
                  background: "#FFFFFF",
                  color: "#111111",
                  fontSize: "15px",
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "transform 200ms ease",
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Send message ↗
              </button>
            </form>

            <p
              style={{
                color: "#777777",
                fontSize: "11px",
                lineHeight: 1.6,
                marginTop: "18px",
              }}
            >
              Prefer email? Reach us directly at contact@rcvitc.in
            </p>
          </div>
        </div>
        <ReachUsDock />
      </div>
    </section>
  );
}


/* WHAT'S NEXT: EVENT TIMELINE */

const whatsNextItems: FlexCarouselItem[] = [
  {
    src: "/images/robo3.jpeg",
    alt: "Robotics club event",
    title: "EVENT 01",
    subtitle: "ADD EVENT NAME · DATE",
  },
  {
    src: "/images/robo4.jpeg",
    alt: "Robotics club event",
    title: "EVENT 02",
    subtitle: "ADD EVENT NAME · DATE",
  },
  {
    src: "/images/robo5.jpeg",
    alt: "Robotics club event",
    title: "EVENT 03",
    subtitle: "ADD EVENT NAME · DATE",
  },
  {
    src: "/images/robo6.jpeg",
    alt: "Robotics club event",
    title: "EVENT 04",
    subtitle: "ADD EVENT NAME · DATE",
  },
  {
    src: "/images/robo7.jpeg",
    alt: "Robotics club event",
    title: "EVENT 05",
    subtitle: "ADD EVENT NAME · DATE",
  },
  {
    src: "/images/robotics-hero.png",
    alt: "Robotics Club VIT Chennai",
    title: "MORE TO COME",
    subtitle: "THE JOURNEY CONTINUES",
  },
];



/* DEPARTMENTS AND OUR TEAM MARQUEE */


const departments = [
  {
    number: "01",
    name: "Web Development",
    lead: "Web Dev Lead",
  },
  {
    number: "02",
    name: "Operations & Outreach",
    lead: "Operations & Outreach Lead",
  },
  {
    number: "03",
    name: "Teaching",
    lead: "Teaching Lead",
  },
  {
    number: "04",
    name: "Design",
    lead: "Design Lead",
  },
  {
    number: "05",
    name: "Social Media & Marketing",
    lead: "Social Media & Marketing Lead",
  },
];


function DepartmentsTeamSection() {
  const [selectedDepartment, setSelectedDepartment] =
    useState<(typeof departments)[number] | null>(null);

  const departmentDescriptions: Record<string, string> = {
    "Web Development":
      "The Web Development team builds and maintains digital experiences for the club. From websites to interactive platforms, the department turns ideas into functional and engaging digital solutions.",

    "Operations & Outreach":
      "The Operations & Outreach team coordinates club activities, manages event logistics and builds connections with people and organisations.",

    Teaching:
      "The Teaching team encourages learning through workshops, knowledge-sharing sessions and practical guidance. It helps members strengthen their understanding of robotics and related technologies.",

    Design:
      "The Design team brings ideas to life visually. From creative assets and graphics to digital interfaces, it shapes the visual identity and communication of the club.",

    "Social Media & Marketing":
      "The Social Media & Marketing team manages the club's digital presence, creates engaging content and promotes events, projects and initiatives.",
  };

  useEffect(() => {
    if (!selectedDepartment) return;

    const previousOverflow = document.body.style.overflow;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedDepartment(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedDepartment]);

  return (
    <section
      style={{
        width: "100%",
        padding: "100px 0 90px",
        overflow: "hidden",
      }}
    >
      {/* SECTION HEADING */}

      <div
        style={{
          textAlign: "center",
          padding: "0 20px",
          marginBottom: "48px",
        }}
      >
        <span
          style={{
            display: "block",
            color: "#92999F",
            fontSize: "11px",
            letterSpacing: "0.2em",
            marginBottom: "14px",
          }}
        >
          THE PEOPLE BEHIND THE BUILDS
        </span>

        <h2
          style={{
            color: "#FFFFFF",
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            margin: 0,
          }}
        >
          OUR DEPARTMENTS
        </h2>

        <p
          style={{
            color: "#B5B5B5",
            fontSize: "15px",
            lineHeight: 1.7,
            maxWidth: "560px",
            margin: "16px auto 0",
          }}
        >
          Different skills, shared ideas and one community
          working towards building something bigger.
        </p>
      </div>

      {/* SINGLE MOVING DEPARTMENT ROW */}

      <div
        style={{
          width: "100%",
          overflow: "hidden",
          maskImage:
            "linear-gradient(to right, transparent, black 7%, black 93%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 7%, black 93%, transparent)",
        }}
      >
        <Marquee
          pauseOnHover
          repeat={4}
          className="py-4 [--duration:28s] [--gap:22px]"
        >
          {departments.map((department) => (
            <button
              key={department.number}
              type="button"
              onClick={() => setSelectedDepartment(department)}
              aria-haspopup="dialog"
              style={{
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                flexShrink: 0,
                width: "290px",
                minHeight: "175px",
                padding: "25px 28px",
                border: "1px solid rgba(255,255,255,0.13)",
                borderRadius: "15px",
                background: "#171717",
                color: "#FFFFFF",
                textAlign: "left",
                fontFamily: "inherit",
                cursor: "pointer",
                transition:
                  "background 250ms ease, border-color 250ms ease",
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.background = "#242424";
                event.currentTarget.style.borderColor =
                  "rgba(255,255,255,0.35)";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.background = "#171717";
                event.currentTarget.style.borderColor =
                  "rgba(255,255,255,0.13)";
              }}
            >
              <div>
                <span
                  style={{
                    display: "block",
                    color: "#858585",
                    fontSize: "10px",
                    letterSpacing: "0.18em",
                    marginBottom: "17px",
                  }}
                >
                  {department.number} / DEPARTMENT
                </span>

                <span
                  style={{
                    display: "block",
                    color: "#FFFFFF",
                    fontSize: "22px",
                    fontWeight: 700,
                    lineHeight: 1.3,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {department.name}
                </span>
              </div>

              <div
                style={{
                  borderTop: "1px solid rgba(255,255,255,0.13)",
                  paddingTop: "13px",
                  marginTop: "20px",
                }}
              >
                <span
                  style={{
                    display: "block",
                    color: "#858585",
                    fontSize: "10px",
                    letterSpacing: "0.14em",
                    marginBottom: "6px",
                  }}
                >
                  DEPARTMENT LEAD
                </span>

                <span
                  style={{
                    color: "#E5E5E5",
                    fontSize: "14px",
                    fontWeight: 500,
                  }}
                >
                  {department.lead}
                </span>
              </div>
            </button>
          ))}
        </Marquee>
      </div>

      {/* DEPARTMENT DETAIL POPUP */}

      {selectedDepartment && (
        <div
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedDepartment(null);
            }
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            background: "rgba(0,0,0,0.82)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="department-popup-title"
            style={{
              position: "relative",
              width: "min(920px, 100%)",
              maxHeight: "85vh",
              overflowY: "auto",
              padding: "clamp(28px, 5vw, 58px)",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: "18px",
              background: "#171717",
              color: "#FFFFFF",
              boxShadow: "0 30px 100px rgba(0,0,0,0.65)",
            }}
          >
            {/* CLOSE BUTTON */}

            <button
              type="button"
              onClick={() => setSelectedDepartment(null)}
              aria-label="Close details"
              style={{
                position: "absolute",
                top: "18px",
                right: "18px",
                width: "40px",
                height: "40px",
                border: "none",
                borderRadius: "50%",
                background: "#292929",
                color: "#FFFFFF",
                fontSize: "25px",
                cursor: "pointer",
              }}
            >
              ×
            </button>

            {/* DEPARTMENT DETAILS */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
                gap: "clamp(28px, 5vw, 65px)",
                alignItems: "start",
                paddingTop: "24px",
              }}
            >
              {/* LEFT: DEPARTMENT NAME */}

              <div>
                <span
                  style={{
                    display: "block",
                    color: "#92999F",
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    marginBottom: "22px",
                  }}
                >
                  {selectedDepartment.number} / OUR DEPARTMENTS
                </span>

                <h2
                  id="department-popup-title"
                  style={{
                    fontSize: "clamp(32px, 5vw, 54px)",
                    fontWeight: 800,
                    lineHeight: 1.08,
                    letterSpacing: "-0.045em",
                    margin: 0,
                  }}
                >
                  {selectedDepartment.name}
                </h2>
              </div>

              {/* RIGHT: DESCRIPTION AND LEAD */}

              <div style={{ paddingTop: "8px" }}>
                <span
                  style={{
                    display: "block",
                    color: "#92999F",
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    marginBottom: "17px",
                  }}
                >
                  ABOUT THE DEPARTMENT
                </span>

                <p
                  style={{
                    color: "#D0D0D0",
                    fontSize: "16px",
                    lineHeight: 1.9,
                    margin: 0,
                  }}
                >
                  {departmentDescriptions[selectedDepartment.name]}
                </p>

                <div
                  style={{
                    marginTop: "35px",
                    paddingTop: "20px",
                    borderTop: "1px solid rgba(255,255,255,0.13)",
                  }}
                >
                  <span
                    style={{
                      color: "#92999F",
                      fontSize: "10px",
                      letterSpacing: "0.16em",
                    }}
                  >
                    DEPARTMENT LEAD
                  </span>

                  <p
                    style={{
                      color: "#FFFFFF",
                      fontSize: "16px",
                      fontWeight: 600,
                      marginTop: "9px",
                    }}
                  >
                    {selectedDepartment.lead}
                  </p>

                  <span
                    style={{
                      color: "#92999F",
                      fontSize: "10px",
                      letterSpacing: "0.16em",
                    }}
                  >
                    EMAIL ADDRESS
                  </span>

                  <p
                    style={{
                      color: "#D0D0D0",
                      fontSize: "14px",
                      marginTop: "9px",
                    }}
                  >
                    To be added
                  </p>
                </div>
              </div>
            </div>

            {/* FOOTER */}

            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                marginTop: "38px",
                paddingTop: "18px",
                color: "#777E84",
                fontSize: "9px",
                letterSpacing: "0.18em",
                textAlign: "center",
              }}
            >
              ROBOTICS CLUB · VIT CHENNAI
            </div>
          </div>
        </div>
      )}
    </section>
  );
}


/* FACULTY COORDINATOR */

function FacultyCoordinatorSection() {
  const [reveal, setReveal] = useState({
    x: 50,
    y: 50,
    active: false,
  });

  function handleRevealMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();

    setReveal({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  }

  const revealMask = reveal.active
    ? `radial-gradient(circle 145px at ${reveal.x}% ${reveal.y}%, transparent 0%, transparent 48%, rgba(0,0,0,0.5) 72%, black 100%)`
    : "none";

  return (
    <section
      style={{
        width: "100%",
        maxWidth: "1150px",
        margin: "0 auto",
        padding: "80px 20px 110px",
        color: "#FFFFFF",
      }}
    >
      {/* SECTION LABEL */}

      <div
        style={{
          textAlign: "center",
          marginBottom: "48px",
        }}
      >
        <span
          style={{
            color: "#92999F",
            fontSize: "11px",
            letterSpacing: "0.2em",
            fontWeight: 600,
          }}
        >
          GUIDING THE JOURNEY
        </span>

        <h2
          style={{
            fontSize: "clamp(30px, 4vw, 46px)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            marginTop: "14px",
          }}
        >
          FACULTY COORDINATOR
        </h2>
      </div>

      {/* FACULTY CONTENT */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
          alignItems: "center",
          gap: "clamp(35px, 7vw, 90px)",
        }}
      >
        {/* LEFT: INTERACTIVE PORTRAIT */}

        <div
          onPointerMove={handleRevealMove}
          onPointerLeave={() =>
            setReveal((previous) => ({
              ...previous,
              active: false,
            }))
          }
          onClick={() =>
            setReveal((previous) => ({
              ...previous,
              active: !previous.active,
            }))
          }
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "1 / 1.08",
            maxWidth: "440px",
            overflow: "hidden",
            borderRadius: "16px",
            background: "#171717",
            border: "1px solid rgba(255,255,255,0.12)",
            cursor: "crosshair",
            isolation: "isolate",
            margin: "0 auto",
          }}
        >
          {/* LOGO UNDERNEATH */}

          <Image
            src="/images/rcvitc-logo.webp"
            alt="RCVITC logo"
            fill
            sizes="(max-width: 700px) 90vw, 440px"
            style={{
              objectFit: "contain",
              padding: "18%",
              background: "#050505",
            }}
          />

          {/* FACULTY PORTRAIT REVEAL LAYER */}

          <Image
            src="/images/faculty-coordinator.webp"
            alt="Dr. Arockia Selvakumar Arockia Doss"
            fill
            priority
            sizes="(max-width: 700px) 90vw, 440px"
            style={{
              objectFit: "cover",
              objectPosition: "center",
              maskImage: revealMask,
              WebkitMaskImage: revealMask,
              transition: "mask-image 100ms linear",
            }}
          />

          {/* IMAGE HINT */}

          <div
            style={{
              position: "absolute",
              bottom: "18px",
              left: "18px",
              zIndex: 2,
              color: "#FFFFFF",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textShadow: "0 2px 8px rgba(0,0,0,0.8)",
              pointerEvents: "none",
            }}
          >
            MOVE CURSOR TO REVEAL
          </div>
        </div>

        {/* RIGHT: FACULTY DETAILS */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "20px",
          }}
        >
          <span
            style={{
              color: "#92999F",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.2em",
            }}
          >
            ROBOTICS CLUB · VIT CHENNAI
          </span>

          <h2
            style={{
              fontSize: "clamp(30px, 4vw, 49px)",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.045em",
              margin: 0,
              maxWidth: "550px",
            }}
          >
            Dr. Arockia Selvakumar Arockia Doss
          </h2>

          <div
            style={{
              width: "65px",
              height: "2px",
              background: "#888888",
              margin: "2px 0",
            }}
          />

          <p
            style={{
              color: "#C3C3C3",
              fontSize: "17px",
              letterSpacing: "0.04em",
              margin: 0,
            }}
          >
            Faculty Coordinator
          </p>

          <p
            style={{
              color: "#92999F",
              fontSize: "14px",
              lineHeight: 1.8,
              maxWidth: "480px",
              margin: 0,
            }}
          >
            Guiding the Robotics Club at VIT Chennai and
            supporting its journey of learning, innovation
            and technical exploration.
          </p>

          <a
            href="https://directorycc.vit.ac.in/faculty/50444-dr-arockia-selvakumar"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              padding: "15px 22px",
              marginTop: "10px",
              border: "1px solid rgba(255,255,255,0.4)",
              borderRadius: "5px",
              color: "#FFFFFF",
              background: "transparent",
              textDecoration: "none",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              transition:
                "background 250ms ease, color 250ms ease",
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.background = "#FFFFFF";
              event.currentTarget.style.color = "#111111";
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.background = "transparent";
              event.currentTarget.style.color = "#FFFFFF";
            }}
          >
            KNOW MORE ABOUT OUR FACULTY COORDINATOR
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}


/* WHAT'S NEXT CONTENT */

function WhatsNextContent() {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "22px",
      }}
    >
      <p
        style={{
          textAlign: "center",
          color: "#92999F",
          fontSize: "11px",
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          margin: 0,
        }}
      >
        A LOOK BACK · FROM THEN TO NOW
      </p>

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "min(55vh, 460px)",
          minHeight: "320px",
        }}
      >
        <FlexCarousel
          items={whatsNextItems}
          preset="ribbon"
          intro="deal"
          cardHeight={0.62}
          gap={22}
          radius={16}
          fit="landscape"
          squeeze={0.12}
          focusOnClick={true}
          autoplay={false}
          captions={true}
          captureWheel={false}
          style={{
            width: "100%",
            height: "100%",
          }}
        />
      </div>

      <div
        style={{
          textAlign: "center",
          padding: "24px 0 12px",
        }}
      >
        <h3
          style={{
            color: "#FFFFFF",
            fontSize: "clamp(22px, 4vw, 32px)",
            fontWeight: 700,
            letterSpacing: "0.04em",
            margin: 0,
          }}
        >
          STAY TUNED FOR UPDATES
        </h3>

        <p
          style={{
            color: "#92999F",
            fontSize: "13px",
            marginTop: "10px",
          }}
        >
          There's always something exciting ahead.
        </p>
      </div>
    </div>
  );
}

/* OTHER POPUP CONTENT */

function AchievementsContent() {
  const galleryItems: GalleryItem[] = [
    {
      image: "/images/vision.jpeg",
      text: "Our Vision",
      alt: "Robotics Club vision",
      description:
        "The ideas and ambitions that guide RCVITC.",
    },
    {
      image: "/images/mission.jpeg",
      text: "Our Mission",
      alt: "Robotics Club mission",
      description:
        "Our commitment to hands-on learning and collaboration.",
    },
    {
      image: "/images/robo3.jpeg",
      text: "Ideas in Motion",
      alt: "Robotics Club photograph",
      description:
        "A glimpse of creativity and experimentation.",
    },
    {
      image: "/images/robo4.jpeg",
      text: "Building Together",
      alt: "Robotics Club photograph",
      description:
        "Teamwork and shared problem-solving.",
    },
    {
      image: "/images/robo5.jpeg",
      text: "Exploring Robotics",
      alt: "Robotics Club photograph",
      description:
        "Exploring robotics through practical learning.",
    },
    {
      image: "/images/robo6.jpeg",
      text: "Learning by Doing",
      alt: "Robotics Club photograph",
      description:
        "Practical experiences that help members grow.",
    },
    {
      image: "/images/robo7.jpeg",
      text: "Beyond the Classroom",
      alt: "Robotics Club photograph",
      description:
        "Exploring ideas beyond the classroom.",
    },
    {
      image: "/images/robotics-hero.png",
      text: "The RCVITC Journey",
      alt: "Robotics Club VIT Chennai",
      description:
        "A snapshot of curiosity and creativity.",
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        width: "100%",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "#92999F",
          fontSize: "11px",
          letterSpacing: "0.16em",
          textAlign: "center",
          textTransform: "uppercase",
        }}
      >
        DRAG OR SCROLL TO EXPLORE · CLICK A PHOTO TO OPEN
      </p>

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "min(58vh, 560px)",
          minHeight: "360px",
        }}
      >
        <CircularGallery
          items={galleryItems}
          bend={2.4}
          textColor="#E5E8EB"
          borderRadius={0.035}
          font="bold 22px Arial"
          scrollSpeed={1.3}
          scrollEase={0.07}
          itemSize={0.82}
          itemAspect={1.25}
          gap={0.24}
          wave={0.2}
          fadeEdges={0.12}
          shadow={0.28}
          grayscale={false}
          showTitles={true}
          snap={true}
          autoScroll={0}
          openOnClick={true}
          intro={true}
          dpr={1.5}
          style={{
            width: "100%",
            height: "100%",
          }}
        />
      </div>
    </div>
  );
}

function PlaceholderContent({
  panel,
}: {
  panel: Exclude<PanelId, "vision" | "mission">;
}) {
  if (panel === "achievements") {
    return <AchievementsContent />;
  }

  if (panel === "story") {
    return <StorySlider />;
  }

  if (panel === "next") {
    return <WhatsNextContent />;
  }

  return null;
}

/* MAIN COMPONENT */
function CircularSocialSection() {
  const socials = [
    {
      label: "INSTAGRAM",
      text: "FOLLOW US ON INSTAGRAM • ",
      href: "https://www.instagram.com/robotics_club_vitc/",
      center: "IG",
    },
    {
      label: "EMAIL",
      text: "GET IN TOUCH WITH US • ",
      href: "mailto:contact@rcvitc.in",
      center: "@",
    },
    {
      label: "LINKEDIN",
      text: "CONNECT WITH US ON LINKEDIN • ",
      href: "https://www.linkedin.com/company/robotics-club-vitc/posts/",
      center: "in",
    },
  ];

  return (
    <section className="w-full bg-[#0D0D0D] px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-center text-xs tracking-[0.35em] text-white/50">
          CONNECT WITH US
        </p>

        <h2 className="mb-14 text-center text-3xl font-bold tracking-tight md:text-5xl">
          REACH US AT
        </h2>

        <div className="grid grid-cols-1 items-center justify-items-center gap-12 md:grid-cols-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={social.label}
              className="group flex flex-col items-center gap-5"
            >
              <div className="relative flex items-center justify-center">
                <CircularText
                  text={social.text}
                  size={190}
                  fontSize={13}
                  fontWeight={700}
                  letterSpacing={1.5}
                  spinDuration={18}
                  onHover="speedUp"
                  color="#FFFFFF"
                  fill
                />

                <span className="pointer-events-none absolute text-3xl font-bold tracking-tight transition-transform duration-300 group-hover:scale-110">
                  {social.center}
                </span>
              </div>

              <span className="text-xs tracking-[0.25em] text-white/60 transition-colors group-hover:text-white">
                {social.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function UpdatesLoopSection() {
  return (
    <section className="w-full overflow-hidden bg-[#0D0D0D] py-12 text-white">
      <CurvedLoop
        marqueeText="STAY TUNED FOR UPDATES"
        speed={1.5}
        curveAmount={0}
        direction="left"
        interactive={false}
        pauseOnHover
        color="#FFFFFF"
        shape="line"
        fontSize={54}
        fontWeight={700}
        letterSpacing={2}
      />
    </section>
  );
}

export default function ExploreHub() {
  const [activePanel, setActivePanel] =
    useState<PanelId | null>(null);

  /* MODAL BEHAVIOUR */

  useEffect(() => {
    if (!activePanel) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePanel(null);
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [activePanel]);

  /* PILL HOVER TILT */

  function handlePointerMove(
    event: PointerEvent<HTMLButtonElement>
  ) {
    if (event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    event.currentTarget.style.setProperty(
      "--tilt-x",
      `${(0.5 - y) * 5}deg`
    );

    event.currentTarget.style.setProperty(
      "--tilt-y",
      `${(x - 0.5) * 6}deg`
    );
  }

  function resetTilt(
    event: PointerEvent<HTMLButtonElement>
  ) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  const panelLabels: Record<PanelId, string> = {
    vision: "OUR VISION",
    mission: "OUR MISSION",
    story: "OUR STORY",
    achievements: "OUR ACHIEVEMENTS",
    next: "WHAT'S NEXT?",
  };

  return (
    <section
      className={styles.exploreSection}
      id="explore"
    >
      {/* EXPLORE RCVITC HEADING */}

      <div className={styles.sectionHeading}>
        <span>GET TO KNOW US</span>

        <h2>EXPLORE RCVITC</h2>

        <p>
          A little more about what drives us, what we've
          built and where we're headed.
        </p>
      </div>

      {/* FLOATING LABELS */}

      <div className={styles.stage}>
        {pills.map((pill, index) => (
          <div
            key={pill.id}
            className={`${styles.pillPosition} ${styles[pill.position]}`}
            style={{
              animationDelay: `${index * -0.8}s`,
            }}
          >
            <button
              type="button"
              className={`
                ${styles.pill}
                ${
                  index % 2 === 0
                    ? styles.lightPill
                    : styles.darkPill
                }
              `}
              onClick={() => setActivePanel(pill.id)}
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
              aria-haspopup="dialog"
              aria-expanded={activePanel === pill.id}
            >
              <span
                className={styles.pillImage}
                aria-hidden="true"
              >
                <Image
                  src={pill.image}
                  alt=""
                  fill
                  sizes="300px"
                  className={styles.pillImagePhoto}
                />
              </span>

              <span
                className={styles.pillImageOverlay}
                aria-hidden="true"
              />

              <span className={styles.pillText}>
                {pill.label}
              </span>

              <span
                className={styles.pillMark}
                aria-hidden="true"
              >
                {pill.mark}
              </span>
            </button>
          </div>
        ))}
      </div>

      {/* DEPARTMENTS AND OUR TEAM */}

      <DepartmentsTeamSection />

      <FacultyCoordinatorSection />

      {/* <ReachUsSection /> */}

      <CircularSocialSection />

      <UpdatesLoopSection />
      

      {/* POPUP */}

      {activePanel && (
        <div
          className={styles.modalBackdrop}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setActivePanel(null);
            }
          }}
        >
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="explore-modal-title"
          >
            {/* FIXED HEADER */}

            <div className={styles.modalHeader}>
              <span>
                ROBOTICS CLUB · VIT CHENNAI
              </span>

              <button
                type="button"
                className={styles.closeButton}
                onClick={() => setActivePanel(null)}
                aria-label="Close popup"
              >
                ×
              </button>
            </div>

            {/* SCROLLABLE CONTENT */}

            <div className={styles.modalBody}>
              <h2 id="explore-modal-title">
                {panelLabels[activePanel]}
              </h2>

              {activePanel === "story" && (
                <p
                  style={{
                    textAlign: "center",
                    fontSize: "11px",
                    letterSpacing: "0.16em",
                    color: "#92999F",
                    marginTop: "10px",
                    marginBottom: "28px",
                    textTransform: "uppercase",
                  }}
                >
                  ↔ HOLD & DRAG TO EXPLORE
                </p>
              )}

              {activePanel === "vision" ||
              activePanel === "mission" ? (
                <VisionMissionPanel panel={activePanel} />
              ) : (
                <PlaceholderContent panel={activePanel} />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
