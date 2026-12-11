
import Image from "next/image";

function PokemonCard({ pokemon }) {
  const formattedId = String(pokemon.id).padStart(3, "0");

  return (
    <li>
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
}

export default PokemonCard;
