/**
 * @file FeatureCard.jsx
 * @overview Existing frontend/src/components/FeatureCard.jsx module retained for the final capstone release.
 * @tableOfContents FeatureCard(...)
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * @file FeatureCard.jsx
 * @overview Reusable roadmap capability card.
 * @author M. Ghazel
 * @updated 2026-10-04
 */
/**
 * @param {{title:string,description:string,status:string}} props Card content.
 * @returns {JSX.Element} Feature summary card.
 */
export default function FeatureCard({title,description,status}){return <article className="feature-card"><div className="feature-card__top"><h3>{title}</h3><span>{status}</span></div><p>{description}</p></article>;}
