import { View, Text, Image, TextInput, TouchableOpacity } from "react-native";
import React, { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const profile = () => {
  const [name, setName] = useState("");
  const [email] = useState("user@example.com");

  useEffect(() => {
    (async () => {
      const savedName = await AsyncStorage.getItem("username");
      if (savedName) setName(savedName);
    })();
  }, []);

  const saveName = async () => {
    await AsyncStorage.setItem("username", name);
    alert("Name saved!");
  };
  return (
    <View className="flex-1 bg-white items-center p-6">
      <Image
        source={require("../assets/images/hello.png")}
        style={{ width: 120, height: 120, alignSelf: "center" }}
        resizeMode="contain"
      />
      <Text className="text-lg font-bold mb-2">{name || "Your Name"}</Text>
      <Text className="text-gray-600 mb-4">{email}</Text>

      <TextInput
        placeholder="Enter new name"
        value={name}
        onChangeText={setName}
        className="border border-gray-300 w-full rounded-xl px-4 py-2 mb-3"
      />
      <TouchableOpacity
        onPress={saveName}
        className="bg-blue-500 rounded-xl px-6 py-3"
      >
        <Text className="text-white font-semibold">Save Name</Text>
      </TouchableOpacity>
    </View>
  );
};

export default profile;
