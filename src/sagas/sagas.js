import { takeLatest, debounce, retry, put, spawn, call, select } from "redux-saga/effects"
import { searchSkills } from "../api/api"
import { skillsFailed, skillsLoading, skillsRecived } from "../slices/skillsSlice"


function filterChangeSearchAction({ type, payload }) {
  return type === 'skills/changeSearch' && payload.search.trim() !== ""
}

function* handleChangeSearchSaga() {
  yield put(skillsLoading())
}

function* handleSearchSkillsSaga() {
  try {

    const search = yield select(state => state.skills.search);

    if (!search.trim()) {
      yield put(skillsRecived({ items: [] }));
      return;
    }

    const retryCount = 3
    const retryDelay = 1 * 1000;

    const data = yield retry(
      retryCount,
      retryDelay,
      searchSkills,
      search
    )


    yield put(skillsRecived({ items: data }))
  } catch (e) {
    yield put(skillsFailed({ error: e.message }))
  }
}

function* watchChangeSearchSaga() {
  yield debounce(300, filterChangeSearchAction, handleChangeSearchSaga)
}

function* watchSearchSkillsSaga() {
  yield takeLatest('skills/skillsLoading', handleSearchSkillsSaga)
}

export default function* saga() {
  yield spawn(watchChangeSearchSaga)
  yield spawn(watchSearchSkillsSaga)
}
