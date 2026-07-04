const tintColorLight = "#007AFF";
const tintColorDark = "#FFFFFF";

export default {
  light: {
    text: "#000000",
    background: "#FFFFFF",
    tint: tintColorLight,
    tabIconDefault: "#C7C7CC",
    tabIconSelected: tintColorLight,
    
    // Custom Premium Form Overrides
    secondaryText: "#636366",
    inputBg: "#F2F2F7",
    inputBorder: "#E5E5EA",
    inputFocus: "#000000",
    buttonBg: "#000000",
    buttonText: "#FFFFFF",
    accent: "#007AFF",
  },
  dark: {
    text: "#FFFFFF",
    background: "#000000",
    tint: tintColorDark,
    tabIconDefault: "#48484A",
    tabIconSelected: tintColorDark,
    
    // Custom Premium Form Overrides
    secondaryText: "#8E8E93",
    inputBg: "#1C1C1E",
    inputBorder: "#2C2C2E",
    inputFocus: "#FFFFFF",
    buttonBg: "#FFFFFF",
    buttonText: "#000000",
    accent: "#0A84FF", // Brighter Apple system blue for accessibility on pure dark layers
  },
};