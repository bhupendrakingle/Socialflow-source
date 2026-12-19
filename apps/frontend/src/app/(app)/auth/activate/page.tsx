export const dynamic = 'force-dynamic';
import { getBrandName } from '@gitroom/helpers/utils/brand';
import { Metadata } from 'next';
import { Activate } from '@gitroom/frontend/components/auth/activate';
export const metadata: Metadata = {
  title: `${
    getBrandName()
  } - Activate your account`,
  description: '',
};
export default async function Auth() {
  return <Activate />;
}
