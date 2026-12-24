import { useMutation, useQuery, skipToken } from '@apollo/client/react';
import { GET_FINANCIAL_ACCOUNTS } from '../graphql/queries/GetFinancialAccounts.ts';
import { useUserContext } from '../context/UserContext.tsx';
import { BudgetCard } from '../features/budget/BudgetCard.tsx';
import { FinancialAccounts } from '../features/financial-account/FinancialAccountsList.tsx';
import { APP_NAME } from '../common/enum.ts';
import { useState } from 'react';
import { CREATE_FINANCIAL_ACCOUNT } from '../graphql/mutations/CreateFinancialAccount.ts';
import { Button, Form } from 'antd';
import Decimal from 'decimal.js';
import '../styles/Home.css';
import { CreateAccountFormModal } from '../features/home/components/CreateAccountFormModal.tsx';
import { CreateBudgetFormModal } from '../features/home/components/CreateBudgetFormModal.tsx';
import { CREATE_BUDGET } from '../graphql/mutations/CreateBudget.ts';
import { GET_CURRENT_USER } from '../graphql/queries/GetCurrentUser.ts';
import type {
  CreateAccountFormValues,
  CreateBudgetFormValues,
} from '../features/home/components/form.type.ts';

export const Home: React.FC = () => {
  const [createAccountForm] = Form.useForm<CreateAccountFormValues>();
  const [createBudgetForm] = Form.useForm<CreateBudgetFormValues>();
  const [openCreateAccountForm, setOpenCreateAccountForm] = useState(false);
  const [openCreateBudgetForm, setOpenCreateBudgetForm] = useState(false);

  const { user } = useUserContext();

  const { data: financialAccountsData } = useQuery(
    GET_FINANCIAL_ACCOUNTS,
    user?.id ? { variables: { where: { userId: user.id } } } : skipToken,
  );

  const [createFinancialAccount] = useMutation(CREATE_FINANCIAL_ACCOUNT);
  const [createBudget] = useMutation(CREATE_BUDGET);

  const handleCreateFinancialAccount = (values: CreateAccountFormValues) => {
    if (!user) {
      return;
    }

    createFinancialAccount({
      variables: {
        data: {
          name: values.name,
          type: values.type,
          balance:
            typeof values.balance === 'number'
              ? new Decimal(values.balance)
              : undefined,
          userId: user.id,
        },
      },
      onCompleted: () => {
        setOpenCreateAccountForm(false);
      },
      refetchQueries: [GET_FINANCIAL_ACCOUNTS],
    });
  };

  const handleCreateBudget = (values: CreateBudgetFormValues) => {
    if (!user) {
      return;
    }

    createBudget({
      variables: {
        data: { name: values.name, userId: user.id },
      },
      onCompleted: () => {
        setOpenCreateBudgetForm(false);
      },
      refetchQueries: [GET_CURRENT_USER],
    });
  };

  const getWelcomeMessage = (userName?: string): string => {
    let initialMessage = 'Greetings';

    if (userName) {
      initialMessage = initialMessage.concat(', ', userName);
    }

    return initialMessage.concat('!');
  };

  const handleCreateBudgetClick = () => {
    setOpenCreateBudgetForm(true);
  };

  if (!user) {
    return null;
  }

  return (
    <>
      <div className="main-screen-content">
        <h1>{APP_NAME}</h1>
        <h2>{getWelcomeMessage(user?.name)}</h2>

        <BudgetCard
          budget={user.budget}
          onCreateBudgetClick={handleCreateBudgetClick}
        />

        <div className="section-header">
          <h2>Accounts</h2>
          <Button onClick={() => setOpenCreateAccountForm(true)}>
            Add New Account
          </Button>
        </div>

        <FinancialAccounts
          financialAccounts={
            financialAccountsData?.financialFinancialAccounts ?? []
          }
        />

        <CreateAccountFormModal
          form={createAccountForm}
          openForm={openCreateAccountForm}
          onFormSubmit={handleCreateFinancialAccount}
          setOpenForm={setOpenCreateAccountForm}
        />

        <CreateBudgetFormModal
          form={createBudgetForm}
          openForm={openCreateBudgetForm}
          onFormSubmit={handleCreateBudget}
          setOpenForm={setOpenCreateBudgetForm}
        />
      </div>
    </>
  );
};
