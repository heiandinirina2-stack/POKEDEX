
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
}

interface PokemonResult {
  name: string;
  url: string;
}

export default function Page() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=100")
      .then((res) => res.json())
      .then((data: { results: PokemonResult[] }) => {
        const promises = data.results.map((pokemon) =>
          fetch(pokemon.url).then((res) => res.json())
        );

        Promise.all(promises).then((details: Pokemon[]) => {
          setPokemons(details);
        });
      });
  }, []);

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().startsWith(search.toLowerCase())
  );

  return (
    <div>
      <div className="header">
        <h1>Pokédex</h1>

        <input
          type="text"
          placeholder="Tapez le nom du pokemon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <ul>
        {filteredPokemons.map((pokemon) => {
          const formattedId = String(pokemon.id).padStart(3, "0");

          return (
            <li key={pokemon.id}>
              <p>{formattedId}</p>

              <Image
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
                width={100}
                height={100}
                unoptimized
              />

              <p>{pokemon.name}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
