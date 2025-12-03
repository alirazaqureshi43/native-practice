import { useContext, useEffect, useState } from 'react';

import ExpensesOutput from '../components/ExpensesOutput/ExpensesOutput';
import { ExpensesContext } from '../store/expenses-context';
import { getDateMinusDays } from '../util/date';
import { fetchExpenses } from '../util/http';
import LoadingOverlay from '../components/UI/LoadingOverlay';
import ErrorOverlay from '../components/UI/ErrorOverlay';

function RecentExpenses() {
  const [isFetching, setIsFetching] = useState(true);
  const expensesCtx = useContext(ExpensesContext);
  const [error, setError] = useState();

  function errorHandler() {
    setError(null);
  }


  const recentExpenses = expensesCtx.expenses?.filter((expense) => {
    const today = new Date();
    const date7DaysAgo = getDateMinusDays(today, 7);

    return expense.date >= date7DaysAgo && expense.date <= today;
  });


  useEffect(() => {
    async function getExpenses() {
      try {
      setIsFetching(true);
        const expenses = await fetchExpenses();
        expensesCtx.setExpenses(expenses);
        setIsFetching(false);
      } catch (error) {
        setError('Could not fetch expenses!');
      }
    }
    getExpenses();
  }, []);

  if(error && !isFetching) {
    return <ErrorOverlay message={error} onConfirm={errorHandler} />;
  }

  return (
    <>
      {isFetching && <LoadingOverlay />}
      <ExpensesOutput
        expenses={recentExpenses}
        expensesPeriod="Last 7 Days"
        fallbackText="No expenses registered for the last 7 days."
      />
    </>
  );
}

export default RecentExpenses;
