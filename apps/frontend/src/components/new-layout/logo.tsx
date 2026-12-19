'use client';

import { useVariables } from '@gitroom/react/helpers/variable.context';
import { DEFAULT_BRAND_ICON } from '@gitroom/helpers/utils/brand';

/** Square brand mark in the sidebar: the client's logo, or the SocialFlow icon. */
export const Logo = () => {
  const { brandLogoUrl, brandName } = useVariables();
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={brandLogoUrl || DEFAULT_BRAND_ICON}
      alt={brandName || 'Logo'}
      width={60}
      height={60}
      className="mt-[8px] w-[60px] h-[60px] min-w-[60px] min-h-[60px] object-contain"
    />
  );
};
