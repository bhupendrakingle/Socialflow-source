'use client';

import { useVariables } from '@gitroom/react/helpers/variable.context';
import { DEFAULT_SOURCE_CODE_URL } from '@gitroom/helpers/utils/brand';

/**
 * AGPL-3.0: users of the hosted app must be able to get its source code.
 * The link points to the public source repository (SOURCE_CODE_URL).
 */
export const SourceCodeLink = () => {
  const { sourceCodeUrl } = useVariables();
  return (
    <div className="text-[12px] text-white/50 text-center">
      Open-source software (AGPL-3.0), based on Postiz.{' '}
      <a
        href={sourceCodeUrl || DEFAULT_SOURCE_CODE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-white"
      >
        Source code
      </a>
    </div>
  );
};
