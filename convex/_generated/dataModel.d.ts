/**
 * Generated data model types
 */
export type Id<TableName extends string> = string & { __tableName: TableName };

export type DataModel = {
  users: UsersRecord;
  projects: ProjectsRecord;
  tasks: TasksRecord;
  comments: CommentsRecord;
  notifications: NotificationsRecord;
  activityLogs: ActivityLogsRecord;
};

export type UsersRecord = {
  _id: Id<"users">;
  email: string;
  name: string;
  avatarUrl?: string;
  role: "admin" | "member" | "viewer";
  createdAt: number;
  lastActiveAt: number;
};

export type ProjectsRecord = {
  _id: Id<"projects">;
  name: string;
  description?: string;
  ownerId: Id<"users">;
  status: "active" | "archived" | "completed";
  createdAt: number;
  updatedAt: number;
  members: Id<"users">[];
  settings: {
    isPublic: boolean;
    allowComments: boolean;
  };
};

export type TasksRecord = {
  _id: Id<"tasks">;
  projectId: Id<"projects">;
  title: string;
  description?: string;
  assigneeId?: Id<"users">;
  creatorId: Id<"users">;
  status: "todo" | "in_progress" | "review" | "done";
  priority: "low" | "medium" | "high" | "urgent";
  dueDate?: number;
  tags: string[];
  createdAt: number;
  updatedAt: number;
  completedAt?: number;
};

export type CommentsRecord = {
  _id: Id<"comments">;
  taskId: Id<"tasks">;
  authorId: Id<"users">;
  content: string;
  createdAt: number;
  updatedAt: number;
  edited: boolean;
  attachments: Array<{
    fileId: Id<"_storage">;
    fileName: string;
    fileSize: number;
    mimeType: string;
  }>;
};

export type NotificationsRecord = {
  _id: Id<"notifications">;
  userId: Id<"users">;
  type: "task_assigned" | "task_completed" | "comment_added" | "project_invite" | "mention";
  title: string;
  message: string;
  relatedTaskId?: Id<"tasks">;
  relatedProjectId?: Id<"projects">;
  read: boolean;
  createdAt: number;
};

export type ActivityLogsRecord = {
  _id: Id<"activityLogs">;
  userId: Id<"users">;
  projectId?: Id<"projects">;
  taskId?: Id<"tasks">;
  action: string;
  details?: string;
  createdAt: number;
};

