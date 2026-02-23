import React from 'react'
import SearchBar from '../components/SearchBar';
import Tabs from '../components/Tabs';
import ResultGrid from '../components/ResultGrid';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';


const Home = () => {

    const { query } = useSelector((store)=>store.search)

  return (
    <div>
        
        <SearchBar></SearchBar>
         {query != '' ? <div>
            <Tabs></Tabs>
            <ResultGrid></ResultGrid>     
         </div> : ''}    
    </div>
  )
}

export default Home