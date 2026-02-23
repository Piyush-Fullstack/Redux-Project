import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/featues/searchSlice';

const Tabs = () => {

    const dispatch = useDispatch();

    const activeTab = useSelector((state)=>state.search.activeTabs)
    
    const tabs = ['photos','videos','gifs']

  return (
    <div className='flex gap-10 p-3'>
        {tabs.map(function(elem,idx) {
            return <button 
                        onClick={()=>{
                            dispatch(setActiveTabs(elem))
                        }}
                        className={`${(activeTab==elem?'bg-blue-500':'bg-gray-600')} transition cursor-pointer active:scale-90 px-5 py-2 rounded uppercase`}
                        key={idx}>
                            {elem}
                            </button>
        })}
    </div>
  )
}

export default Tabs