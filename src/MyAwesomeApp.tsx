import type { CSSProperties } from "react";

const firstName = "Robinson";
const lastName = "Betancur";
const favoriteGames = ["League of Legends", "Valorant", "PokemonGo"];
const isActive = true;
const address = {
  zipCode: "ABC123",
  country: "Colombia",
};
const myStyles: CSSProperties = {
  backgroundColor: "gray",
  borderRadius: isActive ? 10 : 20,
  padding: 10,
  marginTop: 30,
};

export function MyAwesomeApp() {
  return (
    <>
      <h1>{firstName}</h1>
      <h3>{lastName}</h3>

      <ul>
        {favoriteGames.map((game) => (
          <li>{game}</li>
        ))}
      </ul>
      <p>{favoriteGames.join(", ")}</p>
      <p>{2 + 2}</p>

      <h1>{isActive ? "Activo" : "No activo"}</h1>

      <p style={myStyles}>{JSON.stringify(address)}</p>
    </>
  );
}
