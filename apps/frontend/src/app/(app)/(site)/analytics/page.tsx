export const dynamic = 'force-dynamic';
import { getBrandName } from '@gitroom/helpers/utils/brand';
import { Metadata } from 'next';
import { PlatformAnalytics } from '@gitroom/frontend/components/platform-analytics/platform.analytics';
export const metadata: Metadata = {
  title: `${getBrandName()} Analytics`,
  description: '',
};
export default async function Index() {
  return <PlatformAnalytics />;
}
