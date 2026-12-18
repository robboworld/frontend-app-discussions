/**
 * Copyright (C) 2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 * Part of the Robbo Open edX distribution. See NOTICE at repository root.
 */
import { defineMessages } from '@edx/frontend-platform/i18n';

// The API returns the same labels in menus and history. Preserve custom labels.
const reasons = defineMessages({
  grammar: {
    id: 'discussions.moderation.reason.grammar',
    defaultMessage: 'Has grammar / spelling issues',
    description: 'Moderation reason in a discussion',
  },
  clarity: {
    id: 'discussions.moderation.reason.clarity',
    defaultMessage: 'Content needs clarity',
    description: 'Moderation reason in a discussion',
  },
  integrity: {
    id: 'discussions.moderation.reason.integrity',
    defaultMessage: 'Has academic integrity concern',
    description: 'Moderation reason in a discussion',
  },
  language: {
    id: 'discussions.moderation.reason.language',
    defaultMessage: 'Has inappropriate language',
    description: 'Moderation reason in a discussion',
  },
  format: {
    id: 'discussions.moderation.reason.format',
    defaultMessage: 'Formatting changes needed',
    description: 'Moderation reason in a discussion',
  },
  type: {
    id: 'discussions.moderation.reason.type',
    defaultMessage: 'Post type needs change',
    description: 'Moderation reason in a discussion',
  },
  personal: {
    id: 'discussions.moderation.reason.personal',
    defaultMessage: 'Contains personally identifiable information',
    description: 'Moderation reason in a discussion',
  },
  guidelines: {
    id: 'discussions.moderation.reason.guidelines',
    defaultMessage: 'Violates community guidelines',
    description: 'Moderation reason in a discussion',
  },
  honour: {
    id: 'discussions.moderation.reason.honour',
    defaultMessage: 'Post violates honour code or academic integrity',
    description: 'Moderation reason in a discussion',
  },
  readOnly: {
    id: 'discussions.moderation.reason.readOnly',
    defaultMessage: 'Post should be read-only',
    description: 'Moderation reason in a discussion',
  },
  duplicate: {
    id: 'discussions.moderation.reason.duplicate',
    defaultMessage: 'Post is a duplicate',
    description: 'Moderation reason in a discussion',
  },
  offTopic: {
    id: 'discussions.moderation.reason.offTopic',
    defaultMessage: 'Post is off-topic',
    description: 'Moderation reason in a discussion',
  },
});

const byLabel = new Map(Object.values(reasons).map(message => [message.defaultMessage, message]));

export default function formatReason(intl, label) {
  const message = byLabel.get(label);
  return message ? intl.formatMessage(message) : label;
}
