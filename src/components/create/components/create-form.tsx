import { BaseForm } from "@/components/common/form/base-form";
import { Input } from "@/components/common/form/fields/input";
import { router } from "expo-router";
import { z } from "zod";
import { Textarea } from "@/components/common/form/fields/textarea";
import { Select } from "@/components/common/form/fields/select";
import NotesService from "@/services/notes";
import { Alert } from "react-native";
import { type Note } from "@/services/notes";
import { TAGS } from "@/components/common/constant";

function CreateForm() {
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
      await NotesService.insertNote(data);
      router.push("/");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to create note");
    }
  };

  return (
    <BaseForm validationSchema={validationSchema} onSubmit={onSubmit}>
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

export { CreateForm };
