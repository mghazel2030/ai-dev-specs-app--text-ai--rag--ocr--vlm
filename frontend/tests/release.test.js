/**
 * @file release.test.js
 * @overview Source-contract regression tests for final release UX and metadata.
 * @tableOfContents test() — Validate navigation, footer, hero, and scroll control.
 * @updated 2026-10-08 11:41 PDT
 * @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
import {readFileSync} from 'node:fs';
import {describe,it,expect} from 'vitest';
const read = file => readFileSync(new URL(file,import.meta.url),'utf8');
describe('Final UI source contracts',()=>{
  it('provides functioning navigation anchors',()=>{const nav=read('../src/components/Sidebar.jsx');expect(nav).toContain('href={`#${id}`}');expect(nav).not.toContain('disabled={i!==0}');});
  it('includes a useful hero and each workspace',()=>{const dashboard=read('../src/pages/DashboardPage.jsx');expect(dashboard).toContain('WorkflowGuide');for(const section of ['rag','vision','multimodal','projects'])expect(dashboard).toContain(`id:'${section}'`);});
  it('includes release footer and go-to-top link',()=>{expect(read('../src/App.jsx')).toContain('<AppFooter/>');expect(read('../src/App.jsx')).toContain('<BackToTop/>');expect(read('../src/components/BackToTop.jsx')).toContain('href="#top"');});
});
