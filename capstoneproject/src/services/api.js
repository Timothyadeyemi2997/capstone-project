import axios from "axios";

const API_URL = "https://anurella.github.io/json/planets.json";

export const getPlanets = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching planets:", error);
    return [];
  }
};

export const getPlanetById = async (id) => {
  try {
    const response = await axios.get(API_URL); 
    const planets = response.data;
    return planets.find((planet) => planet.id === id);
  } catch (error) {
    console.error(`Error fetching planet with id ${id}:`, error);
    return null;
  } 
};