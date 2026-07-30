import SafeAreaView from "@/components/SafeAreaView";
import useNotesStore from "@/store/useNote";
import { CATEGORY } from "@/utils/constant";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import * as Crypto from "expo-crypto";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

const Add = () => {
  const router = useRouter();
  const { addNote } = useNotesStore();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleCategoryClick = (category: string) => {
    setSelectedCategory((prev) => (prev === category ? "" : category));
  };

  const handleAddNote = () => {
    addNote({
      id: Crypto.randomUUID(),
      title,
      description,
      category: selectedCategory,
      date,
      isCompleted: false,
    });

    Alert.alert("Success", "Notes Added successfully.", [
      { text: "Done", style: "cancel", onPress: () => router.back() },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 p-4 bg-alabaster">
      <Pressable onPress={() => router.back()}>
        <FontAwesome6 name="chevron-left" size={24} color="black" />
      </Pressable>

      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Note Title"
        placeholderTextColor="#3830a35e"
        className="text-4xl font-semibold mt-4"
      />

      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Start typing your thoughs"
        placeholderTextColor="#3830a359"
        className="text-2xl font-semibold mt-6"
      />

      <View className="relative mt-64">
        <TextInput
          placeholder="Date"
          value={date}
          onChangeText={setDate}
          textAlignVertical="center"
          placeholderTextColor="#3830a35e"
          className="rounded-3xl h-14 pl-11 text-xl bg-white shadow"
        />
        <Feather
          name="calendar"
          size={16}
          className="text-governor-bay absolute top-[1.2rem] left-4"
        />
      </View>

      <View className="bg-white shadow mt-8 rounded-xl p-5">
        <Text className="text-gray-400 font-semibold">CAREGORY</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className="flex-row  gap-2 mt-4 flex-wrap">
            {CATEGORY.map((item) => {
              const isSelected = selectedCategory === item;
              return (
                <Pressable
                  key={item}
                  style={{
                    paddingVertical: 10,
                    paddingHorizontal: 28,
                    borderRadius: 999,
                    backgroundColor: isSelected ? "#3830a3" : "#fff",
                    borderWidth: 1,
                    borderColor: isSelected ? "#3830a3" : "#d1d5db",
                  }}
                  onPress={() => handleCategoryClick(item)}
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
          </View>
        </ScrollView>
      </View>

      <Pressable
        className="bg-governor-bay w-full h-16 rounded-2xl mt-16 flex items-center justify-center"
        onPress={() => handleAddNote()}
      >
        <Text className="text-white text-xl font-medium">Add Note</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default Add;
