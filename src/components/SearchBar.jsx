import React, { useState } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { setQuery } from '../redux/featues/searchSlice';

const SearchBar = () => {

    const [text, settext] = useState('')

    const dispatch = useDispatch();

    const submitHandler = (e) => {
        e.preventDefault()
        dispatch(setQuery(text))
        settext('')
    }

  return (
    <div>
        <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='bg-(--c2) flex py-10 px-2 gap-10'>
            <input 
                required
                className='w-full border-2 p-2 text-lg rounded-md outline-none'
                onChange={(e)=>{
                    settext(e.target.value)
                }}
                value={text}
                type="text" 
                placeholder='Search...'/>
            <button className='rounded cursor-pointer border-2 px-4 text-lg active:scale-95'>Search</button>
        </form>
    </div>
  )
}

export default SearchBar