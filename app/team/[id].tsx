import { Stack, useLocalSearchParams } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { teams } from "../../data/teams";

import { useEffect, useState } from "react";
import { Switch } from "react-native";

import { ScrollView } from "react-native";

import { ActivityIndicator } from "react-native";



export default function TeamDetailScreen() {
  const { id } = useLocalSearchParams<{id: string}>();
  const team = teams.find((t) => t.id === id);

  const [isFavorite, setIsFavorite] = useState(false);
  <Switch value={isFavorite}
  onValueChange={setIsFavorite}

  trackColor={{ false: "#ccc", true: "#FFD700" }}
  thumbColor={isFavorite ? "#fff" : "#f4f3f4"}
  />

  const [loading, setLoading] = useState(true);

    useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
    }, []);

if (loading) {
  return <ActivityIndicator size="large" />;
}

  if (!team) {
    return (
        <View style={styles.center}>
            <Text>Equipo no encontrado :c</Text>
        </View>
    );
  }
  

  return (
    <ScrollView contentContainerStyle={styles.container}>

    <View style={styles.container}>
        <Stack.Screen
            options={{
                title: team.name,
            }}
        />
      <Image source={team.logo} style={styles.logo} resizeMode="contain" />
      <Text style={styles.name}>{team.name}</Text>
      <Text style={styles.city}>{team.city}</Text>

    
      <Text>🏆 Títulos: {team.titles}</Text>
      <Text>🏟️Estadio: {team.stadium}</Text>
      <Text>⚽ Goles: {team.gols}</Text>
      <Text>🟡 Tarjetas Amarillas: {team.yellowCards}</Text>
      <Text>🔴 Tarjetas Rojas: {team.redCards}</Text>

      

    </View>

</ScrollView>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f0f4f8",
        rowGap: 12,
    },

    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",    
    },

    logo: {
        width: 150,
        height: 150,
        marginBottom: 20,
    },

    name: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#1a1a2e",
        marginBottom: 8,
    },
    city: {
        fontSize: 16,
        color: "#665",
    },
    
});
