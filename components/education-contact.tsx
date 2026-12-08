import { ContactForm } from "@/components/contact-form";
import { FloatingShape } from "@/components/floating-shape";
import { SocialLinks } from "@/components/social-links";

export function EducationContact() {
  const formEnabled = Boolean(
    process.env.FORMSPREE_ENDPOINT?.startsWith("https://formspree.io/f/"),
  );

  return (
    <section
      id="contact"
      className="education"
      aria-labelledby="education-title"
    >
      <FloatingShape
        type="clover"
        color="mint"
        className="education__shape"
      />

      <div className="container">
        <h2 id="education-title" className="section-heading education__heading">
          Let&apos;s build something great together.
        </h2>

        <div className="education__grid">
          <article className="education__card">
            <h3>Education</h3>
            <p>Intermediate in Computer Science, Grade A.</p>
            <p>Plans to continue studying Computer Science further.</p>
          </article>

          <div className="education__card">
            {formEnabled ? (
              <ContactForm />
            ) : (
              <div className="education__social-fallback">
                <h3>Connect With Me</h3>
                <SocialLinks />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
