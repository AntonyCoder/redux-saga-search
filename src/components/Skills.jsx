import { useSelector, useDispatch } from "react-redux";
import { changeSearch, skillsRecived } from "../slices/skillsSlice";

export default function Skills() {
  const { items, loading, error, search } = useSelector(
    (state) => state.skills
  );
  const dispatch = useDispatch();

  const handleSearch = (evt) => {
    const { value } = evt.target;

    if (value.trim() === '' && items.length > 0) {
      dispatch(skillsRecived({ items: [] }));
    }

    dispatch(changeSearch({ search: value }));
  }

  const hasQuery = search.trim() !== "";
  const hasResults = items.length > 0;

  return (
    <main>
      <div>
        <input type="search" value={search} onChange={handleSearch} />
      </div>
      {!hasQuery && <div>Type something to search</div>}

      {hasQuery && loading && <div>searching...</div>}

      {hasQuery && error && (
        <div>Error occurred: {error}</div>
      )}

      {hasQuery && !loading && !error && hasResults && (
        <ul>
          {items.map((o) => (
            <li key={o.id}>{o.name}</li>
          ))}
        </ul>
      )}

    </main>
  );
}
