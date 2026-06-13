import React, { useState } from 'react'
import MovieCard from './MovieCard';
import MovieDetails from './MovieDetails';
import SearchBar from './SearchBar';
import './Movie.css';

export default function Movie() 
{
const [shows, setShows] = useState([]);
const [selectedShow, setSelectedShow] = useState(null);

// search show
const searchShow = async (name) => {
  try {
    const res = await fetch(
      `https://api.tvmaze.com/search/shows?q=${name}`
    );

    if (!res.ok) {
      throw new Error("Failed to fetch data");
    }

    const data = await res.json();
    console.log(data); // Check response
    setShows(data);
  } catch (error) {
    console.error("Error:", error);
  }
};

// get full details
const getShowDetails = async (id) => {
const res = await fetch
(`https://api.tvmaze.com/shows/${id}`);
const data = await res.json();
setSelectedShow(data);
};

return (
<div className="App">
<h1> Movie / Series Search</h1>

<SearchBar searchShow={searchShow}/>

<div className="movie-container">
{shows.map((item) => (
<MovieCard
  key={item.show.id}
  show={item.show}
  getShowDetails={getShowDetails}
/>
))}

</div>

{selectedShow && (
<MovieDetails
show={selectedShow}
setSelectedShow={setSelectedShow}
/>
)}
</div>
);
}
