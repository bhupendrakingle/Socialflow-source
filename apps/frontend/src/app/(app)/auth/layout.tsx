import { getT } from '@gitroom/react/translation/get.translation.service.backend';

export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { SourceCodeLink } from '@gitroom/frontend/components/auth/source.code.link';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));
export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getT();

  return (
    <MantineWrapper>
      <Toaster />
      <div className="bg-[#0E0E0E] flex flex-1 p-[12px] gap-[12px] min-h-screen w-screen text-white">
        {/*<style>{`html, body {overflow-x: hidden;}`}</style>*/}
        <ReturnUrlComponent />
        <AttributionComponent />
        <div className="flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] text-white p-[12px] bg-[#1A1919]">
          <div className="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-white">
            <LogoTextComponent />
            <div className="flex">{children}</div>
            <SourceCodeLink />
          </div>
        </div>
        <div className="flex-1 hidden lg:flex flex-col items-center justify-center rounded-[12px] bg-gradient-to-br from-[#47C1F2] to-[#106EEA] p-[40px]">
          <div className="text-center max-w-[680px]">
            <div className="text-[36px] font-[700] leading-[1.2]">
              {t('brand_auth_headline', 'Create, schedule and publish')}
              <br />
              {t('brand_auth_headline_2', 'to every channel from one place')}
            </div>
            <div className="text-[18px] mt-[16px] opacity-90">
              {t(
                'brand_auth_sub',
                'LinkedIn, Instagram, Facebook, X, YouTube, Google Business and more. One calendar for every client.'
              )}
            </div>
          </div>
        </div>
      </div>
    </MantineWrapper>
  );
}
