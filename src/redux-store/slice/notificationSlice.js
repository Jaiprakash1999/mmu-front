import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "globalNotifications",
  initialState: { unreadCount: 0, messages: [] },
  reducers: {
    addNotification: (state, action) => {
      console.log("state : ", state, "actions : ", action);
      console.log("Before adding notification:", state.unreadCount);
      state.unreadCount += 1;
      state.messages.push(action.payload);
      console.log("After adding notification:", state.unreadCount);
    },
    clearNotifications: (state) => {
      state.unreadCount = 0;
      state.messages = [];
    },
  },
});

export const { addNotification, clearNotifications } =
  notificationSlice.actions;

export default notificationSlice.reducer;
