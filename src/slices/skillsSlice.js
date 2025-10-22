import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    loading: false,
    error: null,
    search: '',
}

const skillsSlice = createSlice({
    name: 'skills',
    initialState,
    reducers: {
        skillsLoading: (state) => {
            state.loading = true;
            state.error = null;
        },
        skillsRecived: (state, action) => {
            const { items } = action.payload;
            state.loading = false;
            state.error = null;
            state.items = items;
        },
        skillsFailed: (state, action) => {
            const { error } = action.payload;
            state.loading = false;
            state.error = error;
        },
        changeSearch: (state, action) => {
            const { search } = action.payload;
            state.search = search;
        }
    }
})

export const {
    skillsFailed,
    skillsLoading,
    skillsRecived,
    changeSearch,
} = skillsSlice.actions;

export default skillsSlice.reducer;