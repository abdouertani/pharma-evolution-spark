import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "../components/PageHero";
import heroContact from "../assets/hero-contact.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Contact — PharmaEvolution" },
      {
        name: "description",
        content:
          "Get in touch with PharmaEvolution in Sousse, Tunisia — for partnership inquiries, distribution, training programs, and product information.",
      },
      { property: "og:title", content: "Contact — PharmaEvolution" },
      {
        property: "og:description",
        content:
          "Get in touch with PharmaEvolution in Sousse, Tunisia — for partnership inquiries, distribution, training programs, and product information.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const EMAIL = "info@pharmaevolution.net";

function ContactPage() {
  return (
    <div className="pb-16">
      <PageHero
        label="Contact"
        title={
          <>
            Get in Touch With
            <br />
            PharmaEvolution
          </>
        }
        description="Whether you're a laboratory seeking a regional partner, or a distributor exploring new markets, our team is ready to collaborate."
        image={heroContact}
        imageAlt="The PharmaEvolution medical team"
      />

      <section className="mx-auto max-w-xl px-4 pt-12 sm:px-6">
        <div className="rounded-3xl border border-border bg-card p-8">
          <h2 className="font-heading text-xl font-bold text-navy">Get in touch</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Reach out to our team for inquiries, support, or partnership
            opportunities.
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <h3 className="font-heading text-sm font-bold text-primary">Address</h3>
              <p className="mt-1 text-sm text-foreground">
                64 Avenue Azzouz Boukhris, 4054
                <br />
                Sahloul 3 — Sousse, Tunisia
              </p>
              <a
                href="https://maps.google.com/?q=64+Avenue+Azzouz+Boukhris+Sahloul+Sousse+Tunisia"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-heading text-xs font-semibold text-navy underline underline-offset-4"
              >
                Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold text-primary">Phone</h3>
              <p className="mt-1 text-sm text-foreground">
                +216 24 610 004 / +216 73 369 975
              </p>
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold text-primary">Email</h3>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-1 inline-block text-sm text-foreground underline underline-offset-4 hover:text-primary"
              >
                {EMAIL}
              </a>
            </div>
            <div className="rounded-2xl bg-teal-soft p-5">
              <h3 className="flex items-center gap-2 font-heading text-sm font-bold text-navy">
                <Clock className="h-4 w-4" /> Business Hours
              </h3>
              <p className="mt-2 text-sm text-foreground">
                Monday—Friday, 9:00—17:00 (GMT+1)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-border">
          <iframe
            title="PharmaEvolution office — Sousse, Tunisia"
            src="https://www.google.com/maps?q=Sahloul+Sousse+Tunisia&output=embed"
            className="h-80 w-full"
            loading="lazy"
          />
        </div>
        <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-primary" /> Visit our office — Sousse, Tunisia
        </p>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Phone className="h-3.5 w-3.5 text-primary" /> +216 24 610 004
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 hover:text-primary"
          >
            <Mail className="ml-1 h-3.5 w-3.5 text-primary" /> {EMAIL}
          </a>
        </p>
      </section>
    </div>
  );
}
