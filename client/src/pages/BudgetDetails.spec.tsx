import { MockedProvider } from '@apollo/client/testing/react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { DateProvider } from '../context/DateContext';
import { UPDATE_BUDGET } from '../graphql/mutations/UpdateBudget';
import { GET_BUDGET } from '../graphql/queries/GetBudget';
import { GET_MONTHLY_SUMMARY } from '../graphql/queries/GetMonthlySummary';
import { BudgetDetails } from './BudgetDetails';

const budget = {
  __typename: 'BudgetObject',
  id: 'budget-1',
  name: 'Monthly Budget',
};

const getBudgetMock = {
  request: { query: GET_BUDGET, variables: { where: { id: budget.id } } },
  result: { data: { budget } },
};

const getMonthlySummaryMock = {
  request: { query: GET_MONTHLY_SUMMARY, variables: () => true },
  result: {
    data: {
      monthlySummary: {
        __typename: 'MonthlySummaryObject',
        month: '2026-12-01',
        totalIncome: '0',
        totalExpense: '0',
        expenseTotalsByCategory: [],
        transactions: [],
      },
    },
  },
};

const updateBudgetErrorMock = {
  request: { query: UPDATE_BUDGET, variables: () => true },
  error: new Error('The server is down'),
};

const renderBudgetPage = () => {
  render(
    <MockedProvider
      mocks={[getBudgetMock, getMonthlySummaryMock, updateBudgetErrorMock]}
    >
      <MemoryRouter initialEntries={[`/budget/${budget.id}`]}>
        <DateProvider>
          <Routes>
            <Route path="/budget/:budgetId" element={<BudgetDetails />} />
          </Routes>
        </DateProvider>
      </MemoryRouter>
    </MockedProvider>,
  );
};

describe('BudgetDetails', () => {
  it('shows an error message and keeps what you typed when updating the budget fails', async () => {
    renderBudgetPage();
    await screen.findByRole('heading', { name: 'Monthly Budget' });

    fireEvent.click(screen.getByRole('button', { name: 'edit' }));
    const nameInput =
      await screen.findByLabelText<HTMLInputElement>('Budget Name');
    fireEvent.change(nameInput, { target: { value: 'Family Budget' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));

    await screen.findByText(
      'There was an error updating your budget. Try again.',
    );
    expect(nameInput.value).toBe('Family Budget');
  });
});
