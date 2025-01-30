import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "globalNotifications",
  initialState: [],
  reducers: {
    addNotification: (state, actions) => {
      state.push(actions.payload);
    },
  },
});

export const { addNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
