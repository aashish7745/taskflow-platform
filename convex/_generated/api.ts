/**
 * Generated API types for Convex functions
 */
import type { DataModel } from "./dataModel";
import type { GenericQuery, GenericMutation } from "convex/server";

export type QueryNames = 
  | "auth.getCurrentUser"
  | "projects.listProjects"
  | "projects.getProject"
  | "tasks.listTasks"
  | "tasks.getTask"
  | "comments.getComments"
  | "notifications.getNotifications"
  | "notifications.getUnreadCount"
  | "files.getFileUrl";

export type MutationNames =
  | "auth.createUser"
  | "auth.updateUser"
  | "projects.createProject"
  | "projects.updateProject"
  | "projects.addMember"
  | "projects.removeMember"
  | "tasks.createTask"
  | "tasks.updateTask"
  | "tasks.deleteTask"
  | "comments.addComment"
  | "comments.updateComment"
  | "comments.deleteComment"
  | "notifications.markAsRead"
  | "notifications.markAllAsRead"
  | "notifications.deleteNotification"
  | "files.generateUploadUrl"
  | "files.deleteFile";

export const api = {
  auth: {
    getCurrentUser: "auth.getCurrentUser" as const,
    createUser: "auth.createUser" as const,
    updateUser: "auth.updateUser" as const,
  },
  projects: {
    listProjects: "projects.listProjects" as const,
    getProject: "projects.getProject" as const,
    createProject: "projects.createProject" as const,
    updateProject: "projects.updateProject" as const,
    addMember: "projects.addMember" as const,
    removeMember: "projects.removeMember" as const,
  },
  tasks: {
    listTasks: "tasks.listTasks" as const,
    getTask: "tasks.getTask" as const,
    createTask: "tasks.createTask" as const,
    updateTask: "tasks.updateTask" as const,
    deleteTask: "tasks.deleteTask" as const,
  },
  comments: {
    getComments: "comments.getComments" as const,
    addComment: "comments.addComment" as const,
    updateComment: "comments.updateComment" as const,
    deleteComment: "comments.deleteComment" as const,
  },
  notifications: {
    getNotifications: "notifications.getNotifications" as const,
    getUnreadCount: "notifications.getUnreadCount" as const,
    markAsRead: "notifications.markAsRead" as const,
    markAllAsRead: "notifications.markAllAsRead" as const,
    deleteNotification: "notifications.deleteNotification" as const,
  },
  files: {
    generateUploadUrl: "files.generateUploadUrl" as const,
    getFileUrl: "files.getFileUrl" as const,
    deleteFile: "files.deleteFile" as const,
  },
};

