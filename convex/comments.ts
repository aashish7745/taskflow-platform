import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getComments = query({
  args: { taskId: v.id("tasks") },
  handler: async (ctx, args) => {
    const comments = await ctx.db
      .query("comments")
      .withIndex("by_task", (q) => q.eq("taskId", args.taskId))
      .order("desc")
      .collect();

    const enrichedComments = await Promise.all(
      comments.map(async (comment) => {
        const author = await ctx.db.get(comment.authorId);
        return {
          ...comment,
          author,
        };
      })
    );

    return enrichedComments;
  },
});

export const addComment = mutation({
  args: {
    taskId: v.id("tasks"),
    authorId: v.id("users"),
    content: v.string(),
    attachments: v.optional(
      v.array(
        v.object({
          fileId: v.id("_storage"),
          fileName: v.string(),
          fileSize: v.number(),
          mimeType: v.string(),
        })
      )
    ),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.taskId);
    if (!task) {
      throw new Error("Task not found");
    }

    const now = Date.now();
    const commentId = await ctx.db.insert("comments", {
      taskId: args.taskId,
      authorId: args.authorId,
      content: args.content,
      createdAt: now,
      updatedAt: now,
      edited: false,
      attachments: args.attachments ?? [],
    });

    // Create notification for task assignee (if different from comment author)
    if (task.assigneeId && task.assigneeId !== args.authorId) {
      await ctx.db.insert("notifications", {
        userId: task.assigneeId,
        type: "comment_added",
        title: "New Comment",
        message: `New comment on task "${task.title}"`,
        relatedTaskId: args.taskId,
        relatedProjectId: task.projectId,
        read: false,
        createdAt: now,
      });
    }

    // Log activity
    await ctx.db.insert("activityLogs", {
      userId: args.authorId,
      projectId: task.projectId,
      taskId: args.taskId,
      action: "comment_added",
      details: "Added a comment",
      createdAt: now,
    });

    return commentId;
  },
});

export const updateComment = mutation({
  args: {
    commentId: v.id("comments"),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    const comment = await ctx.db.get(args.commentId);
    if (!comment) {
      throw new Error("Comment not found");
    }

    await ctx.db.patch(args.commentId, {
      content: args.content,
      updatedAt: Date.now(),
      edited: true,
    });
  },
});

export const deleteComment = mutation({
  args: { commentId: v.id("comments") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.commentId);
  },
});

