/**
 * @file BackToTop.jsx
 * @overview Floating, accessible return-to-top control.
 * @tableOfContents BackToTop() — Scroll to the application header.
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
/**
 * Return the viewport to the application heading when activated.
 *
 * @returns {JSX.Element} Floating scroll control.
 * @notes Processing flow: user activates button; browser scrolls smoothly to top.
 */
export default function BackToTop() {
  return <a className="back-to-top" href="#top" aria-label="Go to top of page" title="Go to top">↑ <span>Top</span></a>;
}
