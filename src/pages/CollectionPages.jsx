import React from 'react'
import { useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'

const CollectionPages = () => {

  const collection = useSelector(state => state.collection.items)

  return (
    <div className='flex justify-between w-full flex-wrap gap-6 px-10' >
        {collection.map((item,idx)=>{
          return <div key={idx}>
              <CollectionCard item = {item}></CollectionCard>
          </div>
        })}
    </div>
  )
}

export default CollectionPages