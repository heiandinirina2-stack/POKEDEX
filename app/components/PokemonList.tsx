
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
}

interface PokemonListProps {
  pokemons: Pokemon[];
}

export default function PokemonList({ pokemons }: PokemonListProps) {
  const [search, setSearch] = useState("");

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
              <Link href={`/pokemon/${pokemon.id}`}>
                <p>{formattedId}</p>

                <Image
                  src={pokemon.sprites.front_default}
                  alt={pokemon.name}
                  width={100}
                  height={100}
                  unoptimized
                />

                <p>{pokemon.name}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
