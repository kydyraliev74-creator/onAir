import { configureStore } from "@reduxjs/toolkit";
import { api } from "../api/Api"; // эми бир деңгээл жогору чыгабыз: ../

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    // кийин: auth: authReducer
  },
  middleware: (getDefault) => getDefault().concat(api.middleware),
});
