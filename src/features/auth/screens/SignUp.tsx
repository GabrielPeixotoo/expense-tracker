import CustomButton from "@/components/ui/CustomButton";
import Input from "@/components/ui/Input";
import LoadingOverlay from "@/components/ui/LoadingOverlay";
import { GlobalStyles } from "@/constants/styles";
import { Regex } from "@/utils/regex";
import { useNavigation } from "@react-navigation/native";
import { useContext, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { authService } from "../service/authService";
import { AuthContext } from "../store/authContext";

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

  const authCtx = useContext(AuthContext);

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

  function validateInputs(): boolean {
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
      return false;
    }
    return true;
  }

  async function signUpHandler() {
    try {
      if (!validateInputs()) {
        return;
      }
      setIsLoading(true);
      const user = await authService.signUp(
        inputValues.email.value.trim(),
        inputValues.password.value.trim(),
      );
      authCtx.login(user);
    } catch (e) {
      console.log(e);
      Alert.alert(
        "Authentication failed!",
        "Could not log you in. Please check your credentials or try again later!",
      );
      setIsLoading(false);
    }
  }
  function goToLogin() {
    navigation.goBack();
  }

  if (isLoading) {
    return <LoadingOverlay />;
  }

  const containsErrors =
    !inputValues.email.isValid || !inputValues.password.isValid;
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
        {containsErrors && (
          <Text>O e-mail ou senha são inválidos, digite novamente.</Text>
        )}
      </View>
      <CustomButton buttonStyle={styles.buttonStyle} onPress={signUpHandler}>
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
