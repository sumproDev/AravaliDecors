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
    "Tiles Showroom",
    "Premium Tiles",
    "Marble & Granite",
    "Floor Tiles",
    "Wall Tiles",
    "Bathroom Tiles",
    "Kitchen Tiles",
    "Sanitary Ware",
    "Luxury Tiles",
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
    "मार्बल और ग्रेनाइट",
    "फर्श की टाइल्स",
    "दीवार की टाइल्स",
    "बाथरूम टाइल्स",
    "किचन टाइल्स",
    "सैनिटरी वेयर",
    "लग्जरी टाइल्स",
    "आधुनिक टाइल्स कलेक्शन",
    "बेहतरीन मार्बल कलेक्शन",
    "Marble aur Granite",
    "Farsh ki Tiles",
    "Deewar ki Tiles",
    "Aadhunik Tiles Collection",
    "Behtareen Marble Collection",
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
