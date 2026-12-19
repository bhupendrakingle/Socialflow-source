export const dynamic = 'force-dynamic';
import { getBrandName } from '@gitroom/helpers/utils/brand';
import { LaunchesComponent } from '@gitroom/frontend/components/launches/launches.component';
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: `${getBrandName()} Calendar`,
  description: '',
};
export default async function Index() {
  return <LaunchesComponent />;
}
