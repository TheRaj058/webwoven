import { Helmet } from "react-helmet-async";

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  structuredData?: object;
  noIndex?: boolean;
}

const SEOHead = ({ 
  title = "Affordable Web Design Bilston & Wolverhampton | Web Woven",
  description = "Affordable responsive websites for small businesses in Bilston, Wolverhampton and across the UK.",
  canonical,
  ogImage = "https://webwoven.co.uk/lovable-uploads/00174f1f-5990-4134-bafd-4c0348710aba.png",
  structuredData,
  noIndex = false
}: SEOHeadProps) => {
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `https://webwoven.co.uk${ogImage}`;
  
  return (
    <Helmet defer={false}>
      <title>{title}</title>
      <meta name="description" content={description} />

      <meta name="robots" content={noIndex || (typeof window !== "undefined" && !["webwoven.co.uk", "www.webwoven.co.uk"].includes(window.location.hostname)) ? "noindex, nofollow" : "index, follow, max-image-preview:large"} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullOgImage} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Web Woven" />
      <meta property="og:locale" content="en_GB" />
      {canonical && <meta property="og:url" content={canonical} />}
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullOgImage} />
      
      {canonical && <link rel="canonical" href={canonical} />}
      
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEOHead;