# People Hub - HRMS Frontend

A comprehensive Human Resource Management System (HRMS) frontend application built as a client-side single-page application (SPA). It provides an interface for managing employee records, tracking leaves and holidays, and configuring organizational structures such as departments, designations, and office locations.

## Tech Stack

### Core
- **React 19** with functional components and hooks
- **TypeScript 5.9** (strict mode)
- **Vite 7** build tool with the React and Tailwind CSS plugins
- **React Router DOM 7** for routing

### UI & Styling
- **Material UI (MUI) 7** with **Emotion** for the component library and theming
- **Tailwind CSS 4** for utility-first styling

### State & Data Management
- **TanStack React Query 5** for server-state management (caching, loading, and error states)
- **Axios** as the HTTP client
- **js-cookie** for authentication token storage

### Forms & Validation
- **Formik** for form state management
- **Yup** for schema-based validation

### Maps & Location
- **React Google Maps API**
- **React Leaflet** and **Leaflet** (via the `MapPicker` component)

### Other Libraries
- **Day.js** for date handling
- **React Dropzone** for document uploads
- **React Error Boundary** for error handling
- **React Toastify** for user-facing notifications
- **use-debounce** for debounced search inputs

### Development & Tooling
- **ESLint 9** with TypeScript and React Hooks/Refresh plugins
- **React Compiler** (`babel-plugin-react-compiler`) enabled through the Vite React plugin
- **vite-tsconfig-paths** for path alias resolution (`@/*` → `src/*`)

## Project Structure

```
├── src/
│   ├── api/                    # Axios client, endpoints, and feature-specific API services
│   ├── appSingleton/           # Application-wide singletons (e.g., auth cookie management)
│   ├── assets/                 # Static assets (images, icons, logos)
│   ├── components/             # Shared reusable UI components and layout wrappers
│   │   ├── dashboardLayout/    # Dashboard layout
│   │   ├── dataTable/          # Data table with pagination
│   │   ├── pageLayout/         # Page card, toolbar, and filter components
│   │   ├── sidebar/            # Sidebar navigation
│   │   ├── topBar/             # Top bar
│   │   ├── topNavbar/          # Top navigation
│   │   └── User/               # User-related components
│   ├── hooks/                  # Custom React hooks (data fetching and business logic)
│   ├── pages/                  # Routed page components
│   │   ├── publicRoutes/       # Login, forgot password, reset password
│   │   └── protectedRoutes/    # Authenticated modules (home, leave, roles, users, etc.)
│   ├── themes/                 # MUI theme configuration (colors, shadows, theme)
│   ├── types/                  # Shared TypeScript types and interfaces
│   ├── utils/                  # Helper functions
│   ├── constants.ts            # App-wide constants (messages, form initial values, schemas)
│   ├── routes.tsx              # Route definitions
│   ├── RootRedirect.tsx        # Root path redirect
│   ├── App.tsx                 # Root application component
│   └── main.tsx                # Application entry point
├── index.html                  # Vite HTML entry
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # Base TypeScript configuration
├── tsconfig.app.json           # App TypeScript configuration (with @/* path alias)
├── tsconfig.node.json          # Node/configuration TypeScript setup
├── eslint.config.js            # ESLint flat configuration
└── vercel.json                 # Vercel deployment configuration
```

## Features / Modules

### Authentication (`/Account`)
- **Login** (`/Account/Login`)
- **Forgot Password** (`/Account/ForgotPassword`)
- **Reset Password** (`/Account/ResetPassword`)

Authentication is handled via Bearer tokens stored in browser cookies (`bearerToken`, `userId`) by the `authSingleton`.

### Home (`/Home`)
- **Overview** (`/Home/Overview`) — quick insights and summary
- **Dashboard** (`/Home/Dashboard`) — performance metrics
- **Calendar** (`/Home/Calendar`) — schedules and events

### Leave Tracker (`/LeaveTracker`)
- **Leave Summary** (`/LeaveTracker/LeaveSummary`) — overview of leave usage
- **Leave Balance** (`/LeaveTracker/LeaveBalance`) — available leave balances
- **Leave Requests** (`/LeaveTracker/LeaveRequests`) — managing leave applications
- **Holidays** (`/LeaveTracker/Holidays`) — company holiday calendar

### Access Control
- **Roles** (`/Roles`) — manage system roles
- **Role Permissions** (`/RolePermissions`) — role-based access control (RBAC) configuration
- **Users** (`/Users`) — manage user accounts, activation states, and role assignments

### Human Resources
- **Employees** (`/Employees`) — full CRUD for employee records via a multi-step form:
  - Personal information
  - Employment information
  - Emergency contacts
  - Identity and bank details
  - Document upload/download (using React Dropzone)
- **Designations** (`/Designations`) — manage job titles
- **Departments** (`/Departments`) — manage company departments
- **Office Locations** (`/OfficeLocations`) — manage office locations with map picker support

### Other
- **404 Not Found** page for unknown routes

## Prerequisites

- **Node.js**: 20.19+ or 22.12+ (required by Vite 7)
- **npm**: 9+ (or your preferred package manager)

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd HRMS_UI
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

## Environment Variables

Create a `.env` file in the project root to configure the application. The following variable is used by the codebase (see `src/api/axiosClient.ts`):

| Variable             | Description                              |
| :------------------- | :--------------------------------------- |
| `VITE_API_BASE_URL`  | The base URL of the backend HRMS API     |

Example:

```env
VITE_API_BASE_URL=https://api.example.com
```

Do not commit real values or secrets to version control. `.env` files are excluded via `.gitignore`.

## Development

Start the development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

By default, the app runs at `http://localhost:5173`.

## Available npm Scripts

| Command            | Description                                                        |
| :----------------- | :----------------------------------------------------------------- |
| `npm run dev`      | Starts the Vite development server with HMR                        |
| `npm run build`    | Type-checks the project (`tsc -b`) and generates a production build |
| `npm run lint`     | Runs ESLint static analysis across the project                     |
| `npm run preview`  | Locally serves the production build for testing                    |

## Build & Production

Create an optimized production build in the `dist/` folder:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Ensure `VITE_API_BASE_URL` is correctly configured for the target environment before building.

## Development Notes

- **Data Fetching**: Use the existing Axios/API layer with TanStack React Query for server-state management. Reference `src/api/axiosClient.ts` and the `src/api/services/*` modules.
- **Authentication**: Handled via Bearer tokens stored in browser cookies. Refer to `src/appSingleton/authSingleton.ts`.
- **Forms**: Use Formik with Yup validation, following the patterns in `src/constants.ts` and the existing form components.
- **Styling**: MUI is used for complex UI components and theming (`src/themes/`); Tailwind CSS is used for layout and utility styling.
- **Routing**: All routes are defined in `src/routes.tsx` with route guards (`publicRoutes` / `protectedRoutes`) and lazy loading.
- **Path Alias**: Import using the `@/*` alias, which maps to `src/*`.