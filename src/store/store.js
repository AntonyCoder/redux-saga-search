import { configureStore } from "@reduxjs/toolkit"
import createSagaMiddleware from "redux-saga"
import skillsReducer from '../slices/skillsSlice'
import saga from "../sagas/sagas"

const sagaMiddleware = createSagaMiddleware()

const store = configureStore({
  reducer: {
    skills: skillsReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false
    }).concat(sagaMiddleware)
})

sagaMiddleware.run(saga);

export default store;
