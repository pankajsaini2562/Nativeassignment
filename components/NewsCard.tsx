import { View, Text } from "react-native";
import React from "react";

interface NewsItem {
  title: string;
  slug: string;
}

const NewsCard: React.FC<{ item: NewsItem }> = ({ item }) => {
  return (
    <View className="bg-gray-100 p-4 mb-3 rounded-2xl shadow">
      <Text className="text-lg font-semibold text-gray-900  mb-1">
        {item.title}
      </Text>
      <Text className="text-gray-500 mt-1 text-sm leading-5">{item.slug}</Text>
    </View>
  );
};

export default NewsCard;
