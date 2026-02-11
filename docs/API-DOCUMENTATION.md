# API Documentation

## Base URL

```
http://localhost:3000/api
```

## Authentication

All API requests (except login/OTP) require an authentication token in the headers:

```
Authorization: Bearer {token}
```

The token is stored in `localStorage` under the key `authToken` after successful login.

---

## ENN Authentication APIs

### Send OTP

Initiates the OTP verification process by sending an OTP to the user's mobile number.

**Endpoint:** `POST /auth/send-otp` (ENN External API)

**Request Body:**
```json
{
  "mobileNumber": "9876543210",
  "countryCode": "+91"
}
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "message": "OTP sent successfully",
    "expiresIn": 300
  },
  "message": "OTP sent successfully"
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Invalid mobile number",
  "error": {}
}
```

---

### Verify OTP

Verifies the OTP sent to the user's mobile number and returns authentication tokens.

**Endpoint:** `POST /auth/verify-otp` (ENN External API)

**Request Body:**
```json
{
  "mobileNumber": "9876543210",
  "otp": "123456",
  "countryCode": "+91"
}
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "1",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "phone": "+91 98765 43210",
      "role": "Admin"
    }
  },
  "message": "OTP verified successfully"
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Invalid OTP",
  "error": {}
}
```

---

## Settings APIs

### Profile APIs

#### Get Profile

Retrieves the authenticated user's profile information.

**Endpoint:** `GET /settings/profile`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "+91 98765 43210",
    "company": "Param Industries",
    "designation": "Plant Manager",
    "location": "Mumbai, Maharashtra",
    "profileImage": "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
    "joinedDate": "2023-01-15",
    "timezone": "Asia/Kolkata",
    "language": "English",
    "notifications": {
      "email": true,
      "sms": false,
      "push": true
    }
  }
}
```

---

#### Update Profile

Updates the authenticated user's profile information.

**Endpoint:** `PUT /settings/profile`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "+91 98765 43210",
  "company": "Param Industries",
  "designation": "Plant Manager",
  "location": "Mumbai, Maharashtra",
  "timezone": "Asia/Kolkata",
  "language": "English"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    ...
  },
  "message": "Profile updated successfully"
}
```

---

#### Update Profile Image

Updates the user's profile picture.

**Endpoint:** `POST /settings/profile/image`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Request Body:**
```
image: <file>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "profileImage": "https://cdn.example.com/images/user1.jpg"
  },
  "message": "Profile image updated successfully"
}
```

---

#### Update Notification Preferences

Updates the user's notification preferences.

**Endpoint:** `PUT /settings/notifications`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": true,
  "sms": false,
  "push": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "email": true,
    "sms": false,
    "push": true
  },
  "message": "Notification preferences updated"
}
```

---

### Users APIs

#### Get Users

Retrieves a list of users with optional filtering and pagination.

**Endpoint:** `GET /settings/users`

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
```
?page=1
?limit=10
?search=john
?role=Admin
?status=Active
?plant=Plant A
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Rajesh Kumar",
      "email": "rajesh.kumar@example.com",
      "phone": "+91 98765 43211",
      "role": "Admin",
      "plant": "Plant A - Mumbai",
      "status": "Active",
      "lastLogin": "2025-02-10T08:30:00Z",
      "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh"
    }
  ],
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "totalPages": 3
  }
}
```

---

#### Get User by ID

Retrieves a single user's details.

**Endpoint:** `GET /settings/users/:id`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Rajesh Kumar",
    "email": "rajesh.kumar@example.com",
    "phone": "+91 98765 43211",
    "role": "Admin",
    "plant": "Plant A - Mumbai",
    "status": "Active",
    "lastLogin": "2025-02-10T08:30:00Z",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh",
    "createdAt": "2023-01-15T10:00:00Z",
    "updatedAt": "2025-02-10T08:30:00Z"
  }
}
```

---

#### Create User

Creates a new user account.

**Endpoint:** `POST /settings/users`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "New User",
  "email": "newuser@example.com",
  "phone": "+91 98765 43299",
  "role": "Manager",
  "plant": "Plant A - Mumbai",
  "password": "SecurePassword123!",
  "status": "Active"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "6",
    "name": "New User",
    "email": "newuser@example.com",
    ...
  },
  "message": "User created successfully"
}
```

---

#### Update User

Updates an existing user's information.

**Endpoint:** `PUT /settings/users/:id`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "phone": "+91 98765 43299",
  "role": "Supervisor",
  "plant": "Plant B - Delhi",
  "status": "Active"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Updated Name",
    ...
  },
  "message": "User updated successfully"
}
```

---

#### Delete User

Deletes a user account.

**Endpoint:** `DELETE /settings/users/:id`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

#### Update User Status

Updates a user's status (Active/Inactive).

**Endpoint:** `PATCH /settings/users/:id/status`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "Active"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "status": "Active"
  },
  "message": "User status updated"
}
```

---

### Plants APIs

#### Get Plants

Retrieves a list of plants with optional filtering and pagination.

**Endpoint:** `GET /settings/plants`

**Headers:**
```
Authorization: Bearer {token}
```

**Query Parameters:**
```
?page=1
?limit=10
?search=Mumbai
?type=Thermal
?status=Operational
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Plant A - Mumbai",
      "code": "PLN-MUM-001",
      "location": "Mumbai, Maharashtra",
      "capacity": "500 MW",
      "type": "Thermal",
      "status": "Operational",
      "commissionedDate": "2018-05-15",
      "manager": "Rajesh Kumar",
      "employees": 45,
      "efficiency": "92%",
      "lastMaintenance": "2025-01-20",
      "nextMaintenance": "2025-03-15",
      "description": "Primary thermal power plant serving Mumbai region"
    }
  ],
  "pagination": {
    "total": 4,
    "page": 1,
    "limit": 10,
    "totalPages": 1
  }
}
```

---

#### Get Plant by ID

Retrieves a single plant's details.

**Endpoint:** `GET /settings/plants/:id`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Plant A - Mumbai",
    "code": "PLN-MUM-001",
    "location": "Mumbai, Maharashtra",
    "capacity": "500 MW",
    "type": "Thermal",
    "status": "Operational",
    "commissionedDate": "2018-05-15",
    "manager": "Rajesh Kumar",
    "employees": 45,
    "efficiency": "92%",
    "lastMaintenance": "2025-01-20",
    "nextMaintenance": "2025-03-15",
    "description": "Primary thermal power plant serving Mumbai region",
    "createdAt": "2018-05-15T10:00:00Z",
    "updatedAt": "2025-01-20T15:30:00Z"
  }
}
```

---

#### Create Plant

Creates a new plant.

**Endpoint:** `POST /settings/plants`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Plant E - Hyderabad",
  "code": "PLN-HYD-005",
  "location": "Hyderabad, Telangana",
  "capacity": "300 MW",
  "type": "Solar",
  "status": "Operational",
  "commissionedDate": "2024-01-15",
  "manager": "Rajesh Kumar",
  "employees": 25,
  "description": "New solar power plant in Hyderabad region"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "5",
    "name": "Plant E - Hyderabad",
    ...
  },
  "message": "Plant created successfully"
}
```

---

#### Update Plant

Updates an existing plant's information.

**Endpoint:** `PUT /settings/plants/:id`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Plant A - Mumbai (Updated)",
  "location": "Mumbai, Maharashtra",
  "capacity": "550 MW",
  "type": "Thermal",
  "status": "Operational",
  "manager": "Priya Sharma",
  "employees": 50,
  "description": "Updated description"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Plant A - Mumbai (Updated)",
    ...
  },
  "message": "Plant updated successfully"
}
```

---

#### Delete Plant

Deletes a plant.

**Endpoint:** `DELETE /settings/plants/:id`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "message": "Plant deleted successfully"
}
```

---

#### Update Plant Status

Updates a plant's status (Operational/Maintenance/Inactive).

**Endpoint:** `PATCH /settings/plants/:id/status`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "Maintenance"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "status": "Maintenance"
  },
  "message": "Plant status updated"
}
```

---

## Error Responses

All endpoints may return error responses in the following format:

```json
{
  "success": false,
  "message": "Error message description",
  "error": {
    "code": "ERROR_CODE",
    "details": "Additional error details"
  }
}
```

### Common HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 422 | Validation Error |
| 500 | Internal Server Error |

---

## Data Models

### User Model

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'Admin' | 'Manager' | 'Supervisor' | 'Operator' | 'Technician';
  plant: string;
  status: 'Active' | 'Inactive';
  lastLogin: string; // ISO8601 timestamp
  avatar: string;
  createdAt?: string;
  updatedAt?: string;
}
```

### Plant Model

```typescript
interface Plant {
  id: string;
  name: string;
  code: string;
  location: string;
  capacity: string;
  type: 'Thermal' | 'Solar' | 'Wind' | 'Hydro' | 'Nuclear';
  status: 'Operational' | 'Maintenance' | 'Inactive';
  commissionedDate: string;
  manager: string;
  employees: number;
  efficiency: string;
  lastMaintenance: string;
  nextMaintenance: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}
```

### Profile Model

```typescript
interface Profile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  designation: string;
  location: string;
  profileImage: string;
  joinedDate: string;
  timezone: string;
  language: string;
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
}
```
