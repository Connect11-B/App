import { RentalScreen } from "@features/rental/index";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { ROUTES } from "@shared/constants/routes";

const Tab = createBottomTabNavigator();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator initialRouteName={ROUTES.Rental} screenOptions={{ headerShown: false }}>
      <Tab.Screen name={ROUTES.Rental} component={RentalScreen} />
    </Tab.Navigator>
  );
};
