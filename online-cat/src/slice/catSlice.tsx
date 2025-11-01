import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type CatState = {
    name: string;
    hunger: number;
    mood: number;
    coins: number;
}

const initialState: CatState = { name: '나비', hunger: 20, mood: 80, coins: 3 }

const CatSlice = createSlice({
    name: '나비',
    initialState,
    reducers: {
        setName(state, action: PayloadAction<string>){
            state.name = action.payload || '나비'
        },

        feed(state){
            if(state.coins >= 1){
                state.coins -= 1;
                state.hunger = Math.max(0, state.hunger - 15)
            }
        },

        play(state){
            state.mood = Math.min(100, state.mood + 12)
            state.coins += 1
        },

        tick(state){
            state.hunger = Math.min(100, state.hunger + 5)
            if(state.hunger >= 80) state.mood = Math.max(0, state.mood -5)
        }
    }
})

export const { setName, feed, play, tick } = CatSlice.actions;
export default CatSlice.reducer
