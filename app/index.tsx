import {
  View,
  Text,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import React from "react";
import { useEffect, useState, useCallback } from "react";

import { getnews } from "@/services/api";
type NewsItem = {
  _id: string | number;
  title: string;
  slug: string;
  [key: string]: any;
};
const index = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const data = await getnews();
      setNews(data.newsContents || []);
    } catch (error) {
      console.log("Error fetching news:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchNews().finally(() => setRefreshing(false));
  }, []);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="#2563eb" />
        <Text className="text-gray-600 mt-2">Loading News...</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      className="bg-white p-4 mb-3 rounded-2xl border border-gray-200 shadow-sm"
    >
      <Text className="text-lg font-semibold text-gray-900 mb-1">
        {item.title}
      </Text>
      <Text className="text-gray-600 text-sm leading-5">{item.slug}</Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-gray-50 p-3">
      <FlatList
        data={news}
        keyExtractor={(item) => item._id.toString()}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={
          <Text className="text-2xl font-bold text-gray-800 mb-4 px-1">
            Latest News 📰
          </Text>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default index;
