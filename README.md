# TaskFlow - Real-time Collaboration Platform

A comprehensive task management and collaboration platform built with Convex and TypeScript. This application provides real-time updates, project management, task tracking, and team collaboration features.

## Tech Stack

- **Backend**: Convex (real-time database and backend-as-a-service)
- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **State Management**: Zustand
- **Routing**: React Router v6
- **Styling**: CSS Modules
- **Icons**: Lucide React

## Features

### Core Functionality
- **User Authentication**: Simple email-based authentication system
- **Project Management**: Create, manage, and organize projects
- **Task Management**: Full CRUD operations for tasks with status tracking
- **Real-time Updates**: Live synchronization using Convex subscriptions
- **Comments System**: Add comments to tasks with attachments support
- **Notifications**: Real-time notifications for task assignments and updates
- **Activity Logs**: Track all user activities across projects and tasks
- **File Uploads**: Support for file attachments in comments

### Advanced Features
- **Role-based Access**: Admin, Member, and Viewer roles
- **Priority System**: Low, Medium, High, and Urgent task priorities
- **Status Tracking**: Todo, In Progress, Review, and Done states
- **Filtering & Search**: Filter tasks by status, priority, and project
- **Dashboard Analytics**: Overview of projects, tasks, and completion rates
- **Member Management**: Add/remove team members from projects

## Project Structure

```
├── convex/              # Convex backend functions
│   ├── schema.ts        # Database schema definition
│   ├── auth.ts          # Authentication functions
│   ├── projects.ts      # Project management functions
│   ├── tasks.ts         # Task management functions
│   ├── comments.ts      # Comment system functions
│   ├── notifications.ts # Notification system
│   └── files.ts         # File upload handling
├── src/
│   ├── components/      # Reusable React components
│   ├── pages/           # Page components
│   ├── store/           # Zustand state management
│   └── main.tsx         # Application entry point
└── package.json         # Dependencies and scripts
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Convex account (sign up at https://convex.dev)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd convex-collaboration-platform
```

2. Install dependencies:
```bash
npm install
```

3. Set up Convex:
```bash
npx convex dev
```

4. Configure environment variables:
Create a `.env` file in the root directory:
```
VITE_CONVEX_URL=your_convex_url_here
```

5. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking
- `npm test` - Run tests

## Database Schema

The application uses the following main tables:
- **users**: User accounts and profiles
- **projects**: Project information and settings
- **tasks**: Task details, assignments, and status
- **comments**: Task comments with attachments
- **notifications**: User notifications
- **activityLogs**: Activity tracking

## CI/CD

This project includes GitHub Actions workflows for:
- Automated testing on pull requests
- Type checking and linting
- Build verification
- Deployment automation

See `.github/workflows/` for CI/CD configuration.

## Contributing

1. Create a feature branch
2. Make your changes
3. Ensure all tests pass
4. Submit a pull request

## License

MIT License

