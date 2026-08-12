function PokemonCard({pokemon}){
    const formattedId = String(pokemon.id).padStart(3, "0");

    return (
        <li>
                <p>{formattedId}</p>
            <img src = {pokemon.sprites.front_default} alt={pokemon.name}/>
            <p> {pokemon.name}</p>
            
        </li>
    )
}
export default PokemonCard;