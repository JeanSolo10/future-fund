export type BudgetObjectType = {
  __typename: 'BudgetObject';
  id: string;
  name: string;
};

export type BudgetWhereUniqueInput = {
  id: string;
};

export type BudgetCreateInput = {
  name: string;
  userId: string;
};

export type BudgetUpdateInput = {
  name?: string;
};
