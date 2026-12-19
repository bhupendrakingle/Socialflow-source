export const dynamic = 'force-dynamic';
import { getBrandName } from '@gitroom/helpers/utils/brand';
import { AdminErrorsComponent } from '@gitroom/frontend/components/admin/admin-errors.component';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `${getBrandName()} Admin Errors`,
  description: '',
};

export default async function Page() {
  return (
    <div className="bg-newBgColorInner flex-1 flex-col flex p-[20px] gap-[12px]">
      <AdminErrorsComponent />
    </div>
  );
}
