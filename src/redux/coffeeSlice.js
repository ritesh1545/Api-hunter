import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

export const fetchCoffee = createAsyncThunk(
  "coffee/fetchCoffee",
  async (sort) => {
    let url = "https://dbioz2ek0e.execute-api.ap-south-1.amazonaws.com/mockapi/get-coffee"

    if (sort) {
      url += `?sort=${sort}&order=asc`
    }

    const res = await axios.get(url)
    return res.data.data
  }
)

const coffeeSlice = createSlice({
  name: "coffee",
  initialState: {
    data: [],
    loading: false,
    error: false
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoffee.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchCoffee.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(fetchCoffee.rejected, (state) => {
        state.loading = false
        state.error = true
      })
  }
})

export default coffeeSlice.reducer