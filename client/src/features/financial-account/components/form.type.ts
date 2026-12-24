import type { AccountType } from '../../../object-types/financial-account/financial-account.type';

export type EditAccountFormValues = {
  name: string;
  type: AccountType;
  balance?: number | null;
};
