import CustomButton from "@/components/ui/CustomButton";
import Input from "@/components/ui/Input";
import LoadingOverlay from "@/components/ui/LoadingOverlay";
import { GlobalStyles } from "@/constants/styles";
import { Regex } from "@/utils/regex";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { authService } from "../service/authService";

type SignUpFormState = {
  email: { value: string; isValid: boolean };
  password: { value: string; isValid: boolean };
};

export default function SignUp() {
  const navigation = useNavigation();

  const [inputValues, setInputValues] = useState<SignUpFormState>({
    email: { value: "", isValid: true },
    password: { value: "", isValid: true },
  });

  const [isLoading, setIsLoading] = useState(false);

  function amountChangedHandler(
    inputIdentifier: keyof SignUpFormState,
    inputedValue: string,
  ) {
    setInputValues((currentValue) => {
      return {
        ...currentValue,
        [inputIdentifier]: { value: inputedValue, isValid: true },
      };
    });
  }

  async function loginHandler() {
    const email = inputValues.email.value.trim();
    const password = inputValues.password.value.trim();

    const emailIsValid = Regex.email.test(email);
    const passwordIsValid = password.length >= 6;

    if (!emailIsValid || !passwordIsValid) {
      setInputValues((currentValues) => {
        return {
          email: { value: currentValues.email.value, isValid: emailIsValid },
          password: {
            value: currentValues.password.value,
            isValid: passwordIsValid,
          },
        };
      });
      return;
    }

    setIsLoading(true);
    await authService.signUp(email, password);
    setIsLoading(false);
  }
  function goToLogin() {
    navigation.goBack();
  }

  if (isLoading) {
    return <LoadingOverlay />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <Input
          label="Email Address"
          labelStyle={styles.labelStyle}
          autoCapitalize="none"
          keyboardType="email-address"
          invalid={!inputValues.email.isValid}
          onChangeText={(value) => amountChangedHandler("email", value)}
        ></Input>
        <Input
          label="Password"
          labelStyle={styles.labelStyle}
          invalid={!inputValues.password.isValid}
          secureTextEntry
          onChangeText={(value) => amountChangedHandler("password", value)}
        ></Input>
      </View>
      <CustomButton buttonStyle={styles.buttonStyle} onPress={loginHandler}>
        Sign Up
      </CustomButton>
      <CustomButton onPress={goToLogin}>Go to Login</CustomButton>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 24,
    gap: 16,
  },
  labelStyle: {
    color: GlobalStyles.colors.gray700,
  },
  buttonStyle: {
    backgroundColor: GlobalStyles.colors.primary800,
  },
  formContainer: {
    backgroundColor: GlobalStyles.colors.primary200,
    padding: 8,
  },
});
