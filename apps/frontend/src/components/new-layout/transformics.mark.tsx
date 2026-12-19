'use client';

import { useVariables } from '@gitroom/react/helpers/variable.context';
import {
  DEFAULT_BRAND_TAGLINE,
  TRANSFORMICS_MARK,
} from '@gitroom/helpers/utils/brand';

/**
 * Transformics mark at the bottom of the sidebar, linking to the company
 * site. Hidden on client-branded installs (they set their own tagline/name).
 */
export const TransformicsMark = () => {
  const { brandTagline } = useVariables();
  if (brandTagline !== DEFAULT_BRAND_TAGLINE) {
    return null;
  }
  return (
    <a
      href="https://transformics.co.in/"
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col items-center gap-[4px] opacity-80 hover:opacity-100 transition-opacity"
      data-tooltip-id="tooltip"
      data-tooltip-content="SocialFlow by Transformics Marketing"
      onClick={(e) => e.stopPropagation()}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={TRANSFORMICS_MARK}
        alt="Transformics"
        width={28}
        height={28}
        className="w-[28px] h-[28px] object-contain"
      />
      <span className="text-[9px] tracking-[0.5px] uppercase text-textItemBlur">
        Transformics
      </span>
    </a>
  );
};
