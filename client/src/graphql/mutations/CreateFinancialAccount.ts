import { gql } from '@apollo/client';
import type { TypedDocumentNode } from '@apollo/client';
import type {
  FinancialAccountCreateInput,
  FinancialAccountObjectType,
} from '../../object-types/financial-account/financial-account.type';

type MutationReturnType = {
  createFinancialAccount: FinancialAccountObjectType;
};

type MutationVariables = {
  data: FinancialAccountCreateInput;
};

export const CREATE_FINANCIAL_ACCOUNT: TypedDocumentNode<
  MutationReturnType,
  MutationVariables
> = gql`
  mutation CreateFinancialAccount($data: FinancialAccountCreateInput!) {
    createFinancialAccount(data: $data) {
      id
      name
    }
  }
`;
