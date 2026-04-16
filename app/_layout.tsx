import { Stack } from "expo-router";


export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        // Estilos para el encabezado en toda la aplicación
        headerStyle: { backgroundColor: "#1a1a2e" },
        // Color de botones e iconos en el encabezado (header))
        headerTintColor: "#FFD700",
        //Estilos para el título del encabezado (header)
        headerTitleStyle: { fontWeight: "bold"},
        }}
    />
    );
}

    