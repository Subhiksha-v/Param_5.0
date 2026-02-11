/**
 * Mock Data for Settings Page
 * Contains mock data for Profile Details, Users, and Plants
 */

export const profileDetailsMockData = {
  id: '1',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phone: '+91 98765 43210',
  company: 'Param Industries',
  designation: 'Plant Manager',
  location: 'Mumbai, Maharashtra',
  profileImage: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  joinedDate: '2023-01-15',
  timezone: 'Asia/Kolkata',
  language: 'English',
  notifications: {
    email: true,
    sms: false,
    push: true,
  },
};

export const usersMockData = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    phone: '+91 98765 43211',
    role: 'Admin',
    plant: 'Plant A - Mumbai',
    status: 'Active',
    lastLogin: '2025-02-10T08:30:00Z',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98765 43212',
    role: 'Manager',
    plant: 'Plant B - Delhi',
    status: 'Active',
    lastLogin: '2025-02-09T14:45:00Z',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
  },
  {
    id: '3',
    name: 'Amit Patel',
    email: 'amit.patel@example.com',
    phone: '+91 98765 43213',
    role: 'Supervisor',
    plant: 'Plant A - Mumbai',
    status: 'Active',
    lastLogin: '2025-02-10T06:15:00Z',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit',
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@example.com',
    phone: '+91 98765 43214',
    role: 'Operator',
    plant: 'Plant C - Chennai',
    status: 'Inactive',
    lastLogin: '2025-01-28T10:20:00Z',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha',
  },
  {
    id: '5',
    name: 'Vikram Singh',
    email: 'vikram.singh@example.com',
    phone: '+91 98765 43215',
    role: 'Technician',
    plant: 'Plant B - Delhi',
    status: 'Active',
    lastLogin: '2025-02-08T16:00:00Z',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
  },
];

export const plantsMockData = [
  {
    id: '1',
    name: 'Plant A - Mumbai',
    code: 'PLN-MUM-001',
    location: 'Mumbai, Maharashtra',
    capacity: '500 MW',
    type: 'Thermal',
    status: 'Operational',
    commissionedDate: '2018-05-15',
    manager: 'Rajesh Kumar',
    employees: 45,
    efficiency: '92%',
    lastMaintenance: '2025-01-20',
    nextMaintenance: '2025-03-15',
    description: 'Primary thermal power plant serving Mumbai region',
  },
  {
    id: '2',
    name: 'Plant B - Delhi',
    code: 'PLN-DEL-002',
    location: 'Delhi NCR',
    capacity: '350 MW',
    type: 'Solar',
    status: 'Operational',
    commissionedDate: '2020-03-10',
    manager: 'Priya Sharma',
    employees: 32,
    efficiency: '88%',
    lastMaintenance: '2025-02-01',
    nextMaintenance: '2025-04-10',
    description: 'Solar power plant with advanced photovoltaic technology',
  },
  {
    id: '3',
    name: 'Plant C - Chennai',
    code: 'PLN-CHE-003',
    location: 'Chennai, Tamil Nadu',
    capacity: '450 MW',
    type: 'Wind',
    status: 'Maintenance',
    commissionedDate: '2019-08-22',
    manager: 'Amit Patel',
    employees: 38,
    efficiency: '85%',
    lastMaintenance: '2025-02-08',
    nextMaintenance: '2025-02-15',
    description: 'Wind energy plant located in coastal Chennai region',
  },
  {
    id: '4',
    name: 'Plant D - Bangalore',
    code: 'PLN-BLR-004',
    location: 'Bangalore, Karnataka',
    capacity: '200 MW',
    type: 'Hydro',
    status: 'Operational',
    commissionedDate: '2017-11-05',
    manager: 'Vikram Singh',
    employees: 28,
    efficiency: '95%',
    lastMaintenance: '2025-01-10',
    nextMaintenance: '2025-05-20',
    description: 'Small hydroelectric plant near Bangalore',
  },
];

// User roles for dropdown/options
export const userRoles = [
  { value: 'admin', label: 'Admin' },
  { value: 'manager', label: 'Manager' },
  { value: 'supervisor', label: 'Supervisor' },
  { value: 'operator', label: 'Operator' },
  { value: 'technician', label: 'Technician' },
];

// Plant types for dropdown/options
export const plantTypes = [
  { value: 'thermal', label: 'Thermal' },
  { value: 'solar', label: 'Solar' },
  { value: 'wind', label: 'Wind' },
  { value: 'hydro', label: 'Hydro' },
  { value: 'nuclear', label: 'Nuclear' },
];

// Status options
export const statusOptions = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'operational', label: 'Operational' },
];
