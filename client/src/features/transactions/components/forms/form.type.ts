import type { DateTime } from 'luxon';
import type {
  TransactionCategory,
  TransactionFrequency,
} from '../../../../object-types/transaction/transaction.enums';
import {
  TransactionTypeEnum,
  TransactionCategoryEnum,
} from '../../../../object-types/transaction/transaction.enums';

export type ExpenseFormValues = {
  name: string;
  amount: number;
  startDate: DateTime;
  endDate?: DateTime | null;
  category: TransactionCategory;
  frequency: TransactionFrequency;
};

export type ExpenseSubmitPayload = ExpenseFormValues & {
  type: typeof TransactionTypeEnum.EXPENSE;
};

export type IncomeFormValues = {
  name: string;
  amount: number;
  startDate: DateTime;
  endDate?: DateTime | null;
  frequency: TransactionFrequency;
};

export type IncomeSubmitPayload = IncomeFormValues & {
  type: typeof TransactionTypeEnum.INCOME;
  category: typeof TransactionCategoryEnum.NONE;
};

export type TransactionSubmitPayload =
  | ExpenseSubmitPayload
  | IncomeSubmitPayload;

export type TransactionFormValues = ExpenseFormValues | IncomeFormValues;
