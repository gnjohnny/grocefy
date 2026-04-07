import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "green",
      }}
    >
      <Text className="text-red-400 bg-blue-500">Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}
