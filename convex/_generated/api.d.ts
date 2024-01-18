/**
 * Types used across the application
 */
export type DataModel = {
  users: import("./dataModel").UsersRecord;
  projects: import("./dataModel").ProjectsRecord;
  tasks: import("./dataModel").TasksRecord;
  comments: import("./dataModel").CommentsRecord;
  notifications: import("./dataModel").NotificationsRecord;
  activityLogs: import("./dataModel").ActivityLogsRecord;
};

