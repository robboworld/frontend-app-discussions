/**
 * Copyright (C) 2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo Open edX MFE overrides. See NOTICE at repository root.
 */
import React from 'react';

import { render, screen, waitFor } from '@testing-library/react';

import HTMLLoader from './HTMLLoader';

const originalMathJax = window.MathJax;

afterEach(() => {
  window.MathJax = originalMathJax;
});

test.each([undefined, { tex: {} }])('renders sanitized content without MathJax (%p)', async math => {
  window.MathJax = math;
  const { rerender } = render(
    <HTMLLoader testId="post" htmlNode={'<b onclick="bad()">Текст</b><script>bad()</script>'} />,
  );
  expect(screen.getByTestId('post').innerHTML).toBe('<b>Текст</b>');
  rerender(<HTMLLoader testId="post" htmlNode="" />);
  await waitFor(() => expect(screen.getByTestId('post')).toBeEmptyDOMElement());
});

test('renders text before MathJax is ready and typesets just this post', async () => {
  const typesetPromise = jest.fn();
  const typesetClear = jest.fn();
  window.MathJax = { startup: { promise: Promise.resolve() }, typesetPromise, typesetClear };
  const { unmount } = render(<HTMLLoader testId="post" htmlNode="Ответ $x$" />);
  const element = screen.getByTestId('post');
  expect(element).toHaveTextContent('Ответ $x$');
  await waitFor(() => expect(typesetPromise).toHaveBeenCalledWith([element]));
  unmount();
  expect(typesetClear).toHaveBeenCalledWith([element]);
});

test('does not typeset a removed post after startup', async () => {
  const typesetPromise = jest.fn();
  window.MathJax = { startup: { promise: Promise.resolve() }, typesetPromise };
  const { unmount } = render(<HTMLLoader htmlNode="Ответ" />);
  unmount();
  await window.MathJax.startup.promise;
  expect(typesetPromise).not.toHaveBeenCalled();
});
