import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: []
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.list.push({
        id: Date.now(),
        title: action.payload,
        completed: false
      });
    },
    toggleStatus: (state, action) => {
      const todo = state.list.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    deleteTask: (state, action) => {
      state.list = state.list.filter(t => t.id !== action.payload);
    }
  }
});

export const { addTask, toggleStatus, deleteTask } = todosSlice.actions;
export default todosSlice.reducer;
