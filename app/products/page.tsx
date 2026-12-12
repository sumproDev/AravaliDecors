import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedCollections } from "@/lib/cms/public";
import { PageHero } from "@/components/shared/PageHero";
import { PageCTA } from "@/components/shared/PageCTA";

export const metadata: Metadata = {
  title: "Tiles, Pipes, Sanitaryware, Tanks & Interior Products",
  description: "Explore floor and wall tiles, pipes and fittings, sanitaryware and faucets, plywood and doors, tanks, adhesives, composite granite and interior designing.",
  keywords: [
    "Aravali Marbles Purnia",
    "अरावली मार्बल्स पूर्णिया",
    "Tiles Showroom",
    "Purnia Tiles Showroom",
    "Premium Tiles",
    "Premium Tiles Purnia",
    "Marble & Granite",
    "Floor Tiles",
    "Wall Tiles",
    "Bathroom Tiles",
    "Bathroom Tiles Purnia",
    "Kitchen Tiles",
    "Kitchen Tiles Purnia",
    "Sanitary Ware",
    "Sanitary Ware Purnia",
    "Luxury Tiles",
    "Luxury Tiles Purnia",
    "Tiles Collection",
    "Best Tiles Collection",
    "floor and wall tiles",
    "pipes and fittings",
    "sanitaryware and faucets",
    "water tanks",
    "tile adhesives",
    "composite granite",
    "interior designing",
    "प्रीमियम टाइल्स",
    "प्रीमियम टाइल्स पूर्णिया",
    "मार्बल और ग्रेनाइट",
    "मार्बल और ग्रेनाइट पूर्णिया",
    "फर्श की टाइल्स",
    "फर्श की टाइल्स पूर्णिया",
    "दीवार की टाइल्स",
    "दीवार की टाइल्स पूर्णिया",
    "बाथरूम टाइल्स",
    "बाथरूम टाइल्स पूर्णिया",
    "किचन टाइल्स",
    "किचन टाइल्स पूर्णिया",
    "सैनिटरी वेयर",
    "सैनिटरी वेयर पूर्णिया",
    "लग्जरी टाइल्स",
    "लग्जरी टाइल्स पूर्णिया",
    "आधुनिक टाइल्स कलेक्शन",
    "आधुनिक टाइल्स कलेक्शन पूर्णिया",
    "बेहतरीन मार्बल कलेक्शन",
    "बेहतरीन मार्बल कलेक्शन पूर्णिया",
    "Marble aur Granite",
    "Marble aur Granite Purnia",
    "Farsh ki Tiles",
    "Farsh ki Tiles Purnia",
    "Deewar ki Tiles",
    "Deewar ki Tiles Purnia",
    "Aadhunik Tiles Collection",
    "Aadhunik Tiles Collection Purnia",
    "Behtareen Marble Collection",
    "Behtareen Marble Collection Purnia",
  ],
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Complete Product Collections",
    description: "Open each category to explore its related products and trusted brand ranges.",
    url: "/products",
    images: [{ url: "/images/products/marble-tile-collection-v2.png", alt: "Aravali Marbles product collections" }],
  },
};

export default async function ProductsPage() {
  const collections = (await getPublishedCollections()).filter((collection) => collection.slug !== "interior-designing");

  return (
    <main className="inner-page">
      <PageHero
        eyebrow="Products"
        title="Choose a Collection to Explore Its Products"
        intro="Browse our main categories. Every card opens a dedicated page with the related products inside."
        image="/images/products/marble-tile-collection-v2.png"
        imageAlt="Floor and wall tile samples from the Aravali Marbles collection"
      />

      <section className="section">
        <div className="shell">
          <div className="page-section-heading">
            <p className="eyebrow">Main categories</p>
            <h2>What We Offer</h2>
            <p>Open a collection to see its available product types and ranges.</p>
          </div>
          <div className="product-grid collection-grid">
            {collections.map((collection) => (
              <Link className="product-card" href={`/products/${collection.slug}`} key={collection.id}>
                <div className="product-image">
                  <Image src={collection.image} alt={collection.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 25vw" />
                  <span>View products <ArrowRight /></span>
                </div>
                <div className="product-meta"><small>Collection</small><h3>{collection.title}</h3><p>{collection.intro}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCTA title="Need Help Finding a Product?" text="Open the relevant collection or contact our team with the product name, application and quantity required." />
    </main>
  );
}
