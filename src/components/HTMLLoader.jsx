import React, { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

import DOMPurify from 'dompurify';

import { logError } from '@edx/frontend-platform/logging';

import { useDebounce } from '../discussions/data/hooks';

const defaultSanitizeOptions = {
  USE_PROFILES: { html: true },
  ADD_ATTR: ['columnalign', 'target'],
};

const HTMLLoader = ({
  htmlNode, componentId, cssClassName, testId, delay,
}) => {
  const previewRef = useRef(null);
  const debouncedPostContent = useDebounce(htmlNode, delay);

  useEffect(() => {
    const element = previewRef.current;
    if (!element) {
      return undefined;
    }
    // Render sanitized text immediately, even when the optional MathJax CDN is offline.
    element.innerHTML = DOMPurify.sanitize(debouncedPostContent || '', defaultSanitizeOptions);
    const math = window.MathJax;
    if (!debouncedPostContent || !math?.startup?.promise) {
      return undefined;
    }
    let cancelled = false;
    math.startup.promise
      .then(() => (cancelled ? undefined : math.typesetPromise([element])))
      .catch(logError);
    return () => {
      cancelled = true;
      math.typesetClear?.([element]);
    };
  }, [debouncedPostContent]);

  return (
    <div ref={previewRef} className={cssClassName} id={componentId} data-testid={testId} />
  );
};

HTMLLoader.propTypes = {
  htmlNode: PropTypes.node,
  componentId: PropTypes.string,
  cssClassName: PropTypes.string,
  testId: PropTypes.string,
  delay: PropTypes.number,
};

HTMLLoader.defaultProps = {
  htmlNode: '',
  componentId: null,
  cssClassName: '',
  testId: '',
  delay: 0,
};

export default React.memo(HTMLLoader);
