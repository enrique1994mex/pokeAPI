import { useAppDispatch, useAppSelector } from "../redux/hooks"
import { setPage } from "../redux/pokemonSlice"

export function Pagination() {
  const dispatch = useAppDispatch()

  const { page } = useAppSelector((state) => state.pokemon)

  const nextPage = () => {
    dispatch(setPage(page + 1))
  }

  const prevPage = () => {
    if (page > 1) {
      dispatch(setPage(page - 1))
    }
  }

  return (
    <div className="flex justify-center gap-4 mt-6">
      <button
        onClick={prevPage}
        className="px-4 py-2 bg-gray-200 rounded"
      >
        Previous
      </button>

      <span className="font-bold">
        Page {page}
      </span>

      <button
        onClick={nextPage}
        className="px-4 py-2 bg-gray-200 rounded"
      >
        Next
      </button>
    </div>
  )
}