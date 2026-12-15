import { Helmet } from "react-helmet";
import { AppConfig } from "../config/appConfig";

const SEO = ({ title, description, keywords }) => {
  const metaTitle = title || AppConfig.siteMetadata.title;
  const metaDescription = description || AppConfig.siteMetadata.description;
  const metaKeywords = keywords || AppConfig.siteMetadata.keywords;

  return (
    <Helmet>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={AppConfig.siteMetadata.siteUrl} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
    </Helmet>
  );
};

export default SEO;
