import { GuideScreen } from "@features/guide";
import { InquiryScreen } from "@features/inquiry";
import { RentalScreen } from "@features/rental/screen/Rental";
import { RentalStatusScreen } from "@features/rentalStatus";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { BottomTabBar } from "@shared/components/bottomTabBar/BottomTabBar";
import { Header } from "@shared/components/header/Header";
import { ROUTES } from "@shared/constants/routes";

const Tab = createBottomTabNavigator();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName={ROUTES.Rental}
      tabBar={props => <BottomTabBar {...props} />}
      screenOptions={({ navigation }) => ({
        header: () => (
          <Header
            onPressLogo={() => navigation.reset({ index: 0, routes: { name: ROUTES.Rental } })}
          />
        ),
      })}
    >
      <Tab.Screen name={ROUTES.Rental} component={RentalScreen} options={{ title: "물품대여" }} />
      <Tab.Screen
        name={ROUTES.RentalStatus}
        component={RentalStatusScreen}
        options={{ title: "대여 현황" }}
      />
      <Tab.Screen name={ROUTES.Guide} component={GuideScreen} options={{ title: "이용 안내" }} />
      <Tab.Screen name={ROUTES.Inquiry} component={InquiryScreen} options={{ title: "문의" }} />
    </Tab.Navigator>
  );
};
