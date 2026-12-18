import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  pendingReports: {
    id: 'robbo.courseTab.pendingReports',
    defaultMessage: 'Pending reports: {count}',
    description: 'Number of unresolved reports on posts and comments in this course',
  },
  courseMaterial: {
    id: 'navigation.course.tabs.label',
    defaultMessage: 'Course Material',
    description: 'The accessible label for course tabs navigation',
  },
});

export default messages;
