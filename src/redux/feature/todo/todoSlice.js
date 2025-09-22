import { createSlice } from "@reduxjs/toolkit";

const loadFromLocalStorage = () => {
  const todos = localStorage.getItem("todos");
  return todos ? JSON.parse(todos) : [];
};

const saveToLocalStorage = (todos) => {
  localStorage.setItem("todos", JSON.stringify(todos));
};


const todoSlice = createSlice({
  name: "todo",
  initialState: {
    items: loadFromLocalStorage(),
  },
  reducers: {
    addTodo: (state, action) => {
      console.log(action, "action");
      state.items.push(action.payload);
      saveToLocalStorage(state.items);
    },
    removeTodo: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((item) => item.id !== id);
      saveToLocalStorage(state.items);
    },
    toggleTodo: (state, action) => {
      const todos = state.items.find((t) => t.id === action.payload);
      if (todos) {
        todos.completed = !todos.completed;
      }
      saveToLocalStorage(state.items);
    },
  },
});
export const { addTodo, removeTodo, toggleTodo } = todoSlice.actions;
export default todoSlice.reducer;
