
"use client";

import { useCallback, useState } from "react";
import MorphSlider, {
  type MorphItem,
} from "@/components/MorphSlider";

import styles from "./StorySlider.module.css";

/* Three story slides */

const storySlides: MorphItem[] = [
  {
    image: "/images/robo3.jpeg",
    caption: "A question. A spark. A shared curiosity.",
  },
  {
    image: "/images/robo4.jpeg",
    caption: "Ideas take shape when we start building.",
  },
  {
    image: "/images/robo5.jpeg",
    caption: "Every build opens a new possibility.",
  },
];

/* Detailed content for each slide */

const storyChapters = [
  {
    chapter: "CHAPTER 01",
    title: "Where curiosity begins.",
    intro:
      "Every meaningful journey starts with a question: what if we could build something that did not exist before?",

    description:
      "Robotics brings together creativity, engineering and problem-solving. It gives curious minds an opportunity to move beyond simply understanding technology and start experimenting with it.",

    detail:
      "At its heart, a robotics community is about sharing that curiosity. It is about asking questions, exchanging ideas and finding people who are just as excited about turning imagination into something tangible.",
  },

  {
    chapter: "CHAPTER 02",
    title: "From ideas to reality.",
    intro:
      "An idea becomes interesting when you finally get your hands dirty and bring it to life.",

    description:
      "Through mechanics, electronics and programming, members explore the different elements that make a robot work. Workshops and collaborative projects turn concepts into practical learning experiences.",

    detail:
      "Not every experiment works on the first attempt. Testing, debugging, redesigning and trying again are all part of the process. Each challenge becomes an opportunity to learn something new and build something better.",
  },

  {
    chapter: "CHAPTER 03",
    title: "Building beyond boundaries.",
    intro:
      "The best part of building something is discovering how far you can take it.",

    description:
      "Projects, competitions and collaborations give members opportunities to put their skills to the test, exchange ideas and learn from different perspectives.",

    detail:
      "With guidance from mentors, support from fellow members and the freedom to experiment, students can develop practical portfolios and take on meaningful challenges. Every project becomes a stepping stone towards the next possibility.",
  },
];

export default function StorySlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSlideChange = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const activeChapter = storyChapters[activeIndex];

  return (
    <div className={styles.storyContent}>

      {/* MORPH SLIDER */}

      <div className={styles.sliderFrame}>
        <MorphSlider
          items={storySlides}
          startIndex={0}
          transition="melt"
          duration={1.2}
          ease="power2.inOut"
          intensity={0.5}
          scale={2.4}
          aberration={0.2}
          drift={0.12}
          autoplay={false}
          loop={true}
          radius={14}
          overlayColor="#0D0D0D"
          showCaptions={true}
          showControls={true}
          showIndicators={true}
          onIndexChange={handleSlideChange}
          className={styles.morphSlider}
        />
      </div>

      {/* STORY CONTENT BELOW THE SLIDER */}

      <article
        key={activeIndex}
        className={styles.storyDetails}
        aria-live="polite"
      >

        <div className={styles.storyMeta}>
          <span>{activeChapter.chapter}</span>

          <span className={styles.metaLine} />

          <span>THE RCVITC JOURNEY</span>
        </div>

        <h3>{activeChapter.title}</h3>

        <p className={styles.storyIntro}>
          {activeChapter.intro}
        </p>

        <p>{activeChapter.description}</p>

        <p>{activeChapter.detail}</p>

        <div className={styles.storyBottom}>
          <span>
            {String(activeIndex + 1).padStart(2, "0")} / 03
          </span>

          <span>CONTINUE EXPLORING</span>
        </div>

      </article>

    </div>
  );
}
