import { FontAwesome6, Fontisto, MaterialIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { colors } from "../../styles/global";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.gray,
          paddingLeft: 28,
          paddingRight: 23,
          height: 76,
        },
        tabBarActiveTintColor: colors.white,
      }}
    >
      <Tabs.Screen
        name="transaction"
        options={{
          title: "Trans.",
          tabBarIcon: ({ color, size }) => (
            <Fontisto name="pie-chart-1" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="feed"
        options={{
          title: "Feeds",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="feed" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: "Wallet",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons
              name="account-balance-wallet"
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome6 name="user-large" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
