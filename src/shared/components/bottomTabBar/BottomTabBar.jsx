import { Ionicons } from "@expo/vector-icons";
import { ROUTES } from "@shared/constants/routes";
import {
  FONT_SIZE,
  FONT_WEIGHT,
  GRAY,
  LINE_HEIGHT,
  PALETTE,
  SIZES,
  SPACING,
} from "@shared/constants/theme";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TAB_ITEMS = [
  {
    name: ROUTES.Rental,
    label: "물품대여",
    icon: "cube-outline",
  },
  {
    name: ROUTES.RentalStatus,
    label: "대여 현황",
    icon: "clipboard-outline",
  },
  {
    name: ROUTES.Guide,
    label: "이용 안내",
    icon: "information-circle-outline",
  },
  {
    name: ROUTES.Inquiry,
    label: "문의",
    icon: "chatbox-ellipses-outline",
  },
];

const TAB_META_BY_ROUTE = Object.fromEntries(TAB_ITEMS.map(item => [item.name, item]));

const TAB_ICON_SIZE = 22;

/**
 * 하단 네비게이션 탭 바 컴포넌트
 * React Navigation custom tabBar와 단독 제어 모드 모두 지원
 *
 * @param {object} [state] - React Navigation 탭 상태
 * @param {object} [descriptors] - React Navigation 라우트 디스크립터
 * @param {object} [navigation] - React Navigation 네비게이션 객체
 * @param {{ bottom?: number }} [insets] - SafeArea 여백 객체
 * @param {string} [activeTab] - 단독 사용 시 활성화된 탭 이름
 * @param {(tabName: string) => void} [onTabPress] - 단독 사용 시 탭 클릭 콜백
 * @param {Array<{ name: string, label: string, icon: string }>} [tabs] - 단독 사용 시 커스텀 탭 목록
 * @param {boolean} [safeAreaBottom=true] - 하단 SafeArea 여백 적용 여부
 * @param {object} [style] - 컨테이너 추가 스타일
 */
export const BottomTabBar = ({
  state,
  descriptors,
  navigation,
  insets: propInsets,
  activeTab = ROUTES.Rental,
  onTabPress,
  tabs = TAB_ITEMS,
  safeAreaBottom = true,
  style,
}) => {
  const safeAreaInsets = useSafeAreaInsets();
  const bottomInset = safeAreaBottom ? (propInsets?.bottom ?? safeAreaInsets.bottom) : 0;

  if (state && descriptors) {
    const focusedRoute = state.routes[state.index];
    const focusedOptions = descriptors[focusedRoute.key]?.options;
    if (focusedOptions?.tabBarStyle?.display === "none") {
      return null;
    }
  }

  const items = state
    ? state.routes.map((route, index) => {
        const options = descriptors?.[route.key]?.options ?? {};
        const meta = TAB_META_BY_ROUTE[route.name];
        const isFocused = state.index === index;

        const label =
          typeof options.tabBarLabel === "string"
            ? options.tabBarLabel
            : (options.title ?? meta?.label ?? route.name);

        const onPress = () => {
          const event = navigation?.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event?.defaultPrevented) {
            navigation?.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation?.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        return {
          key: route.key,
          label,
          iconName: meta?.icon ?? "ellipse-outline",
          renderCustomIcon: options.tabBarIcon,
          isFocused,
          accessibilityLabel: options.tabBarAccessibilityLabel ?? label,
          testID: options.tabBarButtonTestID,
          onPress,
          onLongPress,
        };
      })
    : tabs.map(tab => {
        const isFocused = activeTab === tab.name;

        return {
          key: tab.name,
          label: tab.label,
          iconName: tab.icon,
          isFocused,
          accessibilityLabel: tab.label,
          onPress: () => onTabPress?.(tab.name),
        };
      });

  return (
    <View style={[styles.container, { paddingBottom: bottomInset }, style]}>
      <View style={styles.tabRow}>
        {items.map(item => {
          const color = item.isFocused ? PALETTE.textBrand : GRAY[500];

          return (
            <Pressable
              key={item.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: item.isFocused }}
              accessibilityLabel={item.accessibilityLabel}
              testID={item.testID}
              onPress={item.onPress}
              onLongPress={item.onLongPress}
              style={({ pressed }) => [styles.tabItem, pressed && styles.pressed]}
            >
              {item.renderCustomIcon ? (
                item.renderCustomIcon({
                  focused: item.isFocused,
                  color,
                  size: TAB_ICON_SIZE,
                })
              ) : (
                <Ionicons name={item.iconName} size={TAB_ICON_SIZE} color={color} />
              )}
              <Text
                numberOfLines={1}
                style={[styles.label, { color }, item.isFocused && styles.labelActive]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: PALETTE.surface,
    borderTopWidth: 1,
    borderTopColor: PALETTE.border,
    shadowColor: PALETTE.black,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 8,
  },
  tabRow: {
    height: SIZES.bottomTabHeight,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  tabItem: {
    flex: 1,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
    paddingVertical: SPACING.xs,
  },
  label: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.medium,
    lineHeight: LINE_HEIGHT.xs,
  },
  labelActive: {
    fontWeight: FONT_WEIGHT.semiBold,
  },
  pressed: {
    opacity: 0.7,
  },
});
