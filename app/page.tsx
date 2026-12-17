import PokemonList from "./components/PokemonList";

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

export default async function Page() {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");

  if (!response.ok) {
    throw new Error("Impossible de récupérer les Pokémon");
  }

  const data: { results: PokemonResult[] } = await response.json();

  const pokemons: Pokemon[] = await Promise.all(
    data.results.map(async (pokemon) => {
      const response = await fetch(pokemon.url);

      if (!response.ok) {
        throw new Error(`Impossible de récupérer ${pokemon.name}`);
      }

      return response.json();
    })
  );

  return <PokemonList pokemons={pokemons} />;
}
