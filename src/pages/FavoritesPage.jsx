import React from 'react'
import { useFavoritesContext } from '../contexts/FavoritesContext'
import { Link } from 'react-router-dom'
const FavoritesPage = () => {

    const { favorites, remove } = useFavoritesContext()
    return (
        <div className='mx-auto max-w-3xl'>
            <h1 className='text-xl font-bold'>Favorites</h1>
            <p className='mt-1 text-sm text-slate-500'>즐겨찾기</p>
            <ul>

                {favorites.map((f, i) => (
                    <li key={i} className='bg-white p-5 '>
                        <div className='font-bold'>
                            {f.conts_name}
                        </div>

                        <p className='text-slate-500'>
                            도로명) {f.addr_new}<br/>
                            지번) {f.addr_old}
                        </p>
                        <Link to="/map" state={{ selectedSpot: f }}>지도에서 보기</Link>
                        <button onClick={() => remove(f)}>즐겨찾기 제거 </button>

                    </li>
                ))}
            </ul>
        </div>
    )
}

export default FavoritesPage