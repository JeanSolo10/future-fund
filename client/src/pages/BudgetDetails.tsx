import { Button, Form, message } from 'antd';
import { Transactions } from '../features/transactions/Transactions';
import { useState } from 'react';
import { skipToken, useMutation, useQuery } from '@apollo/client/react';
import { CREATE_TRANSACTION } from '../graphql/mutations/CreateTransaction';
import { GET_MONTHLY_SUMMARY } from '../graphql/queries/GetMonthlySummary';
import { GET_CALENDAR_TRANSACTIONS } from '../graphql/queries/GetCalendarTransactions';
import { useNavigate, useParams } from 'react-router';
import { GET_BUDGET } from '../graphql/queries/GetBudget';
import { TransactionFormModal } from '../features/transactions/components/TransactionFormModal';
import { UPDATE_BUDGET } from '../graphql/mutations/UpdateBudget';
import type { BudgetUpdateInput } from '../object-types/budget/budget.type';
import { EditOutlined, PlusOutlined } from '@ant-design/icons';
import { EditBudgetModal } from '../features/budget/components/EditBudgetModal';

import '../styles/Budget.css';
import type { TransactionFormType } from '../features/transactions/types';
import type {
  TransactionFormValues,
  TransactionSubmitPayload,
} from '../features/transactions/components/forms/form.type';
import { toTransactionInput } from '../features/transactions/transactionHelper';
import { TransactionTypeEnum } from '../object-types/transaction/transaction.enums';

export const BudgetDetails: React.FC = () => {
  const [formType, setFormType] = useState<TransactionFormType>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [shouldDisplayAddIcon, setShouldDisplayAddIcon] = useState(true);

  const [form] = Form.useForm<TransactionFormValues>();
  const { budgetId } = useParams();
  const navigate = useNavigate();

  // queries
  const { data: budgetData } = useQuery(
    GET_BUDGET,
    budgetId ? { variables: { where: { id: budgetId } } } : skipToken,
  );

  // mutations
  const [createTransactionMutation] = useMutation(CREATE_TRANSACTION, {
    refetchQueries: [GET_MONTHLY_SUMMARY, GET_CALENDAR_TRANSACTIONS],
  });

  const [updateBudgetMutation, { loading: updatingBudget }] = useMutation(
    UPDATE_BUDGET,
    { refetchQueries: [GET_BUDGET] },
  );

  // handlers

  const handleFormTypeChange = (type: TransactionFormType) => {
    setFormType(type);
  };

  const handleFormClose = () => {
    setFormType(null);
    form.resetFields();
  };

  const handleCreateTransaction = async (payload: TransactionSubmitPayload) => {
    if (!budget?.id) {
      return;
    }

    await createTransactionMutation({
      variables: {
        data: {
          ...toTransactionInput(payload),
          budgetId: budget.id,
        },
      },
    });
    setFormType(null);
    form.resetFields();
  };

  const handleUpdateBudget = async (values: BudgetUpdateInput) => {
    if (!budget?.id) {
      return;
    }

    try {
      await updateBudgetMutation({
        variables: {
          where: { id: budget.id },
          data: { ...values },
        },
      });
    } catch {
      message.error('There was an error updating your budget. Try again.');
      return;
    }

    message.success('Budget updated successfully');
    setIsEditModalOpen(false);
  };

  const handleBackClick = () => {
    navigate('/');
  };

  const budget = budgetData?.budget;

  return (
    <div className="budget-details-page">
      {shouldDisplayAddIcon && (
        <div className="plus-button-container">
          <Button
            className="plus-button"
            type="primary"
            shape="circle"
            icon={<PlusOutlined />}
            onClick={() => handleFormTypeChange(TransactionTypeEnum.EXPENSE)}
          />
        </div>
      )}

      <div className="header-content">
        <div className="back-btn-container">
          <Button onClick={() => handleBackClick()}>Back</Button>
        </div>
        <h2>{budget?.name}</h2>
        <div className="edit-btn">
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => setIsEditModalOpen(true)}
          />
        </div>
      </div>

      <main className="page-content">
        <Transactions setShouldDisplayAddIcon={setShouldDisplayAddIcon} />
      </main>

      <TransactionFormModal
        form={form}
        formType={formType}
        onCancel={handleFormClose}
        onFormSubmit={handleCreateTransaction}
      />

      <EditBudgetModal
        open={isEditModalOpen}
        onCancel={() => setIsEditModalOpen(false)}
        onUpdate={handleUpdateBudget}
        initialValues={budget ?? undefined}
        loading={updatingBudget}
      />
    </div>
  );
};
