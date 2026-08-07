function PokemonCard ({pokemon}) {
    return (<div style = {{border: "1px solid #ccc",borderRadius: "10px",
         margin: "10px", padding: "10px",width: "150px", textAlign: "center", 
         backgroundColor: "pink"}}>
            <h3 style={{textTransform: "capitalize"}}>
            {pokemon.name}</h3>
            <img
            src = {pokemon.sprites.front_default}
            alt = {pokemon.name}
            />
            <p>ID: {pokemon.id}</p>
        </div>
        );
}
export default PokemonCard;