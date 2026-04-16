import { ImageSourcePropType } from "react-native";

export interface Team {
  id: string;
  name: string;
  city: string;
  logo: ImageSourcePropType;
  titles: number;
  
  stadium: string;
  gols: number;
  yellowCards: number;
  redCards: number;
}

export const teams: Team[] = [
    //Arrat Typado
  {
    id: "1",
    name: "Barcelona SC",
    city: "Guayaquil",
    logo: require("../assets/images/barcelona.png"),
    titles: 16,
    stadium: "Estadio Monumental Isidro Romero Carbo",
    gols: 100,
    yellowCards: 50,
    redCards: 5
  },
  {
    id: "2",
    name: "LDU",
    city: "Quito",
    logo: require("../assets/images/ldu.png"),
    titles: 16,
    stadium: "Estadio Monumental Isidro Romero Carbo",
    gols: 80,
    yellowCards: 40,
    redCards: 3
  },

  {
    id: "3",
    name: "Emelec",
    city: "Guayaquil",
    logo: require("../assets/images/emelec.png"),
    titles: 14,
    stadium: "Estadio George Capwell",
    gols: 90,
    yellowCards: 45,
    redCards: 4
  }

];