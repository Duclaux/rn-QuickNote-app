import SafeAreaView from "@/components/SafeAreaView";
import { CATEGORY } from "@/utils/constant";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";

const HomeScreen = () => {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <SafeAreaView className="flex-1 p-4 bg-alabaster">
      <View className="flex-1">
        <TextInput
          className="bg-white border border-gray-300 h-14 rounded-full p-4 w-full"
          placeholder="Search your thoughts..."
          placeholderTextColor="#393E46"
          onChangeText={setSearchText}
          value={searchText}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ minHeight: 50, maxHeight: 50, marginTop: 16 }}
          contentContainerStyle={{
            flexDirection: "row",
            gap: 8,
            alignItems: "center",
            paddingHorizontal: 4,
          }}
        >
          {CATEGORY.map((item) => {
            const isSelected = selectedCategory === item;
            return (
              <Pressable
                key={item}
                onPress={() => handleCategoryClick(item)}
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: 28,
                  borderRadius: 999,
                  backgroundColor: isSelected ? "#3830a3" : "#fff",
                  borderWidth: 1,
                  borderColor: isSelected ? "#3830a3" : "#d1d5db",
                }}
              >
                <Text
                  style={{
                    color: isSelected ? "#fff" : "#4b5563",
                    fontSize: 14,
                  }}
                >
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
