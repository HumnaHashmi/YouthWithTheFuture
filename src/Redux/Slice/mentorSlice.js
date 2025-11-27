import { createSlice } from "@reduxjs/toolkit";

const initialState ={
    requestMentorIds:[],
}

const mentorSlice=createSlice({
    name:"mentors",
    initialState,
    reducers:{
        requestMentor:(state,action)=>{
            const mentorId=action.payload;
            if(!state.requestMentorIds.includes(mentorId)){
                state.requestMentorIds.push(mentorId);
            }

        }
    }

})

export const {requestMentor}=mentorSlice.actions;
export default mentorSlice.reducer;
