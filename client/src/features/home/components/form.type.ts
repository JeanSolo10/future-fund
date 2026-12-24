import type { AccountType } from '../../../object-types/financial-account/financial-account.type';

export type CreateBudgetFormValues = {
  name: string;
};

export type CreateAccountFormValues = {
  name: string;
  type: AccountType;
  balance?: number | null;
};
