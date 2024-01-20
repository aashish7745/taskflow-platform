import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const listProjects = query({
  args: {
    userId: v.optional(v.id("users")),
    status: v.optional(v.union(v.literal("active"), v.literal("archived"), v.literal("completed"))),
  },
  handler: async (ctx, args) => {
    let projectsQuery = ctx.db.query("projects");

    if (args.status) {
      projectsQuery = projectsQuery.withIndex("by_status", (q) =>
        q.eq("status", args.status!)
      );
    } else {
      projectsQuery = projectsQuery.withIndex("by_created_at");
    }

    const projects = await projectsQuery.collect();

    // Filter by user if provided
    if (args.userId) {
      return projects.filter(
        (p) => p.ownerId === args.userId || p.members.includes(args.userId!)
      );
    }

    return projects;
  },
});

export const getProject = query({
  args: { projectId: v.id("projects") },
  handler: async (ctx, args) => {
    const project = await ctx.db.get(args.projectId);
    if (!project) {
      return null;
    }

    // Get owner details
    const owner = await ctx.db.get(project.ownerId);

    // Get member details
    const members = await Promise.all(
      project.members.map((memberId) => ctx.db.get(memberId))
    );

    return {
      ...project,
      owner,
      memberDetails: members.filter(Boolean),
    };
  },
});

export const createProject = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
    ownerId: v.id("users"),
    isPublic: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const projectId = await ctx.db.insert("projects", {
      name: args.name,
      description: args.description,
      ownerId: args.ownerId,
      status: "active",
      createdAt: now,
      updatedAt: now,
      members: [args.ownerId],
      settings: {
        isPublic: args.isPublic ?? false,
        allowComments: true,
      },
    });

    // Log activity
    await ctx.db.insert("activityLogs", {
      userId: args.ownerId,
      projectId,
      action: "project_created",
      details: `Created project "${args.name}"`,
      createdAt: now,
    });

    return projectId;
  },
});

export const updateProject = mutation({
  args: {
    projectId: v.id("projects"),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    status: v.optional(v.union(v.literal("active"), v.literal("archived"), v.literal("completed"))),
    settings: v.optional(
      v.object({
        isPublic: v.boolean(),
        allowComments: v.boolean(),
      })
    ),
  },
  handler: async (ctx, args) => {
    const { projectId, ...updates } = args;
    const project = await ctx.db.get(projectId);
    if (!project) {
      throw new Error("Project not found");
    }

    await ctx.db.patch(projectId, {
      ...updates,
      updatedAt: Date.now(),
    });

    // Log activity
    await ctx.db.insert("activityLogs", {
      userId: project.ownerId,
      projectId,
      action: "project_updated",
      details: "Updated project settings",
      createdAt: Date.now(),
    });
  },
});

export const addMember = mutation({
  args: {
    projectId: v.id("projects"),
    userId: v.id("users"),
    addedBy: v.id("users"),
  },
  handler: async (ctx, args) => {
    const project = await ctx.db.get(args.projectId);
    if (!project) {
      throw new Error("Project not found");
    }

    if (project.members.includes(args.userId)) {
      return; // Already a member
    }

    await ctx.db.patch(args.projectId, {
      members: [...project.members, args.userId],
      updatedAt: Date.now(),
    });

    // Create notification
    await ctx.db.insert("notifications", {
      userId: args.userId,
      type: "project_invite",
      title: "Added to Project",
      message: `You've been added to project "${project.name}"`,
      relatedProjectId: args.projectId,
      read: false,
      createdAt: Date.now(),
    });

    // Log activity
    await ctx.db.insert("activityLogs", {
      userId: args.addedBy,
      projectId: args.projectId,
      action: "member_added",
      details: `Added user to project`,
      createdAt: Date.now(),
    });
  },
});

export const removeMember = mutation({
  args: {
    projectId: v.id("projects"),
    userId: v.id("users"),
    removedBy: v.id("users"),
  },
  handler: async (ctx, args) => {
    const project = await ctx.db.get(args.projectId);
    if (!project) {
      throw new Error("Project not found");
    }

    await ctx.db.patch(args.projectId, {
      members: project.members.filter((id) => id !== args.userId),
      updatedAt: Date.now(),
    });

    // Log activity
    await ctx.db.insert("activityLogs", {
      userId: args.removedBy,
      projectId: args.projectId,
      action: "member_removed",
      details: `Removed user from project`,
      createdAt: Date.now(),
    });
  },
});

