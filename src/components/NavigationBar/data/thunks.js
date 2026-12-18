import { logError } from '@edx/frontend-platform/logging';

import { getHttpErrorStatus } from '../../../discussions/utils';
import { getCourseHomeCourseMetadata } from './api';
import {
  fetchTabDenied,
  fetchTabFailure,
  fetchTabRequest,
  fetchTabSuccess,
} from './slice';

export default function fetchTab(courseId, { background = false } = {}) {
  return async (dispatch, getState) => {
    if (!background) {
      dispatch(fetchTabRequest({ courseId }));
    }
    try {
      const courseHomeCourseMetadata = await getCourseHomeCourseMetadata(courseId);
      if (background && getState().courseTabs.courseId !== courseId) {
        return;
      }
      if (!courseHomeCourseMetadata.courseAccess.hasAccess) {
        dispatch(fetchTabDenied({ courseId }));
      } else {
        dispatch(fetchTabSuccess({
          courseId,
          tabs: courseHomeCourseMetadata.tabs,
          org: courseHomeCourseMetadata.org,
          courseNumber: courseHomeCourseMetadata.number,
          courseTitle: courseHomeCourseMetadata.title,
          isEnrolled: courseHomeCourseMetadata.isEnrolled,
        }));
      }
    } catch (e) {
      if (background) {
        logError(e);
        return;
      }
      if (getHttpErrorStatus(e) === 403) {
        dispatch(fetchTabDenied({ courseId }));
      } else {
        dispatch(fetchTabFailure({ courseId }));
      }
      logError(e);
    }
  };
}

export function refreshReportCount() {
  return (dispatch, getState) => {
    const { courseId, tabs } = getState().courseTabs;
    if (courseId && tabs.some(tab => tab.pendingReports !== undefined)) {
      dispatch(fetchTab(courseId, { background: true }));
    }
  };
}
