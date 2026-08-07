import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import "./App.css";
import { useEffect, useState } from 'react';
import PokemonCard from './PokemonCard';

function App() {
 const [pokemons, setPokemons] = useState([]);
 useEffect (()=>{
  const fetchPokemons = async ()=> {
    let data = [];
    for(let i = 1; i<=100; i++){
      const res = await fetch (`https://pokeapi.co/api/v2/pokemon/${i}`);
      const pokemon = await res.json();
      data.push(pokemon);
    }
    setPokemons(data);
    console.log(data);
  };
  fetchPokemons();
 }, []);
 return (<div style = {{padding: "20px"}}> Pokédex
 <div style = {{display: "flex", flexWrap: "wrap"}}>
  {pokemons.map((pokemon)=>(
    <PokemonCard key = {pokemon.id}
    pokemon = {pokemon}/>
  ))}

 </div>
 </div>
 );
}

export default App
