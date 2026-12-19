export const dynamic = 'force-dynamic';
import { getBrandName } from '@gitroom/helpers/utils/brand';
import { Metadata } from 'next';
import { AfterActivate } from '@gitroom/frontend/components/auth/after.activate';
export const metadata: Metadata = {
  title: `${
    getBrandName()
  } - Activate your account`,
  description: '',
};
export default async function Auth() {
  return <AfterActivate />;
}
