"use client";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import { StarIcon } from "./Icons";
import SectionHeader from "./SectionHeader";
import { googleRating, googleReviewCount } from "@/data/business";

// Real Google reviews, supplied by the client (Dec 2026). Only use genuine reviews here.
const reviews = [
  {
    name: "Laurie W.",
    text: "Trust worthy and reliant! Always willing to go the extra mile.",
  },
  {
    name: "Theme G.",
    text: "Always a pleasure talking to Derek and Mila. Your vehicle is in safe hands fixed the right way.",
  },
  {
    name: "Lincoln K.",
    text: "Great responsiveness and communication, very helpful every step of the way from getting my car over to them through the repair and a heads up about potential future issues.",
  },
  {
    name: "Susan D.",
    text: "Finally I have found my BMW home!!! To say that I am a BMW devotee is an understatement. I owned my 1st BMW at the age of 15. The very epitome of the ultimate driving machine(s). An absolute blessing to find the 'Guru'. Ultimate excellence.",
  },
];

export default function ReviewsCarousel() {
  return (
    <section
      style={{
        background: "var(--color-surface)",
        padding: "var(--section-pad) 0",
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <div className="container">
        <SectionHeader
          label="Customer Reviews"
          headline="What BMW Owners Are Saying"
          subheadline={`${googleRating} stars across ${googleReviewCount} Google reviews from BMW owners across Southern NH.`}
          centered
        />

        <Splide
          options={{
            type: "loop",
            autoplay: true,
            pauseOnHover: true,
            perPage: 3,
            gap: "32px",
            speed: 600,
            pagination: true,
            arrows: true,
            breakpoints: {
              1024: { perPage: 2 },
              768: { perPage: 1 },
            },
          }}
          aria-label="Customer reviews"
        >
          {reviews.map((review) => (
            <SplideSlide key={review.name}>
              <div
                style={{
                  background: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "4px",
                  padding: "32px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {/* Stars */}
                <div style={{ display: "flex", gap: "4px" }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon
                      key={i}
                      size={16}
                      style={{ color: "#F5A623", fill: "#F5A623" }}
                      aria-hidden="true"
                    />
                  ))}
                  <span className="sr-only">5 out of 5 stars</span>
                </div>

                {/* Review text */}
                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--color-muted)",
                    lineHeight: 1.8,
                    flex: 1,
                  }}
                >
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Reviewer name */}
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#fff",
                    letterSpacing: "0.02em",
                  }}
                >
                  — {review.name}
                </p>
              </div>
            </SplideSlide>
          ))}
        </Splide>

        {/* Leave a review CTA */}
        <div
          style={{
            textAlign: "center",
            marginTop: "48px",
          }}
        >
          <a
            href="https://reviewthis.biz/precisionbmw"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Leave a Review
          </a>
        </div>
      </div>
    </section>
  );
}
