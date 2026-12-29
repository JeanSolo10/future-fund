import { skipToken, useMutation, useQuery } from '@apollo/client/react';
import { useNavigate, useParams } from 'react-router-dom';
import { GET_FINANCIAL_ACCOUNT } from '../graphql/queries/GetFinancialAccount';
import { GET_FINANCIAL_ACCOUNTS } from '../graphql/queries/GetFinancialAccounts';
import { useState } from 'react';
import Decimal from 'decimal.js';
import { Button, message } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { EditFinancialAccountModal } from '../features/financial-account/components/EditFinancialAccountModal';
import type { EditAccountFormValues } from '../features/financial-account/components/form.type';
import { UPDATE_FINANCIAL_ACCOUNT } from '../graphql/mutations/UpdateFinancialAccount';
import { DELETE_FINANCIAL_ACCOUNT } from '../graphql/mutations/DeleteFinancialAccount';

import '../styles/FinancialAccount.css';

export const FinancialAccountDetails: React.FC = () => {
  const { financialAccountId } = useParams();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const navigate = useNavigate();

  // queries
  const { data: financialAccountData } = useQuery(
    GET_FINANCIAL_ACCOUNT,
    financialAccountId
      ? { variables: { where: { id: financialAccountId } } }
      : skipToken,
  );

  // mutations
  const [
    updateFinancialAccountMutation,
    { loading: updatingFinancialAccount },
  ] = useMutation(UPDATE_FINANCIAL_ACCOUNT, {
    refetchQueries: [GET_FINANCIAL_ACCOUNT],
  });

  const [deleteFinancialAccount, { loading: deletingFinancialAccount }] =
    useMutation(DELETE_FINANCIAL_ACCOUNT);

  // handlers
  const handleUpdateAccount = async (values: EditAccountFormValues) => {
    if (!financialAccount?.id) {
      return;
    }

    try {
      await updateFinancialAccountMutation({
        variables: {
          where: { id: financialAccount.id },
          data: {
            name: values.name,
            type: values.type,
            balance:
              typeof values.balance === 'number'
                ? new Decimal(values.balance)
                : null,
          },
        },
      });
    } catch {
      message.error('There was an error updating your account. Try again.');
      return;
    }

    message.success('Account updated successfully');
    setIsEditModalOpen(false);
  };

  const handleDeleteFinancialAccount = async () => {
    if (!financialAccount?.id) {
      return;
    }

    await deleteFinancialAccount({
      variables: {
        where: { id: financialAccount?.id },
      },
      refetchQueries: [
        {
          query: GET_FINANCIAL_ACCOUNTS,
          variables: { where: { userId: financialAccount.userId } },
        },
      ],
      awaitRefetchQueries: true,
    });

    message.success('Account deleted');
    setIsEditModalOpen(false);
    navigate('/');
  };

  const handleBackClick = () => {
    navigate('/');
  };

  const financialAccount = financialAccountData?.financialAccount;

  return (
    <div className="financial-details-page">
      <nav className="back-btn-container">
        <Button onClick={() => handleBackClick()}>Back</Button>
      </nav>
      <header className="header-content">
        <h2>{financialAccount?.name}</h2>
        <Button
          type="text"
          icon={<EditOutlined />}
          onClick={() => setIsEditModalOpen(true)}
        />
      </header>

      <main className="page-content">
        <h3>Available balance</h3>
        <p>
          {financialAccount?.balance
            ? `${new Decimal(financialAccount?.balance).toDP(2).toString()}$`
            : null}
        </p>
      </main>

      <EditFinancialAccountModal
        open={isEditModalOpen}
        onCancel={() => setIsEditModalOpen(false)}
        onUpdate={handleUpdateAccount}
        onDelete={handleDeleteFinancialAccount}
        initialValues={financialAccount ?? undefined}
        loading={updatingFinancialAccount || deletingFinancialAccount}
      />
    </div>
  );
};
