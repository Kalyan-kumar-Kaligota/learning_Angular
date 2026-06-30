import { SignupForm } from './types.d';


export type SignupForm = {
  name: string;
  empCode: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type LoginRequest = {
  loginId: string;
  password: string;
};

export type LoginResponse = {
  message: string;
};

// export type LoginResponse = {
//   token: string;
//   message: string;
// };

export type Employee = {
  empId?: number;
  empCode: string;
  name: string;
  email: string;
  password: string;
  designation: string;
  domain: string;
};

export type FormFieldType = {
  key: string;
  label: string;
  type: string;
  icon: String;
  hide?: boolean;
};

export type FormFieldConfigs = FormFieldType[];
