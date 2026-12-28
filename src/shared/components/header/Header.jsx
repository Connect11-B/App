import { Feather, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { ROUTES } from "@shared/constants/routes";
import { PALETTE, SIZES, TYPOGRAPHY } from "@shared/constants/theme";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Profile } from "../profile/Profile";

const LOGO_ASPECT_RATIO = 1031 / 306;

/**
 * 앱 상단 공통 헤더 컴포넌트
 *
 * @param {() => void} [onPressLogo] - 좌측 로고 클릭 시 실행할 콜백
 * @param {() => void} [onPressProfile] - 우측 프로필 버튼 클릭 시 실행할 콜백
 * @param {boolean} [showProfileButton=true] - 우측 프로필 버튼 표시 여부
 * @param {import("react").ReactNode} [rightElement] - 우측 영역 커스텀 요소
 * @param {boolean} [safeAreaTop=true] - 상단 SafeArea 여백 적용 여부
 * @param {object} [style] - 컨테이너 추가 스타일
 */
export const Header = ({
  title = "",
  showCancel = false,
  showGoBack = false,
  safeAreaTop = true,
  onPressLogo,
  style,
}) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handlePressLogo =
    onPressLogo ?? (() => navigation.reset({ index: 0, routes: [{ name: ROUTES.Main }] }));
  const onPressProfile = () => navigation.navigate(ROUTES.Profile);

  return (
    <View style={[styles.container, safeAreaTop && { paddingTop: insets.top }, style]}>
      <View style={styles.content}>
        {showGoBack ? (
          <View>
            <Feather name="arrow-left" size={24} color="black" />
          </View>
        ) : (
          <Pressable
            accessibilityRole={"logo"}
            accessibilityLabel="빌리지"
            hitSlop={8}
            onPress={handlePressLogo}
            style={({ pressed }) => [pressed && styles.pressed]}
          >
            <Image
              source={require("@assets/images/logo-title.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </Pressable>
        )}

        {title && <Text style={TYPOGRAPHY.h3}>{title}</Text>}

        {!showCancel ? (
          Profile(onPressProfile)
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="닫기"
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="close" size={24} color="black" />
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: PALETTE.surface,
    borderBottomWidth: 1,
    borderBottomColor: PALETTE.borderLight,
    shadowColor: PALETTE.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
    elevation: 2,
  },
  content: {
    height: SIZES.headerHeight,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SIZES.screenPaddingHorizontal,
  },
  logo: {
    height: 30,
    aspectRatio: LOGO_ASPECT_RATIO,
  },
  pressed: {
    opacity: 0.7,
  },
});
