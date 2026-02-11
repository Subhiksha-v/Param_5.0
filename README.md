# Param 5.0

A React-based web application for managing plant facilities, users, and organizational profiles. The application integrates with the PARAM API for authentication and profile management.

## Project Overview

Param 5.0 is a single-page application built with React 18 and Vite. It provides:

- **Authentication**: OTP-based login system via PARAM API
- **Dashboard**: Overview of plant facilities and operations
- **Settings Management**: Profile, users, and plants management with tab-based navigation

## Technology Stack

- **Framework**: React 18.3.1
- **Router**: React Router DOM 6.22.0
- **Build Tool**: Vite 5.4.2
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React 0.424.0
- **Styling**: Tailwind CSS 3.4.9

## Project Structure

```
param-5.0/
├── index.html                  # Main HTML entry point
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── src/
│   ├── main.jsx                # Application entry point
│   ├── App.jsx                 # Main routing configuration
│   ├── config.json             # Application configuration
│   ├── lib/
│   │   └── utils.js            # Utility functions
│   ├── sdk/
│   │   └── sdk.js              # PARAM API integration SDK
│   ├── components/
│   │   └── ui/                 # Reusable UI components
│   │       ├── avatar.jsx
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── input.jsx
│   │       ├── label.jsx
│   │       ├── separator.jsx
│   │       └── tabs.jsx
│   ├── pages/                  # Page components
│   │   ├── LoginPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── SettingsPage.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── UsersPage.jsx
│   │   └── PlantsPage.jsx
│   └── mock-data/              # Mock data for development
│       └── settings-mock-data.js
└── public/
    └── vite.svg                # Favicon
```

## Component Rendering Flow

### 1. Application Entry

The application starts at `src/main.jsx`, which renders the root `<App />` component in Strict Mode.

```jsx
// src/main.jsx
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

### 2. Routing Configuration

`src/App.jsx` defines the routing structure using React Router v6:

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Navigate to `/login` | Default route redirects to login |
| `/login` | `LoginPage` | OTP-based authentication |
| `/dashboard` | `DashboardPage` | Main dashboard view |
| `/settings` | `SettingsPage` (parent) | Settings container with tabs |
| `/settings` (index) | `ProfilePage` | Default settings tab |
| `/settings/users` | `UsersPage` | User management |
| `/settings/plants` | `PlantsPage` | Plant management |

**Route Structure:**
- `/settings` is a parent route with nested child routes
- `<Outlet />` in `SettingsPage` renders the child route content
- Tab navigation switches between child routes

### 3. Page Component Hierarchy

#### LoginPage
```
LoginPage
├── OTP Send Form (initial state)
│   ├── Email Input
│   └── Send OTP Button
└── OTP Verify Form (after send)
    ├── OTP Input
    ├── Verify OTP Button
    └── Back to Email Button
```

#### DashboardPage
```
DashboardPage
├── Header
│   ├── Logo
│   ├── Title
│   └── Logout Button
└── Main Content
```

#### SettingsPage (Parent)
```
SettingsPage
├── Header
│   ├── Logo & Title
│   ├── Dashboard Link
│   └── Logout Button
├── Tabs Navigation
│   ├── Profile Tab
│   ├── Users Tab
│   └── Plants Tab
└── Outlet (renders child routes)
```

#### SettingsPage Children
```
ProfilePage          UsersPage            PlantsPage
├── Profile Header   ├── Search           ├── View Toggle
├── Contact Info     ├── View Toggle      ├── Add Plant
├── Organization     ├── Add User         ├── Grid View
└── Address          ├── Grid View        │   └── Plant Cards
                    └── Table View       └── Table View
                        └── User Rows         └── Plant Rows
```

## Core Logic

### 1. Authentication Flow (LoginPage)

**State Management:**
- `step`: Tracks current step ('send-otp' | 'verify-otp')
- `formData`: Stores email and OTP input
- `isLoading`: Loading state for async operations
- `error/success`: User feedback messages

**Authentication Process:**

1. **Send OTP:**
   - User enters email address
   - Calls `paramSdk.sendOtp(email)` via PARAM API
   - On success, transitions to verification step
   - On error, displays error message

2. **Verify OTP:**
   - User enters received OTP
   - Calls `paramSdk.verifyOtp(email, otp)` via PARAM API
   - On success:
     - Stores auth token in localStorage
     - Stores user data in localStorage
     - Generates userID (SHA256 hash of email)
     - Stores paramID from API response
     - Navigates to `/dashboard`
   - On error, displays error message

### 2. PARAM SDK (src/sdk/sdk.js)

**Key Methods:**

| Method | Purpose | Parameters |
|--------|---------|------------|
| `sendOtp()` | Send OTP to email | `email`, `loginType`, `admin` |
| `verifyOtp()` | Verify OTP and authenticate | `email`, `otp`, `isTermsAndConditionVerified` |
| `getProfile()` | Fetch user profile | `userID`, `taxID` (optional) |
| `logout()` | Logout user | - |
| `isAuthenticated()` | Check auth status | - |
| `getUserID()` | Get stored user ID | - |
| `getParamID()` | Get stored param ID | - |

**HTTP Headers:**
Every API request includes:
- `apikey`: PARAM API key
- `paramid`: Retrieved from localStorage
- `subdomain_name`: From config.json or localStorage
- `portal_type`: From config.json or localStorage
- `project_id`: From config.json or localStorage
- `token`: Auth token (if available)

**API Base URL:**
- Default: `https://staging.paramwallet.com:8006`
- Configurable via environment variable `VITE_PARAM_BASE_URL`

### 3. Profile Management (ProfilePage)

**Data Structure:**
```
profile: {
  user: {
    P_LegalName: string,
    P_Email: string,
    P_PhoneNumber: string
  },
  org: {
    Contact: {
      C_Organization: string,
      C_Department: string,
      C_Identifier: string,    // Param ID
      C_PenID: string,
      C_TaxID: string,
      C_Email: string,
      C_Telephone: string,
      C_StreetAddress: string,
      C_City: string,
      C_Region: string,
      C_PostalCode: string,
      C_Country: string
    }
  }
}
```

**Edit Mode:**
- `editing` state controls view/edit mode
- `form` state stores editable field values
- On edit: Populates form with current profile data
- On save: Logs form data (API integration pending)

### 4. Users Management (UsersPage)

**Data Structure:**
```
user: {
  id: string,
  name: string,
  email: string,
  role: string,
  plant: string,
  status: 'Active' | 'Inactive'
}
```

**Features:**
- View toggle: Grid view vs Table view
- Search filtering by name/email
- Delete user (removes from state)
- Grid view: Card-based layout
- Table view: Column-based layout

### 5. Plants Management (PlantsPage)

**Data Structure:**
```
plant: {
  id: string,
  name: string,
  code: string,
  location: string,
  manager: string,
  status: 'Operational' | 'Maintenance'
}
```

**Features:**
- View toggle: Grid view vs Table view
- Add plant button (functionality pending)
- Edit plant (functionality pending)
- Delete plant (removes from state)

### 6. Settings Navigation (SettingsPage)

**Tab Detection:**
Uses `useLocation()` to detect active route and highlight corresponding tab:

```javascript
const getActiveTab = () => {
  const path = location.pathname;
  if (path.includes('/users')) return 'users';
  if (path.includes('/plants')) return 'plants';
  return 'profile';
};
```

**Tab Actions:**
Each tab click navigates to the corresponding route using `navigate()`.

### 7. Data Fetching Patterns

**ProfilePage:**
```javascript
useEffect(() => {
  const fetchProfile = async () => {
    const userID = paramSdk.getUserID();
    const res = await paramSdk.getProfile(userID);
    if (res.success) setProfile(res.data);
  };
  fetchProfile();
}, []);
```

**LocalStorage Keys:**
| Key | Description |
|-----|-------------|
| `authToken` | Authentication token |
| `user` | User object (JSON string) |
| `paramID` | Param ID from API |
| `email` | User email |
| `userID` | SHA256 hash of email |
| `workspaceName` | Subdomain name |
| `portalType` | Portal type |
| `projectId` | Project ID |

### 8. Mock Data

For development, mock data is provided in `src/mock-data/settings-mock-data.js`:

- `profileDetailsMockData`: Sample profile information
- `usersMockData`: Array of sample users
- `plantsMockData`: Array of sample plants
- `userRoles`: Role options for dropdowns
- `plantTypes`: Plant type options
- `statusOptions`: Status options

## Configuration

**src/config.json:**
```json
{
  "subdomainName": "urban-indigo",
  "portalType": "",
  "projectId": ""
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_PARAM_BASE_URL` | PARAM API base URL | `https://staging.paramwallet.com:8006` |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
