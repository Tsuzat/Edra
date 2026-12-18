import { injectAnalytics } from '@vercel/analytics/sveltekit-next';
import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit-next';

injectAnalytics();
injectSpeedInsights();
