import React from 'react'
import { useFavoritesContext } from '../contexts/FavoritesContext'
import { Link } from 'react-router-dom'
const FavoritesPage = () => {

    const { favorites, remove } = useFavoritesContext()
    return (
        <div className='mx-auto max-w-6xl'>
            <h1 className='text-xl font-bold'>Favorites</h1>
            <p className='mt-1 text-sm text-slate-500'>총{}개의 즐겨찾기</p>
            <ul className='grid grid-cols-2 grid-rows-1 gap-10 mt-'>

                {favorites.map((f, i) => (
                    <li key={i} className='bg-white p-5 '>
                        <div className='font-bold mt-1'>
                            {f.conts_name}
                        </div>

                        <p className='text-slate-500 mt-1 text-xs'>
                            도로명) {f.addr_new}
                            </p>
                            <p className='text-slate-500 mt-1 text-xs'>
                            지번) {f.addr_old}
                        </p>
                        <Link to="/map" state={{ selectedSpot: f }} className=  'flex content bg-gray-200 text-gray-500 mt-8  justify-center p-2 '>지도에서 보기 ➡️</Link>
                        <button onClick={() => remove(f)} className='relative left-120 bottom-30 cursor-pointer'>❤</button>

                    </li>
                ))}
            </ul>
        </div>
    )
}

export default FavoritesPage