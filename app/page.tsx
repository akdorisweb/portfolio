import { HomePage } from "@/components/home-page";

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "AK UGC",
            alternateName: "Doris Akimana",
            url: "https://akugc.example",
            areaServed: "Worldwide",
            email: "akdoris.ugc@gmail.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Kigali",
              addressCountry: "Rwanda"
            },
            serviceType: [
              "UGC Videos",
              "Product Demos",
              "Product Reviews",
              "Testimonials",
              "Voiceovers",
              "Unboxings",
              "Product Photography"
            ],
            sameAs: ["https://www.linkedin.com/in/doris-akimana/"]
          })
        }}
      />
      <HomePage />
    </>
  );
}
