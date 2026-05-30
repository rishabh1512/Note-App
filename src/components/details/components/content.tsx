import { useTheme } from "@/context/ThemeContext";
import { type Note } from "@/services/notes";
import { getColors } from "@/utils/colors";
import { format } from "date-fns";
import { useMemo } from "react";
import { View, Text, StyleSheet } from "react-native";

export function Content({ note }: { note: Note }) {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  const date = format(note.date, "dd MMM yyyy");
  return (
    <View>
      <Text style={[styles.contentTitle, { color: colors.text }]}>
        {note.title}
      </Text>
      <View style={styles.contentDateContainer}>
        <Text style={[styles.contentDateLabel, { color: colors.textMuted }]}>
          Last updated
        </Text>
        <Text style={[styles.contentDateValue, { color: colors.text }]}>
          {date}
        </Text>
      </View>
      <View
        style={[styles.contentTagWrapper, { borderBottomColor: colors.border }]}
      >
        <Text style={[styles.contentDateLabel, { color: colors.textMuted }]}>
          Tags
        </Text>
        <View style={styles.contentTagContainer}>
          {note.tag.map((tag) => (
            <Text
              key={tag}
              style={[
                styles.contentTagText,
                { color: colors.text, backgroundColor: colors.tag },
              ]}
            >
              {tag}
            </Text>
          ))}
        </View>
      </View>
      <Text style={[styles.contentText, { color: colors.text }]}>
        {note.content}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 12,
  },
  header: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 4,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e6e6e6",
    marginBottom: 16,
  },
  backButtonContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  backButton: {
    padding: 6,
    backgroundColor: "#e6e6e6",
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },

  contentTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  contentDateContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 16,
  },
  contentDateLabel: {
    flex: 0.4,
    fontSize: 14,
    color: "#666",
  },
  contentDateValue: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
  },
  contentTagWrapper: {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 4,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e6e6e6",
    paddingBottom: 16,
  },
  contentTagContainer: {
    flex: 1,
    gap: 4,
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    flexWrap: "wrap",
  },
  contentTagText: {
    backgroundColor: "#e6e6e6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 12,
    color: "#666",
  },
  contentText: {
    fontSize: 16,
    lineHeight: 21,
  },
});
