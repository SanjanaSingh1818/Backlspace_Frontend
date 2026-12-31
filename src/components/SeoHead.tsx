import { Helmet } from "react-helmet-async";
import { pageSeo, type SeoPage } from "../lib/pageSeo.mjs";

export default function SeoHead({ path, page }: { path: string; page: SeoPage }) {
  const seo = pageSeo(path, page);

  return (
    <Helmet defer={false}>
      <title>{seo.title}</title>
      <link rel="canonical" href={seo.url} />
      {Object.entries(seo.names).map(([name, content]) => <meta key={name} name={name} content={content} />)}
      {Object.entries(seo.properties).map(([property, content]) => <meta key={property} property={property} content={content} />)}
      <script type="application/ld+json">{seo.schema}</script>
    </Helmet>
  );
}
