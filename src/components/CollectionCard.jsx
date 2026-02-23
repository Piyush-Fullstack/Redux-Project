import React from 'react'
import { useDispatch } from 'react-redux';
import { removeCollection, removeToast } from '../redux/featues/collectionSlice';

const CollectionCard = ({item}) => {

    const dispatch = useDispatch()

    const removedfromCollection = (item) => {
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
    }

  return (
    <div className="w-[18vw] rounded-2xl overflow-hidden bg-white text-black shadow-md hover:shadow-xl transition duration-300">
 
        {/* MEDIA */}
        <a target='_blank' href={item.url} className="w-full h-56 bg-gray-200 overflow-hidden">
          {item.type === "photo" && (
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          )}
  
          {item.type === "video" && (
            <video
              src={item.src}
              autoPlay
              loop
              muted
              className="w-full h-full object-cover"
            />
          )}
  
          {item.type === "gif" && (
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          )}
         </a>
  
        {/* TITLE */}
        <div className="p-3 flex gap-2 justify-between items-center">
          <h1 className="text-sm font-semibold line-clamp-2">
            {item.title || "Untitled"}
          </h1>
          <button 
            onClick={()=>{
              removedfromCollection(item)
              
            }}
            className="active:scale-95 bg-indigo-600 text-white rounded px-3 py-1 cursor-pointer font-medium">Remove</button>
        </div>
  
      </div>
  )
}

export default CollectionCard