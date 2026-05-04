import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { COLORS } from "./constants/colors";

import ListingsScreen from "./screens/ListingsScreen";
import CreateListingScreen from "./screens/CreateListingScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Listings"
          screenOptions={{
            headerStyle: { backgroundColor: COLORS.primary },
            headerTintColor: "#FFFFFF",
            headerTitleStyle: { fontWeight: "700", fontSize: 18 },
            cardStyle: { backgroundColor: COLORS.background },
          }}
        >
          <Stack.Screen
            name="Listings"
            component={ListingsScreen}
            options={{ title: "🇨🇦 BizList" }}
          />
          <Stack.Screen
            name="CreateListing"
            component={CreateListingScreen}
            options={{ title: "Add a Business" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}