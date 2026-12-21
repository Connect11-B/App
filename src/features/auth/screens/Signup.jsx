import { useNavigation } from "@react-navigation/native";
import { ROUTES } from "@shared/constants/routes";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { AuthButton } from "../components/AuthButton";
import { AuthTextField } from "../components/AuthTextField";
import { CodeButton } from "../components/CodeButton";
import { signupStyles, styles } from "./style";

export function SignupScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [studentId, setStudentId] = useState("");
  const [showVerificationPreview, setShowVerificationPreview] = useState(false);
  const [code, setCode] = useState("");
  const [sentAt, setSentAt] = useState(null);
  const [now, setNow] = useState(Date.now);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const secondsLeft = sentAt === null ? 0 : Math.max(0, 60 - Math.floor((now - sentAt) / 1000));
  const waiting = !showVerificationPreview && secondsLeft > 0;

  useEffect(() => {
    if (!waiting) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [waiting]);

  function handleEmailChange(value) {
    setEmail(value);
    setShowVerificationPreview(false);
    setSentAt(null);
    setCode("");
    setMessage("");
  }

  function handlePasswordChange(value) {
    setPassword(value);
    setMessage("");
  }

  function handleStudentIdChange(value) {
    setStudentId(value);
    setMessage("");
  }

  function handleCodeChange(value) {
    setCode(value.replace(/\D/g, ""));
    setMessage("");
  }

  function handleRequestCode() {
    const time = Date.now();
    setSentAt(time);
    setNow(time);
    setCode("");
    setMessage("");
  }

  function handleConfirmCode() {
    setShowVerificationPreview(true);
    setMessage("");
  }

  function handleOpenLogin() {
    navigation.popTo(ROUTES.Login);
  }

  function handleSubmit() {
    if (!validEmail) {
      setMessage("이메일 주소를 확인해 주세요.");
    } else if (password.length < 8) {
      setMessage("비밀번호는 8자 이상 입력해 주세요.");
    } else if (!/^\d+$/.test(studentId)) {
      setMessage("학번은 숫자로 입력해 주세요.");
    } else if (!showVerificationPreview) {
      setMessage("회원가입하려면 이메일 인증이 필요해요.");
    } else {
      setIsLoading(true);
      try {
        // TODO: 회원가입 API 호출
        navigation.reset({ index: 0, routes: [{ name: ROUTES.Login }] });
      } catch {
        // TODO: 회원가입 API 연동 시 제출 오류 처리
      }
    }
  }

  return (
    <View style={styles.screen}>
      <View>
        <View style={styles.fields}>
          <View style={signupStyles.row}>
            <AuthTextField
              label="이메일"
              keyboardType="email-address"
              autoComplete="email"
              value={email}
              onChangeText={handleEmailChange}
              boxStyle={[styles.field, signupStyles.rowField]}
            />
            {sentAt === null && (
              <CodeButton
                label="인증하기"
                onPress={handleRequestCode}
                disabled={!validEmail}
                secondary
              />
            )}
          </View>
          {sentAt !== null && (
            <View>
              <View style={signupStyles.row}>
                <AuthTextField
                  label="코드 6자리"
                  accessibilityLabel="인증 코드 6자리"
                  keyboardType="number-pad"
                  autoComplete="one-time-code"
                  maxLength={6}
                  editable={!showVerificationPreview}
                  accessibilityState={{ disabled: showVerificationPreview }}
                  value={code}
                  onChangeText={handleCodeChange}
                  boxStyle={[styles.field, signupStyles.rowField]}
                />
                <View>
                  <CodeButton
                    label="재전송"
                    onPress={handleRequestCode}
                    disabled={waiting || showVerificationPreview}
                    waiting={waiting}
                    secondary
                  />
                  {waiting && <Text style={signupStyles.countdown}>{secondsLeft}초 후 재전송</Text>}
                </View>
                <CodeButton
                  label="확인"
                  onPress={handleConfirmCode}
                  disabled={showVerificationPreview || code.length !== 6}
                />
              </View>
              {showVerificationPreview && (
                <Text accessibilityLiveRegion="polite" style={signupStyles.verifiedText}>
                  이메일 인증 완료 (미리보기)
                </Text>
              )}
            </View>
          )}
          <AuthTextField
            label="비밀번호"
            secureTextEntry
            autoComplete="new-password"
            value={password}
            onChangeText={handlePasswordChange}
            boxStyle={styles.field}
          />
          <AuthTextField
            label="학번"
            keyboardType="number-pad"
            value={studentId}
            onChangeText={handleStudentIdChange}
            boxStyle={styles.field}
          />
        </View>
        {message ? (
          <Text accessibilityRole="alert" style={signupStyles.message}>
            {message}
          </Text>
        ) : null}
      </View>
      <View style={styles.footer}>
        <AuthButton
          label="회원가입"
          onClick={handleSubmit}
          loading={isLoading}
          disabled={message}
          boxStyle={styles.submitButton}
        />
        <Text style={styles.hint}>
          {sentAt === null
            ? "이메일 인증 후 가입할 수 있어요."
            : "인증 서비스 연결 전에는 메일이 발송되지 않아요."}
        </Text>
        <View style={styles.navigationRow}>
          <Text style={styles.caption}>이미 계정이 존재하나요?</Text>
          <Pressable accessibilityRole="link" hitSlop={8} onPress={handleOpenLogin}>
            <Text style={styles.navigationLink}>로그인</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
