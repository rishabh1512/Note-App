import { Href, Link, router } from "expo-router";
import { Pressable, View, Text } from "react-native";
import { StyleSheet } from "react-native";
import { format } from "date-fns";
import { DeleteIcon, EditIcon } from "@/components/common/icon";
import NotesService, { type Note } from "@/services/notes";
import { useMemo } from "react";
import { getColors } from "@/utils/colors";
import { useTheme } from "@/context/ThemeContext";

function Card({ note, refresh }: { note: Note; refresh: () => void }) {
  const date = format(note.date, "dd MMM yyyy");
  const content =
    note.content.length > 50 ? note.content.slice(0, 50) + "..." : note.content;
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);

  function handlePress() {
    router.push(`/${note.id.toString()}`);
  }

  async function handleDelete() {
    const deleted = await NotesService.deleteNote(note.id);
    if (deleted) {
      refresh();
    }
  }

  return (
    <View style={[noteStyles.container, { backgroundColor: colors.surface }]}>
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.5 : 1,
          },
        ]}
      >
        <Text style={[noteStyles.date, { color: colors.textMuted }]}>
          {date}
        </Text>
        <Text style={[noteStyles.title, { color: colors.text }]}>
          {note.title}
        </Text>
        <View style={noteStyles.tagContainer}>
          {note.tag.slice(0, 2).map((tag) => (
            <Text
              key={tag}
              style={[
                noteStyles.tagText,
                { color: colors.textMuted, backgroundColor: colors.tag },
              ]}
            >
              {tag}
            </Text>
          ))}
          {note.tag.length > 2 && (
            <Text
              style={[
                noteStyles.tagText,
                { color: colors.textMuted, backgroundColor: colors.tag },
              ]}
            >
              +{note.tag.length - 2}
            </Text>
          )}
        </View>
        <Text style={[noteStyles.content, { color: colors.text }]}>
          {content}
        </Text>
      </Pressable>
      <View style={noteStyles.actionButtonContainer}>
        <EditButton id={note.id} />
        <DeleteButton onPress={handleDelete} />
      </View>
    </View>
  );
}

function EditButton({ id }: { id: string }) {
  return <BaseActionButton link={`/edit/${id}`} type="edit" />;
}

function DeleteButton({ onPress }: { onPress: () => void }) {
  return <BaseActionButton onPress={onPress} type="delete" />;
}

function BaseActionButton({
  link,
  type,
  onPress,
}: {
  link?: Href;
  type: "edit" | "delete";
  onPress?: () => void;
}) {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);

  switch (type) {
    case "edit":
      return (
        <Link
          href={link ?? "/"}
          style={[noteStyles.actionButton, { backgroundColor: colors.tag }]}
        >
          <EditIcon />
        </Link>
      );
    case "delete":
      return (
        <Pressable
          style={[noteStyles.actionButton, { backgroundColor: colors.tag }]}
          onPress={onPress}
        >
          <DeleteIcon />
        </Pressable>
      );
    default:
      return <></>;
  }
}

const noteStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#efefef",
    padding: 12,
    marginBottom: 12,
    overflow: "hidden",
    position: "relative",
  },
  date: {
    fontSize: 10,
    color: "#666",
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },

  tagContainer: {
    flexDirection: "row",
    gap: 4,
    marginBottom: 4,
  },
  tagText: {
    backgroundColor: "#e6e6e6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 12,
    color: "#666",
  },

  content: {
    fontSize: 14,
    color: "#333",
  },
  actionButtonContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
    paddingTop: 8,
    position: "absolute",
    top: -8,
    right: 8,
    zIndex: 2,
  },
  actionButton: {
    padding: 4,
    paddingTop: 4,
    paddingBottom: 2,
    backgroundColor: "#000",
    color: "#fff",
    cursor: "pointer",
  },
});

export { Card };
