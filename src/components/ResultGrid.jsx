import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchgifs, fetchphotos, fetchvideos } from '../api/mediaApi'
import { setActiveTabs, setError, setLoading, setQuery, setResults } from '../redux/featues/searchSlice'
import ResultCard from './ResultCard'


const ResultGrid = () => {

    const dispatch = useDispatch()
    const { query, activeTabs, results, loading, error } = useSelector((store)=>store.search)

    useEffect(function(){
        if (!query) return
        const getData = async () => {
            try {
                dispatch(setLoading())
                let data = []
                if(activeTabs === 'photos'){
                    let response = await fetchphotos(query)
                    data = response.results.map((item)=>({
                        id:item.id,
                        type:'photo',
                        title:item.alt_description,
                        thumbnail:item.urls.small,
                        src:item.urls.full,
                        url:item.links.html
                    }))
                }
                    if(activeTabs === 'videos'){
                        let response = await fetchvideos(query)
                        data = response.videos.map((item)=>({
                            id:item.id,
                            type:'video',
                            title:item.user.name || 'video',
                            thumbnail:item.image,
                            src:item.video_files[0].link,
                            url:item.url
                        }))
                }
                    if(activeTabs === 'gifs'){
                        let response = await fetchgifs(query)
                        data = response.data.map((item)=>({
                            item:item.id,
                            type:'gif',
                            title:item.title,
                            thumbnail:item.images.original.url,
                            src:item.images.original.url,
                            url:item.url
                        }))
                }
                dispatch(setResults(data))
            } catch (error) {
                dispatch(setError(err))
            }
            
    }
        getData()
    }, [query, activeTabs])

    if (error) return <h1>Error</h1>
    if (loading) return <h1>Loading...</h1>
  return (
    <div className='flex justify-between w-full flex-wrap gap-6 px-10'>
        {results.map((item,idx)=>{
            return <div
                    key={idx}>
                    
                        <ResultCard item={item}></ResultCard>
                    
                
            </div>
        })}
    </div>
  )
}

export default ResultGrid