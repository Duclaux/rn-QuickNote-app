import useNotesStore from "@/store/useNote";
import { INote } from "@/types/app.types";
import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Pressable, Text, View } from "react-native";

const NoteCard = ({ note }: { note: INote }) => {
  const { deleteNote, markCompleted } = useNotesStore();

  return (
    <View className="border border-gray-300 mt-8 rounded-4xl p-8">
      <View className="flex-row justify-between">
        <Text className="bg-governor-bay/15 text-governor-bay/90 font-semibold rounded-xl px-4">
          {note.category.toUpperCase()}
        </Text>

        {note.isCompleted ? (
          <Ionicons
            name="checkmark-circle-sharp"
            size={28}
            className="text-governor-bay/60"
          />
        ) : (
          <Pressable onPress={() => markCompleted(note.id)}>
            <Entypo name="circle" size={24} className="text-gray-400" />
          </Pressable>
        )}
      </View>

      <Text className="mt-6 text-2xl">{note.title}</Text>
      <Text className="mt-6 text-xl text-gray-700">{note.description}</Text>

      <View className="mt-8 flex-row justify-between">
        <View className="flex-row gap-2">
          <Feather name="calendar" size={16} className="text-gray-400" />
          <Text className="text-gray-400 font-medium">{note.date}</Text>
        </View>

        <Pressable onPress={() => deleteNote(note.id)}>
          <MaterialIcons
            name="delete-outline"
            size={24}
            className="text-gray-400"
          />
        </Pressable>
      </View>
    </View>
  );
};

export default NoteCard;
