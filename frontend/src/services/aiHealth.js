/**
 * @file aiHealth.js
 * @overview Direct public health probe for sleeping Render Python instances.
 * @author M. Ghazel
 * @updated 2026-10-19
 * @workflow Fetch only the public GET health route; bound the wait; validate the
 * response; never trigger inference, transmit credentials, or persist secrets.
 */
const defaultHealthUrl = import.meta.env.PROD
  ? 'https://ai-devspecs-ai.onrender.com/api/v1/health'
  : 'http://localhost:8000/api/v1/health';
export const AI_HEALTH_URL = import.meta.env.VITE_AI_HEALTH_URL || defaultHealthUrl;
/**
 * Probe the public Python health endpoint directly, bypassing Express cold-start
 * proxy timeouts. Cross-origin access requires FastAPI CORS configuration.
 * @param {number} timeoutMs Maximum time to await the response, in milliseconds.
 * @returns {Promise<{data: object}>} Validated health response for readiness UI.
 * @throws {Error} On timeout, network/CORS rejection, HTTP failure, or invalid health.
 */
export async function fetchDirectAiHealth(timeoutMs = 20000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(AI_HEALTH_URL, {
      method: 'GET', mode: 'cors', credentials: 'omit',
      cache: 'no-store', signal: controller.signal,
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const body = await response.json();
    if (body?.success !== true || body?.data?.status !== 'ok') {
      throw new Error('Python health endpoint did not report ready');
    }
    return body;
  } catch (error) {
    if (error?.name === 'AbortError') throw new Error('Health request timed out');
    throw error;
  } finally { clearTimeout(timer); }
}
