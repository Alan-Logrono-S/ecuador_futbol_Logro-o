import { Stack } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";
import TeamCard from "../components/TeamCard";
import { Team, teams } from "../data/teams";

export default function HomeScreen(){
  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: "Equipos del Ecuador"
        }}
      />
      <FlatList<Team>
        data={teams}
        keyExtractor={(item) => item.id}

        renderItem={({ item }) => <TeamCard team={item} />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#77b4f2",

    textAlign: "center",
  },
  list: {
    paddingVertical: 10,
  },
});