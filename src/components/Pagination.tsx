import { useAppDispatch, useAppSelector } from "../redux/hooks"
import { setPage } from "../redux/pokemonSlice"

export function Pagination() {
  const dispatch = useAppDispatch()

  const { page, limit, total } = useAppSelector((state) => state.pokemon)
  
  const totalPages = Math.ceil(total / limit)

  const windowSize = 10

  const half = Math.floor(windowSize / 2)

  let startPage = page - half
  let endPage = page + half

  if (startPage < 1) {
    startPage = 1
    endPage = Math.min(windowSize, totalPages)
  }

  if (endPage > totalPages) {
    endPage = totalPages
    startPage = Math.max(totalPages - windowSize + 1, 1)
  }

  const pages = []

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i)
  }
  console.log(pages)

  return (
    <div className="flex justify-end flex-wrap mt-6">

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => dispatch(setPage(p))}
          className={`px-3 py-2 rounded border 
            ${p === page 
              ? "bg-blue-500 text-white border-blue-500" 
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
        >
          {p}
        </button>
      ))}

    </div>
  )
}