/** Step-15 source contracts for Render cold-start recovery. */
import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
describe('Step-15 reliability and presentation',()=>{
 it('bounds readiness retries and cancels polling on unmount',()=>{const c=read('src/components/ApiStatusCard.jsx');expect(c).toContain('MAX_WAIT_MS=150000');expect(c).toContain('clearTimeout(retryTimer.current)');expect(c).toContain('Starting AI service');});
 it('keeps provider configuration separate from live inference',()=>{expect(read('src/components/ApiStatusCard.jsx')).toContain('inference must be tested');});
 it('does not automatically repeat inference',()=>{const c=read('src/components/AiWorkspace.jsx');expect(c).toContain('timer=setTimeout(check,10000)');expect(c).not.toContain('setTimeout(submit');});
 it('includes tool overview and version consistency',()=>{expect(read('src/pages/DashboardPage.jsx')).toContain('hero-tools');expect(read('src/components/AppHeader.jsx')).toContain('v1.1.0');expect(read('src/components/AppFooter.jsx')).toContain('v1.1.0');});
});
