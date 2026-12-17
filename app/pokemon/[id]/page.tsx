import Image from "next/image";
import Link from "next/link";

interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
  };
  types: {
    type: {
      name: string;
    };
  }[];
}

interface PokemonPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PokemonDetails({
  params,
}: PokemonPageProps) {
  const { id } = await params;

  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${id}`
  );

  if (!response.ok) {
    throw new Error("Pokémon introuvable");
  }

  const pokemon: Pokemon = await response.json();

  const formattedId = String(pokemon.id).padStart(3, "0");

  return (
    <div className="pokemon-details">
      <Link href="/">← Retour à la Pokédex</Link>

      <h1>{pokemon.name}</h1>

      <p>#{formattedId}</p>

      <Image
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        width={200}
        height={200}
        unoptimized
      />

      <h2>Informations</h2>

      <p>Taille : {pokemon.height / 10} m</p>
      <p>Poids : {pokemon.weight / 10} kg</p>

      <h2>Types</h2>

      <ul>
        {pokemon.types.map((item) => (
          <li key={item.type.name}>{item.type.name}</li>
        ))}
      </ul>
    </div>
  );
}
