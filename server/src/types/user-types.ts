import { IUser } from '../models/User';

// User signup request type
export interface SignupRequest {
  username: string;
  email: string;
  password: string;
  name?: string;
}

// User signin request type
export interface SigninRequest {
  email: string;
  password: string;
}

// Auth response type (returned after signup/signin)
export interface AuthResponse {
  user: {
    _id: string;
    username: string;
    email: string;
    name?: string;
  };
  token?: string; // JWT token if using JWT authentication
}

// User response type (without password)
export interface UserResponse {
  _id: string;
  username: string;
  email: string;
  name?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Type for user document without password (for safe responses)
export type SafeUser = Omit<IUser, 'password'>;

// User update request type
export interface UpdateUserRequest {
  username?: string;
  email?: string;
  name?: string;
}
