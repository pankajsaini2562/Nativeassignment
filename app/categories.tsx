import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import React, { useState, useEffect, useCallback } from "react";
const category = [
  "Technology",
  "Sports",
  "Business",
  "Health",
  "Entertainment",
];
import NewsCard from "../components/NewsCard";
import { getnews } from "@/services/api";
const categories = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [news, setNews] = useState<any[]>([]);
  const [filteredNews, setFilteredNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const data = await getnews();
      setNews(data.newsContents || []);
      setFilteredNews(data || []);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  // 🔍 Filter news by selected category
  const handleCategorySelect = (category: string) => {
    setSelected(category);
    const filtered = news.filter((item) =>
      item.category?.toLowerCase().includes(category.toLowerCase())
    );
    setFilteredNews(filtered.length ? filtered : []);
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchNews().finally(() => setRefreshing(false));
  }, []);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#2563eb" />
        <Text className="text-gray-600 mt-2">Loading Categories...</Text>
      </View>
    );
  }
  return (
    <View className=" bg-white p-4">
      <Text className="text-xl font-bold mb-3">Categories</Text>

      {/* Category Buttons */}
      <FlatList
        horizontal
        data={category}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 0 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => handleCategorySelect(item)}
            className={`px-4 py-2 mr-2 rounded-full border ${
              selected === item
                ? "bg-blue-500 border-blue-600"
                : "bg-gray-100 border-gray-300"
            }`}
          >
            <Text
              className={`${
                selected === item ? "text-white font-semibold" : "text-gray-800"
              }`}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Filtered News List */}
      {filteredNews.length > 0 ? (
        <FlatList
          className="mt-4"
          data={filteredNews}
          keyExtractor={(item) => item._id.toString()}
          renderItem={({ item }) => <NewsCard item={item} />}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      ) : (
        <View className="flex-1 justify-center items-center mt-10">
          <Text className="text-gray-500">
            {selected
              ? `No news found for ${selected}.`
              : "Select a category to view related news."}
          </Text>
        </View>
      )}
    </View>
  );
};

export default categories;
