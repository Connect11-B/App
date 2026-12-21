import { useNavigation } from "@react-navigation/native";
import { ROUTES } from "@shared/constants/routes";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { AuthButton } from "../components/AuthButton";
import { AuthTextField } from "../components/AuthTextField";
import { styles } from "./style";

export function LoginScreen() {
  const navigation = useNavigation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const emailError =
    email && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
      ? "유효하지 않은 이메일입니다"
      : null;
  const isValid = email && password && !emailError;

  function handleOpenSignup() {
    navigation.navigate(ROUTES.Signup);
  }

  function handleSubmit() {
    setIsLoading(true);
    setError("");
    // TODO: 로그인 API 호출
    setIsLoading(false);

    if (isValid) {
      navigation.reset({ index: 0, routes: [{ name: ROUTES.Main }] });
    } else {
      setError("이메일과 비밀번호를 다시 확인해주세요");
    }
  }

  return (
    <View style={styles.screen}>
      <View style={styles.fields}>
        <AuthTextField
          label="이메일"
          value={email}
          onChangeText={setEmail}
          error={emailError || error}
          boxStyle={styles.field}
        />
        <AuthTextField
          label="비밀번호"
          value={password}
          onChangeText={setPassword}
          error={error}
          secureTextEntry
          boxStyle={styles.field}
        />
      </View>
      <View style={styles.footer}>
        <AuthButton
          label="로그인"
          onClick={handleSubmit}
          loading={isLoading}
          disabled={!isValid}
          boxStyle={styles.submitButton}
        />
        <TouchableOpacity>
          <Text style={styles.hint}>비밀번호를 잊으셨나요?</Text>
        </TouchableOpacity>
        <View style={styles.navigationRow}>
          <Text style={styles.caption}>계정이 없으신가요?</Text>
          <TouchableOpacity onPress={handleOpenSignup}>
            <Text style={styles.navigationLink}>회원가입</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
