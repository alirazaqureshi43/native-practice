import axios from "axios";

const API_URL = 'https://rn-course-c6ed2-default-rtdb.firebaseio.com/';
export async function storeExpense(expenseData) {
  const response = await axios.post(API_URL + '/expenses.json',
    expenseData
  );
  const id = response.data.name;
  return id;
}

export async function fetchExpenses() {
  const response = await axios.get(API_URL + '/expenses.json');
  const expenses = [];
  for (const key in response.data) {
    expenses.push({
      id: key,
      amount: response.data[key].amount,
      date: new Date(response.data[key].date),
      description: response.data[key].description,
    });
  }
  return expenses;
}

export async function updateExpense(id, expenseData) {
  await axios.put(API_URL + '/expenses/' + id + '.json', expenseData);
}

export async function deleteExpense(id) {
  await axios.delete(API_URL + '/expenses/' + id + '.json');
}