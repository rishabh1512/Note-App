import { View, StyleSheet, FlatList, useWindowDimensions } from "react-native";
import { Header } from "./layout/header";
import { CreateLink } from "./components/create-link";
import { Card, Note } from "./components/card";
import { useMemo, useState } from "react";
import { SearchInput } from "./components/search-input";
import useGetNotes from "@/hooks/useGetNotes";
import { getColors } from "@/utils/colors";
import { useTheme } from "@/context/ThemeContext";

function HomeScreen() {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  const [notes, fetchNotes] = useGetNotes();
  const [search, setSearch] = useState("");
  const isSearchEmpty = search.length === 0;
  const updatedNotes = notes.filter((note: Note) =>
    note.title.toLowerCase().includes(search.toLowerCase()),
  );
  const filteredNotes = useMemo(
    () => (!isSearchEmpty ? updatedNotes : notes),
    [search],
  );

  const windowWidth = useWindowDimensions().width;
  const NO_OF_COLUMNS = windowWidth < 768 ? 2 : windowWidth < 990 ? 3 : 4;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header />
      <View style={styles.searchWrapper}>
        <SearchInput value={search} onChangeText={setSearch} />
        <CreateLink />
      </View>
      <FlatList
        data={filteredNotes}
        renderItem={({ item }) => <Card note={item} refresh={fetchNotes} />}
        keyExtractor={keyExtractor}
        numColumns={NO_OF_COLUMNS}
        columnWrapperStyle={styles.columnWrapperStyle}
        /**
         * @description: This is a workaround to force the FlatList to re-render when the window width changes.
         */
        key={windowWidth}
      />
    </View>
  );
}

function renderItem({ item, refresh }: { item: Note; refresh: () => void }) {
  return <Card note={item} refresh={refresh} />;
}

function keyExtractor(item: Note) {
  return item.id.toString();
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    padding: 12,
  },
  columnWrapperStyle: {
    gap: 12,
  },
  searchWrapper: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
});

export { HomeScreen };
