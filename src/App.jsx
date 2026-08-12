import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import "./App.css";
import { useEffect, useState } from 'react';
import PokemonCard from './PokemonCard';

function App(){
    const [pokemons,setPokemons] = useState([]);
    const [search, setSearch] = useState("");
    useEffect(()=>{
        fetch("https://pokeapi.co/api/v2/pokemon?limit=100")
        .then((res) => res.json())
        .then((data)=> {
            const promises = data.results.map((pokemon) =>
                fetch(pokemon.url).then((res) => res.json())
        );
        Promise.all(promises).then((details) =>{
            setPokemons(details)
        });
    });
    }, []);
    const filteredPokemons = pokemons.filter((pokemon)=>
    pokemon.name.toLowerCase().startsWith(search.toLocaleLowerCase())
);

    return (
        <div>
             <div className='header'>
            <h1>Pokédex</h1>
            <input type="text" 
            placeholder='Tapez le nom du pokemon...'
            value={search}
            onChange={(e)=>setSearch(e.target.value)} />
                </div>
            <ul>
                {filteredPokemons.map((pokemon)=>(
                    <PokemonCard key = {pokemon.id} pokemon = {pokemon}/>
                ))}
            </ul>
    </div>
    );
}

export default App;