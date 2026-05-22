import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, PressableProps, StyleSheet, Text } from "react-native";
import { useTheme } from "../hooks/use-theme";

interface Props extends PressableProps {
  children: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

const ThemedButton = ({ children, icon, ...rest }: Props) => {
  const bgColor = useTheme().background;
  const textColor = useTheme().text;
  const primaryColor = useTheme().primary;

  return (
    <Pressable
      {...rest}
      style={({ pressed }) => [
        {
          backgroundColor: pressed ? primaryColor + 90 : primaryColor,
        },
        styles.button,
      ]}
    >
      <Text style={{ color: "white" }}>{children}</Text>
      {icon && (
        <Ionicons
          name={icon}
          size={24}
          color={"white"}
          style={{ marginHorizontal: 5 }}
        />
      )}
    </Pressable>
  );
};

export default ThemedButton;

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 5,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
});
