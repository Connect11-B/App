import { AuthScreenLayout, LoginScreen, SignupScreen } from "@features/auth/index";
import { RentalScreen } from "@features/rental/index";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ROUTES } from "@shared/constants/routes";
import { Text, View } from "react-native";
import { BottomTabNavigator } from "./BottomTabNavigator";

const Stack = createNativeStackNavigator();

export const RentalStatusScreen = createPlaceholderScreen("대여 현황");
export const GuideScreen = createPlaceholderScreen("이용 안내");
export const InquiryScreen = createPlaceholderScreen("문의");
const ProfileScreen = createPlaceholderScreen("프로필");

export const RootStackNavigator = () => (
  <Stack.Navigator initialRouteName={ROUTES.Login} screenOptions={{ headerShown: false }}>
    {/* TODO: 앱 시작 시 로그인 세션 토큰 검사하는 코드 작성 필요
    <Stack.Screen name={ROUTES.Launching} component={} /> */}
    <Stack.Group screenLayout={({ children }) => <AuthScreenLayout>{children}</AuthScreenLayout>}>
      <Stack.Screen name={ROUTES.Login} component={LoginScreen} />
      <Stack.Screen name={ROUTES.Signup} component={SignupScreen} />
    </Stack.Group>
    <Stack.Screen name={ROUTES.Rental} component={RentalScreen} options={{ title: "물품대여" }} />
    <Stack.Screen
      name={ROUTES.RentalStatus}
      component={RentalStatusScreen}
      options={{ title: "대여 현황" }}
    />
    <Stack.Screen name={ROUTES.Guide} component={GuideScreen} options={{ title: "이용 안내" }} />
    <Stack.Screen name={ROUTES.Inquiry} component={InquiryScreen} options={{ title: "문의" }} />
    <Stack.Screen name={ROUTES.Profile} component={ProfileScreen} />

    <Stack.Screen name={ROUTES.Main} component={BottomTabNavigator} />
  </Stack.Navigator>
);

function createPlaceholderScreen(title) {
  return function PlaceholderScreen() {
    return (
      <View
        style={{
          flex: 1,
          width: "100%",
          backgroundColor: "white",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>{title}</Text>
      </View>
    );
  };
}
