import { FormFieldConfigs } from '../types';

export const SIGNUP_FORM_FIELDS: FormFieldConfigs = [
  {
    key: 'name',
    label: 'User Name',
    type: 'text',
    icon: 'person'
  },
  {
    key: 'empCode',
    label: 'Employee Code',
    type: 'text',
    icon: 'badge'
  },
  {
    key: 'email',
    label: 'Email Address',
    type: 'email',
    icon: 'mail'
  },
  {
    key: 'password',
    label: 'Password',
    type: 'password',
    icon: 'lock',
    hide: true
  },
  {
    key: 'confirmPassword',
    label: 'Confirm Password',
    type: 'password',
    icon: 'lock',
    hide: true
  }
];


export const SIGNIn_FORM_FIELDS: FormFieldConfigs = [
  {
    key: 'loginId',
    label: 'Email / Employee Code / Name',
    type: 'text',
    icon: 'person'
  },
  {
    key: 'password',
    label: 'Password',
    type: 'password',
    icon: 'lock',
    hide: true
  },
];
