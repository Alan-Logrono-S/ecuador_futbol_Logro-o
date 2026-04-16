import { useRouter } from "expo-router";
import {
    Image,

    Pressable,

    StyleSheet, Text,
    View
} from "react-native";
import { Team } from "../data/teams";

interface Props {
  team: Team;
}

export default function TeamCard({ team }: Props) {
  const router = useRouter();

  return (
  <Pressable
    
      style={styles.card}
      onPress={() => router.push(`/team/${team.id}`)}
    >

    <Image source={team.logo} style={styles.logo} resizeMode="contain" />

    <View>
        <Text style={styles.name}>{team.name}</Text>
        <Text style={styles.city}>{team.city}</Text>
        <Text style={styles.extra}>
          {team.gols} goles | {team.yellowCards} amarillas | {team.redCards} rojas
        </Text>

    </View>
    
    </Pressable>
  );

}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    margin:10,
    borderRadius: 12,
    padding: 12,
    elevation: 3,
},

    logo: {
        width: 60,
        height: 60,
        marginRight: 14,
    },

    info: {
        flex: 1,
    },

    extra:{
        fontSize: 12,
        color: "#777",
    },

    name: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#0e0b0b",
    },

    city: {
        fontSize: 14,
        color: "#666",
        marginTop: 4,
    },
});