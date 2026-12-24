import type { BudgetObjectType } from '../budget/budget.type';

export type UserObjectType = {
  __typename: 'UserObject';
  id: string;
  name: string;
  budget: BudgetObjectType | null;
};

export type UserWhereUniqueInput = {
  id: string;
};

export type UsersWhereInput = {
  name?: string;
};

export type UserCreateInput = {
  name: string;
  budget: {
    name: string;
  };
};
