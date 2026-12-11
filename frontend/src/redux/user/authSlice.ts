import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { authAPI } from "./authAPI";

interface AuthState {
  isAuthenticated: boolean;
  user: {
    email: string;
  } | null;
  signupEmail: string;
  authTrigger: number;
  // True until the first "am I logged in?" request has answered.
  isCheckingSession: boolean;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  signupEmail: "",
  authTrigger: Date.now(),
  isCheckingSession: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ email: string }>) => {
      state.isAuthenticated = true;
      state.isCheckingSession = false;
      state.user = { email: action.payload.email };
      state.authTrigger = Date.now();
    },
    // Called during signup step 1 (after sending OTP)
    setSignupEmail: (state, action: PayloadAction<string>) => {
      state.signupEmail = action.payload;
    },
    // Clear after signup is done or user cancels
    clearSignupState: (state) => {
      state.signupEmail = "";
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.authTrigger = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(authAPI.endpoints.getMe.matchFulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.isCheckingSession = false;
        state.user = { email: action.payload.email };
        state.authTrigger = Date.now();
      })
      .addMatcher(authAPI.endpoints.getMe.matchRejected, (state, action) => {
        // "condition" means a duplicate request was skipped, not that it failed.
        if (!action.meta.condition) state.isCheckingSession = false;
      });
  },
});

export const { setCredentials, logout, setSignupEmail, clearSignupState } =
  authSlice.actions;
export default authSlice.reducer;
