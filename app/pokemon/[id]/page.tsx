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
    <main className="pokemon-details">
      <Link href="/" className="back-link">
        ← Retour à la Pokédex
      </Link>

      <section className="details-card">
        <div className="pokemon-heading">
          <p className="pokemon-number">#{formattedId}</p>
          <h1>{pokemon.name}</h1>
        </div>

        <div className="pokemon-image">
          <Image
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
            width={250}
            height={250}
            unoptimized
          />
        </div>

        <div className="pokemon-types">
          <h2>Types</h2>

          <div className="types-list">
            {pokemon.types.map((item) => (
              <span
                className={`type-badge type-${item.type.name}`}
                key={item.type.name}
              >
                {item.type.name}
              </span>
            ))}
          </div>
        </div>

        <div className="pokemon-info">
          <h2>Informations</h2>

          <div className="info-list">
            <div className="info-item">
              <span>Taille</span>
              <strong>{pokemon.height / 10} m</strong>
            </div>

            <div className="info-item">
              <span>Poids</span>
              <strong>{pokemon.weight / 10} kg</strong>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
