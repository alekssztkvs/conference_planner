import { createSlice } from "@reduxjs/toolkit";

export const avSlice = createSlice({
  name: "av",
  initialState: [
    {
      img : "https://cdn.pixabay.com/photo/2022/02/20/02/29/projector-7023604_960_720.jpg",
      name: "Projectors",
      cost: 200,
      quantity: 0,
    },
    {
      img:"https://cdn.pixabay.com/photo/2019/04/07/09/41/speakers-4109274_960_720.jpg",
      name:"Speaker",
      cost: 35,
      quantity: 0,
    },
    {
      img: "https://cdn.pixabay.com/photo/2016/03/16/21/23/microphone-1261793_960_720.jpg",
      name: "Microphones",
      cost: 45,
      quantity: 0,
    },
    {
      img: "https://cdn.pixabay.com/photo/2017/10/30/19/24/whiteboard-2903269_960_720.png",
      name: "Whiteboards",
      cost: 80,
      quantity: 0,
    },
    {
      img: "https://cdn.pixabay.com/photo/2017/12/27/22/04/welcome-to-3043960_960_720.jpg",
      name: "Signage",
      cost: 80,
      quantity: 0,
    },
    
  ],


  reducers: {
    incrementAvQuantity: (state, action) => {
      const item = state[action.payload];
      if (item) {
        item.quantity++;
      }
    },
    decrementAvQuantity: (state, action) => {
     const item= state[action.payload];
     if(item && item.quanity > 0) {
        item.quantity--;
     }
    },
  },
});

export const { incrementAvQuantity, decrementAvQuantity } = avSlice.actions;

export default avSlice.reducer;
