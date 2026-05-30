import { BaseForm } from "@/components/common/form/base-form";
import { Input } from "@/components/common/form/fields/input";
import { router, useLocalSearchParams } from "expo-router";
import { z } from "zod";
import { Textarea } from "@/components/common/form/fields/textarea";
import { Select } from "@/components/common/form/fields/select";
import NotesService, { type Note } from "@/services/notes";
import { Alert, Text } from "react-native";
import { TAGS } from "@/components/common/constant";
import useGetNote from "@/hooks/useGetNote";

function EditForm() {
  const { id } = useLocalSearchParams();
  const note = useGetNote(id as string) as Note | null;

  if (!note || !id) {
    return <Text>Note not found</Text>;
  }

  const initialValues = {
    title: note.title,
    content: note.content,
    tag: note.tag,
  };

  const validationSchema = z.object({
    title: z.string().min(1, { message: "Title is required" }),
    content: z.string().min(1, { message: "Content is required" }),
    tag: z
      .array(z.string())
      .min(1, { message: "Tag is required" })
      .max(3, { message: "Maximum 3 tags are allowed" }),
  });

  const onSubmit = async (data: Omit<Note, "id" | "date">) => {
    try {
      await NotesService.updateNote(data, id as string);
      router.push("/");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to create note");
    }
  };

  return (
    <BaseForm
      defaultValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      <Input name="title" label="Title" placeholder="Enter title" />
      <Textarea
        name="content"
        label="Content"
        placeholder="Enter content"
        rows={4}
      />
      <Select name="tag" label="Tag" options={TAGS} />
    </BaseForm>
  );
}

export { EditForm };
