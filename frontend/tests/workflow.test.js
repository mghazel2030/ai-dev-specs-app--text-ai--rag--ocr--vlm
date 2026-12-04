
/**
 * @file workflow.test.js
 * @overview Step-14 workflow and service-status tests.
 * @author M. Ghazel
 * @updated 2026-10-15
 */

import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

const read = (file) =>
  readFileSync(new URL(file, import.meta.url), 'utf8');

describe('Workflow and status contracts', () => {
  it('orders projects before files and exposes status', () => {
    const dashboard = read('../src/pages/DashboardPage.jsx');

    expect(dashboard.indexOf("id:'projects'"))
      .toBeLessThan(dashboard.indexOf("id:'files'"));

    expect(dashboard).toContain('WorkflowGuide');
    expect(dashboard).toContain('service-status');
  });

  it('provides Step-14 workflow guidance without the removed warning', () => {
    const workflow = read('../src/components/WorkflowGuide.jsx');

    expect(workflow).toContain('Register or sign in');
    expect(workflow).toContain('Create a project');
    expect(workflow).toContain('Upload source files or images');

    expect(workflow).not.toContain(
      'Verify all AI-generated claims.'
    );
  });

  it('separates readiness states', () => {
    const status = read('../src/components/ApiStatusCard.jsx');

    for (const item of [
      'Backend API',
      'MongoDB database',
      'Python AI service',
      'Real text AI provider',
    ]) {
      expect(status).toContain(item);
    }
  });
});
