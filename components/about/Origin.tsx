import Image from "next/image";
import portrait from "@/public/kareithi.jpg";

/** The three places that shaped how Brian works, each with the habit it left behind. */
const lessons = [
  { place: "ICT Authority of Kenya", when: "2022 to 2024", lesson: "Security work taught me to think about what could go wrong.", tone: "berry" },
  { place: "Fiverr & Upwork", when: "2022 to 2024", lesson: "Fifty-plus client projects taught me to listen before I build.", tone: "violet" },
  { place: "Steadfast Academy", when: "2025 to now", lesson: "The systems I look after there keep me learning every day.", tone: "taupe" },
] as const;

/** About's opening: a portrait, the line it all started from, and the three lessons since. */
export function Origin() {
  return (
    <section className="ao" aria-labelledby="origin-title">
      <figure className="ao-portrait">
        <div className="ao-photo">
          <Image
            src={portrait}
            placeholder="blur"
            alt="Brian Kareithi, full-stack developer in Nairobi, Kenya"
            fill
            sizes="(min-width: 900px) 22rem, 80vw"
            className="object-cover object-center"
          />
        </div>
        <figcaption className="ao-caption">
          <span>Brian Kareithi</span>
          <span>Nairobi, Kenya</span>
        </figcaption>
      </figure>

      <div className="ao-text">
        <p className="ao-eyebrow">Where it started</p>
        <h2 id="origin-title" className="ao-statement">
          I started with networks, servers and <em>the people who needed them to work.</em>
        </h2>

        <ol className="ao-lessons">
          {lessons.map((item, i) => (
            <li key={item.place} data-tone={item.tone}>
              <span className="ao-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="ao-place">
                {item.place}
                <span>{item.when}</span>
              </p>
              <p className="ao-lesson">{item.lesson}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
