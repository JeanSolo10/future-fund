import { MockedProvider } from '@apollo/client/testing/react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { UPDATE_FINANCIAL_ACCOUNT } from '../graphql/mutations/UpdateFinancialAccount';
import { GET_FINANCIAL_ACCOUNT } from '../graphql/queries/GetFinancialAccount';
import { FinancialAccountDetails } from './FinancialAccountDetails';

const financialAccount = {
  __typename: 'FinancialAccountObject',
  id: 'account-1',
  name: 'Checking',
  balance: '500',
  type: 'BANK',
  userId: 'user-1',
};

const getFinancialAccountMock = {
  request: {
    query: GET_FINANCIAL_ACCOUNT,
    variables: { where: { id: financialAccount.id } },
  },
  result: { data: { financialAccount } },
};

const updateFinancialAccountErrorMock = {
  request: { query: UPDATE_FINANCIAL_ACCOUNT, variables: () => true },
  error: new Error('The server is down'),
};

const renderFinancialAccountPage = () => {
  render(
    <MockedProvider
      mocks={[getFinancialAccountMock, updateFinancialAccountErrorMock]}
    >
      <MemoryRouter
        initialEntries={[`/financialAccount/${financialAccount.id}`]}
      >
        <Routes>
          <Route
            path="/financialAccount/:financialAccountId"
            element={<FinancialAccountDetails />}
          />
        </Routes>
      </MemoryRouter>
    </MockedProvider>,
  );
};

describe('FinancialAccountDetails', () => {
  it('shows an error message and keeps what you typed when updating the account fails', async () => {
    renderFinancialAccountPage();
    await screen.findByRole('heading', { name: 'Checking' });

    fireEvent.click(screen.getByRole('button', { name: 'edit' }));
    const nameInput = await screen.findByLabelText<HTMLInputElement>('Name');
    fireEvent.change(nameInput, { target: { value: 'Main Checking' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));

    await screen.findByText(
      'There was an error updating your account. Try again.',
    );
    expect(nameInput.value).toBe('Main Checking');
  });
});
