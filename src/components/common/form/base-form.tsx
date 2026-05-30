import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
} from "react-native";
import { FormProvider } from "react-hook-form";
import { useForm } from "react-hook-form";
import { SubmitBtn } from "./submit-btn";
import { zodResolver } from "@hookform/resolvers/zod";
import { isIOS } from "@/components/home/utils";

function BaseForm(props: {
  defaultValues?: any;
  validationSchema: any;
  onSubmit: (data: any) => void;
  children: React.ReactNode;
}) {
  const { defaultValues, validationSchema, onSubmit, children } = props;
  const methods = useForm({
    defaultValues,
    resolver: zodResolver(validationSchema),
  });
  const keyboardBehavior = isIOS ? "padding" : "height";

  return (
    <ScrollView>
      <KeyboardAvoidingView behavior={keyboardBehavior}>
        <FormProvider {...methods}>
          <View>
            {children}
            <SubmitBtn onPress={methods.handleSubmit(onSubmit)} />
          </View>
        </FormProvider>
      </KeyboardAvoidingView>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
export { BaseForm };
