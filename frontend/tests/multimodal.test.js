/** Step-09 frontend source contract. */
import {readFileSync} from 'node:fs';
import {describe,it,expect} from 'vitest';
describe('Step-09 UI integration',()=>{
  it('includes authenticated multimodal workspace and API route',()=>{
    expect(readFileSync('src/pages/DashboardPage.jsx','utf8')).toContain('MultimodalWorkspace');
    expect(readFileSync('src/services/api.js','utf8')).toContain('/api/v1/multimodal/files/');
  });
});
