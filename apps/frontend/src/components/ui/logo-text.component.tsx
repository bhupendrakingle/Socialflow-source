'use client';

import React from 'react';
import { useVariables } from '@gitroom/react/helpers/variable.context';
import {
  DEFAULT_BRAND_ICON,
  DEFAULT_BRAND_NAME,
} from '@gitroom/helpers/utils/brand';

/**
 * Brand logo with its name, used on the login pages.
 * A configured logo (BRAND_LOGO_URL) is shown on its own; otherwise the
 * SocialFlow icon is shown next to the brand name and tagline.
 */
export const LogoTextComponent = () => {
  const { brandLogoUrl, brandName, brandTagline } = useVariables();
  const name = brandName || DEFAULT_BRAND_NAME;
  if (brandLogoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={brandLogoUrl}
        alt={name}
        className="h-[40px] w-auto max-w-[220px] object-contain object-left"
      />
    );
  }
  return (
    <div className="flex items-center gap-[10px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={DEFAULT_BRAND_ICON} alt="" width={40} height={40} />
      <div className="flex flex-col leading-none">
        <span className="text-[24px] font-[700]">{name}</span>
        {!!brandTagline && (
          <span className="text-[12px] opacity-70 mt-[4px]">
            {brandTagline}
          </span>
        )}
      </div>
    </div>
  );
};
