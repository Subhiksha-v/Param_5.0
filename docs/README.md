# Param 5.0 Documentation

## Project Overview

Param 5.0 is a React web application built with Vite, featuring user authentication via ENN OTP API and settings management for profiles, users, and plants.

## Tech Stack

- **Frontend Framework:** React 18.3.1
- **Build Tool:** Vite 5.4.2
- **Routing:** React Router DOM 6.22.0
- **UI Components:** shadcn/ui (Radix UI primitives)
- **Styling:** Tailwind CSS 3.4.9
- **Authentication:** ENN OTP API Integration
- **State Management:** React Hooks (useState)

## Project Structure

```
param-5.0/
├── src/
│   ├── components/
│   │   └── ui/              # shadcn/ui components
│   │       ├── avatar.jsx
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── input.jsx
│   │       ├── label.jsx
│   │       ├── separator.jsx
│   │       └── tabs.jsx
│   ├── lib/
│   │   └── utils.js         # Utility functions (cn helper)
│   ├── mock-data/
│   │   └── settings-mock-data.js  # Mock data for development
│   ├── pages/
│   │   ├── LoginPage.jsx    # Login page with OTP
│   │   ├── DashboardPage.jsx # Dashboard page
│   │   ├── SettingsPage.jsx # Settings page (parent with tabs)
│   │   ├── ProfilePage.jsx  # Profile settings
│   │   ├── UsersPage.jsx    # Users management
│   │   └── PlantsPage.jsx   # Plants management
│   ├── sdk/
│   │   └── sdk.js           # PARAM API integration (sendOtp, verifyOtp, getProfile, logout)
│   ├── App.jsx              # Main app with routing
│   ├── App.css
│   ├── main.jsx             # Entry point
│   ├── index.css            # Global styles with Tailwind
│   └── config.json          # Application configuration
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Features Implemented

### 1. Authentication (Login Page)

**Location:** [src/pages/LoginPage.jsx](src/pages/LoginPage.jsx)

**Features:**
- Two-step OTP authentication flow
- Send OTP to email address
- Verify OTP for authentication
- Form validation and error handling
- Loading states during API calls
- Success/error message display
- Auto-redirect to Dashboard page after successful login

**API Integration:**
- Uses [sdk.js](src/sdk/sdk.js) for OTP operations
- `sendOtp(email)` - Sends OTP to provided email
- `verifyOtp(email, otp)` - Verifies OTP and returns auth token

**State Management:**
- `step`: 'send-otp' | 'verify-otp'
- `formData`: { email, otp }
- `isLoading`: Loading state for API calls
- `error`: Error message display
- `success`: Success message display

**Components Used:**
- Card, Button, Input from shadcn/ui
- Icons: ArrowRight, Loader2 from lucide-react

### 2. Dashboard Page

**Location:** [src/pages/DashboardPage.jsx](src/pages/DashboardPage.jsx)

**Features:**
- Main dashboard view after login
- Header with Param logo and logout button
- Logout functionality via SDK

### 3. Settings Page

**Location:** [src/pages/SettingsPage.jsx](src/pages/SettingsPage.jsx)

**Features:**
- Tab-based navigation (Profile, Users, Plants)
- Header with logo, dashboard link, and logout button
- Nested routing using React Router's `<Outlet />`

#### 3.1 Profile Tab (ProfilePage)

**Location:** [src/pages/ProfilePage.jsx](src/pages/ProfilePage.jsx)

**Features:**
- Profile header card with avatar and organization name
- Edit Profile functionality
- Three information cards in a single row:
  - **Contact Information**: Full Name, Email, Phone
  - **Organization**: Organization name, Department, Param ID, PEN ID
  - **Address**: Full address display
- View mode and Edit mode toggle
- Save/Cancel buttons in edit mode

**Profile Data Structure:**
- Fetched using `paramSdk.getProfile(userID)`
- Displays user and organization contact information

#### 3.2 Users Management Tab (UsersPage)

**Location:** [src/pages/UsersPage.jsx](src/pages/UsersPage.jsx)

**Features:**
- Grid and Table view toggle
- Search functionality by name/email
- Add User button
- User cards with avatar, name, email, role, status
- Edit and Delete actions for each user

#### 3.3 Plants Management Tab (PlantsPage)

**Location:** [src/pages/PlantsPage.jsx](src/pages/PlantsPage.jsx)

**Features:**
- Grid and Table view toggle
- Add Plant button
- Plant cards with name, location, manager, status
- Edit and Delete actions for each plant

## SDK Documentation (sdk.js)

**Location:** [src/sdk/sdk.js](src/sdk/sdk.js)

The SDK integrates with the PARAM API for authentication and profile management.

### Configuration

- **Base URL:** `https://staging.paramwallet.com:8006` (configurable via `VITE_PARAM_BASE_URL`)
- **API Key:** Configured in the SDK

### HTTP Headers

Every API request includes:
- `apikey`: PARAM API key
- `paramid`: Retrieved from localStorage
- `subdomain_name`: From config.json or localStorage
- `portal_type`: From config.json or localStorage
- `project_id`: From config.json or localStorage
- `token`: Auth token (if available)

### Methods

| Method | Description | Parameters |
|--------|-------------|------------|
| `sendOtp(email, loginType, admin)` | Send OTP to email | email (required), loginType, admin |
| `verifyOtp(email, otp, isTermsAndConditionVerified)` | Verify OTP and authenticate | email, otp (required) |
| `getProfile(userID, taxID)` | Fetch user profile | userID (required), taxID (optional) |
| `logout()` | Logout user and clear storage | - |
| `isAuthenticated()` | Check if user is authenticated | Returns boolean |
| `getUserID()` | Get stored user ID | Returns userID |
| `getParamID()` | Get stored param ID | Returns paramID |

### Authentication Flow

1. User enters email address
2. `sendOtp(email)` is called to send OTP
3. User receives OTP and enters it
4. `verifyOtp(email, otp)` is called
5. On success:
   - Auth token stored in localStorage
   - User data stored in localStorage
   - paramID stored in localStorage
   - userID generated (SHA256 hash of email)
6. User redirected to dashboard

### LocalStorage Keys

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

## Mock Data

**Location:** [src/mock-data/settings-mock-data.js](src/mock-data/settings-mock-data.js)

Contains mock data for development:
- `profileDetailsMockData` - Sample profile information
- `usersMockData` - 5 sample users
- `plantsMockData` - 4 sample plants
- `userRoles` - Role options for dropdowns
- `plantTypes` - Plant type options
- `statusOptions` - Status options

## shadcn/ui Components Used

### Installed Components

1. **Button** - Variants: default, destructive, outline, secondary, ghost, link
2. **Input** - Text input with focus states
3. **Label** - Form labels with proper accessibility
4. **Card** - Container component
5. **Tabs** - Tab navigation (Tabs, TabsList, TabsTrigger)
6. **Avatar** - User avatar display
7. **Separator** - Visual separator

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_PARAM_BASE_URL=https://staging.paramwallet.com:8006
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Routing

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Redirect | Redirects to /login |
| `/login` | LoginPage | Login with OTP |
| `/dashboard` | DashboardPage | Dashboard view |
| `/settings` | SettingsPage | Settings parent (Profile tab) |
| `/settings/users` | UsersPage | Users management |
| `/settings/plants` | PlantsPage | Plants management |

## Dependencies

### Production
- react
- react-dom
- react-router-dom
- @radix-ui/react-* (UI primitives)
- class-variance-authority
- clsx
- lucide-react (icons)
- tailwind-merge

### Development
- vite
- @vitejs/plugin-react
- tailwindcss
- postcss
- autoprefixer
- eslint

## License

Proprietary - Param Industries
