import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Example async thunk (simulated fetch)
export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async (_, thunkAPI) => {
    // replace with real API call: return await fetch(...).then(r=>r.json())
    const res = await new Promise((res) =>
      setTimeout(() => res([{ id: 1, text: 'Learn RTK', done: false }]), 500)
    );
    return res;
  }
);

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    addTodo: (state, action) => {
      // Immer allows us to 'mutate' state
      state.items.push(action.payload);
    },
    toggleTodo: (state, action) => {
      const t = state.items.find((i) => i.id === action.payload);
      if (t) t.done = !t.done;
    },
    removeTodo: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clearTodos: (state) => {
      state.items = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { addTodo, toggleTodo, removeTodo, clearTodos } = todosSlice.actions;
export default todosSlice.reducer;