export type UserRole = "user" | "admin";

export type User = {
  _id: string;
  nombre: string;
  cc: string;
  email: string;
  role: UserRole;
};

export type UserFormData = {
  nombre: string;
  cc: string;
  email: string;
  password: string;
  role: UserRole;
};

export type SessionUser = {
  nombre: string;
  email: string;
  role: UserRole;
};
