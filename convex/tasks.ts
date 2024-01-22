import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const listTasks = query({
  args: {
    projectId: v.optional(v.id("projects")),
    assigneeId: v.optional(v.id("users")),
    status: v.optional(
      v.union(
        v.literal("todo"),
        v.literal("in_progress"),
        v.literal("review"),
        v.literal("done")
      )
    ),
    priority: v.optional(
      v.union(v.literal("low"), v.literal("medium"), v.literal("high"), v.literal("urgent"))
    ),
  },
  handler: async (ctx, args) => {
    let tasksQuery = ctx.db.query("tasks");

    if (args.projectId) {
      tasksQuery = tasksQuery.withIndex("by_project", (q) =>
        q.eq("projectId", args.projectId!)
      );
    } else if (args.assigneeId) {
      tasksQuery = tasksQuery.withIndex("by_assignee", (q) =>
        q.eq("assigneeId", args.assigneeId!)
      );
    } else if (args.status) {
      tasksQuery = tasksQuery.withIndex("by_status", (q) =>
        q.eq("status", args.status!)
      );
    } else {
      tasksQuery = tasksQuery.withIndex("by_project");
    }

    let tasks = await tasksQuery.collect();

    // Apply additional filters
    if (args.assigneeId && !args.projectId) {
      tasks = tasks.filter((t) => t.assigneeId === args.assigneeId);
    }
    if (args.status && !args.projectId && !args.assigneeId) {
      tasks = tasks.filter((t) => t.status === args.status);
    }
    if (args.priority) {
      tasks = tasks.filter((t) => t.priority === args.priority);
    }

    // Enrich with assignee and creator details
    const enrichedTasks = await Promise.all(
      tasks.map(async (task) => {
        const assignee = task.assigneeId ? await ctx.db.get(task.assigneeId) : null;
        const creator = await ctx.db.get(task.creatorId);
        const project = await ctx.db.get(task.projectId);

        return {
          ...task,
          assignee,
          creator,
          project,
        };
      })
    );

    return enrichedTasks;
  },
});

export const getTask = query({
  args: { taskId: v.id("tasks") },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.taskId);
    if (!task) {
      return null;
    }

    const assignee = task.assigneeId ? await ctx.db.get(task.assigneeId) : null;
    const creator = await ctx.db.get(task.creatorId);
    const project = await ctx.db.get(task.projectId);

    // Get comments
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

    return {
      ...task,
      assignee,
      creator,
      project,
      comments: enrichedComments,
    };
  },
});

export const createTask = mutation({
  args: {
    projectId: v.id("projects"),
    title: v.string(),
    description: v.optional(v.string()),
    assigneeId: v.optional(v.id("users")),
    creatorId: v.id("users"),
    priority: v.optional(
      v.union(v.literal("low"), v.literal("medium"), v.literal("high"), v.literal("urgent"))
    ),
    dueDate: v.optional(v.number()),
    tags: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const taskId = await ctx.db.insert("tasks", {
      projectId: args.projectId,
      title: args.title,
      description: args.description,
      assigneeId: args.assigneeId,
      creatorId: args.creatorId,
      status: "todo",
      priority: args.priority ?? "medium",
      dueDate: args.dueDate,
      tags: args.tags ?? [],
      createdAt: now,
      updatedAt: now,
    });

    // Create notification for assignee
    if (args.assigneeId) {
      await ctx.db.insert("notifications", {
        userId: args.assigneeId,
        type: "task_assigned",
        title: "New Task Assigned",
        message: `You've been assigned to task "${args.title}"`,
        relatedTaskId: taskId,
        relatedProjectId: args.projectId,
        read: false,
        createdAt: now,
      });
    }

    // Log activity
    await ctx.db.insert("activityLogs", {
      userId: args.creatorId,
      projectId: args.projectId,
      taskId,
      action: "task_created",
      details: `Created task "${args.title}"`,
      createdAt: now,
    });

    return taskId;
  },
});

export const updateTask = mutation({
  args: {
    taskId: v.id("tasks"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    status: v.optional(
      v.union(
        v.literal("todo"),
        v.literal("in_progress"),
        v.literal("review"),
        v.literal("done")
      )
    ),
    assigneeId: v.optional(v.id("users")),
    priority: v.optional(
      v.union(v.literal("low"), v.literal("medium"), v.literal("high"), v.literal("urgent"))
    ),
    dueDate: v.optional(v.number()),
    tags: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args) => {
    const { taskId, ...updates } = args;
    const task = await ctx.db.get(taskId);
    if (!task) {
      throw new Error("Task not found");
    }

    const updateData: any = {
      ...updates,
      updatedAt: Date.now(),
    };

    // Handle status change to done
    if (updates.status === "done" && task.status !== "done") {
      updateData.completedAt = Date.now();

      // Create notification
      if (task.assigneeId) {
        await ctx.db.insert("notifications", {
          userId: task.assigneeId,
          type: "task_completed",
          title: "Task Completed",
          message: `Task "${task.title}" has been marked as completed`,
          relatedTaskId: taskId,
          relatedProjectId: task.projectId,
          read: false,
          createdAt: Date.now(),
        });
      }
    }

    // Handle assignee change
    if (updates.assigneeId && updates.assigneeId !== task.assigneeId) {
      await ctx.db.insert("notifications", {
        userId: updates.assigneeId,
        type: "task_assigned",
        title: "Task Assigned",
        message: `You've been assigned to task "${task.title}"`,
        relatedTaskId: taskId,
        relatedProjectId: task.projectId,
        read: false,
        createdAt: Date.now(),
      });
    }

    await ctx.db.patch(taskId, updateData);

    // Log activity
    await ctx.db.insert("activityLogs", {
      userId: task.creatorId,
      projectId: task.projectId,
      taskId,
      action: "task_updated",
      details: "Updated task",
      createdAt: Date.now(),
    });
  },
});

export const deleteTask = mutation({
  args: { taskId: v.id("tasks") },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.taskId);
    if (!task) {
      throw new Error("Task not found");
    }

    // Delete related comments
    const comments = await ctx.db
      .query("comments")
      .withIndex("by_task", (q) => q.eq("taskId", args.taskId))
      .collect();

    for (const comment of comments) {
      await ctx.db.delete(comment._id);
    }

    await ctx.db.delete(args.taskId);

    // Log activity
    await ctx.db.insert("activityLogs", {
      userId: task.creatorId,
      projectId: task.projectId,
      action: "task_deleted",
      details: `Deleted task "${task.title}"`,
      createdAt: Date.now(),
    });
  },
});

