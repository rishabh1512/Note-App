import { useTheme } from "@/context/ThemeContext";
import { getColors } from "@/utils/colors";
import { useMemo } from "react";
import Svg, { G, Path } from "react-native-svg";

function BackIcon() {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  return (
    <Svg width="12px" height="12px" viewBox="0 0 24 24" fill="none">
      <Path
        d="M15 19L8 12L15 5"
        stroke={colors.text}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ThemeIcon() {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  return (
    <Svg width="21px" height="21px" viewBox="0 0 24 24" fill={colors.icon}>
      <G
        id="🔍-Product-Icons"
        stroke="none"
        strokeWidth="1"
        fill="none"
        fillRule="evenodd"
      >
        <G
          id="ic_fluent_dark_theme_24_regular"
          fill={colors.icon}
          fillRule="nonzero"
        >
          <Path
            d="M12,22 C17.5228475,22 22,17.5228475 22,12 C22,6.4771525 17.5228475,2 12,2 C6.4771525,2 2,6.4771525 2,12 C2,17.5228475 6.4771525,22 12,22 Z M12,20.5 L12,3.5 C16.6944204,3.5 20.5,7.30557963 20.5,12 C20.5,16.6944204 16.6944204,20.5 12,20.5 Z"
            id="🎨-Color"
          ></Path>
        </G>
      </G>
    </Svg>
  );
}

function CreateIcon() {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  return (
    <Svg
      width="12px"
      height="15px"
      fill={colors.icon}
      viewBox="0 0 349 349"
      stroke={colors.icon}
      style={{ position: "relative", zIndex: 2 }}
    >
      <Path d="M349.03,141.226v66.579c0,5.012-4.061,9.079-9.079,9.079H216.884v123.067c0,5.019-4.067,9.079-9.079,9.079h-66.579 c-5.009,0-9.079-4.061-9.079-9.079V216.884H9.079c-5.016,0-9.079-4.067-9.079-9.079v-66.579c0-5.013,4.063-9.079,9.079-9.079 h123.068V9.079c0-5.018,4.069-9.079,9.079-9.079h66.579c5.012,0,9.079,4.061,9.079,9.079v123.068h123.067 C344.97,132.147,349.03,136.213,349.03,141.226z"></Path>
    </Svg>
  );
}

function ClearIcon() {
  return (
    <Svg width="12px" height="12px" viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 6L6 18M6 6L18 18"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function EditIcon() {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  return (
    <Svg
      viewBox="-2.56 0 89.725 89.725"
      fill={colors.icon}
      stroke={colors.icon}
      width="12px"
      height="15px"
    >
      <G transform="translate(-1020.3 -668.175)">
        <Path
          d="M1066.1,682.8l-34.8,34.8a3.858,3.858,0,0,0-1.1,2.2l-.8,10.1a2.488,2.488,0,0,0,2.8,2.8l9.8-.8a3.857,3.857,0,0,0,2.2-1.1l35-35a3.041,3.041,0,0,0,.3-4.3l-9.1-9.1A3.052,3.052,0,0,0,1066.1,682.8Z"
          fill={colors.icon}
          stroke={colors.background}
          strokeMiterlimit="10"
          strokeWidth="4"
        ></Path>
        <Path
          d="M1079.6,690.2l-7.8-7.8a3.684,3.684,0,0,1,0-5.3l5.8-5.8a3.684,3.684,0,0,1,5.3,0l7.8,7.8a3.684,3.684,0,0,1,0,5.3l-5.8,5.8A3.869,3.869,0,0,1,1079.6,690.2Z"
          fill={colors.icon}
          stroke={colors.background}
          strokeLinecap="round"
          strokeMiterlimit="10"
          strokeWidth="4"
        ></Path>
        <Path
          d="M1098.6,755.9h-72a4.268,4.268,0,0,1-4.3-4.3v-3.3a4.268,4.268,0,0,1,4.3-4.3h72a4.268,4.268,0,0,1,4.3,4.3v3.3A4.268,4.268,0,0,1,1098.6,755.9Z"
          fill={colors.icon}
          stroke={colors.icon}
          strokeLinecap="round"
          strokeMiterlimit="10"
          strokeWidth="4"
        ></Path>
        <Path
          d="M1103.5,739.8"
          fill={colors.icon}
          stroke={colors.icon}
          strokeLinecap="round"
          strokeMiterlimit="10"
          strokeWidth="4"
        ></Path>
      </G>
    </Svg>
  );
}

function DeleteIcon() {
  const { isDarkMode } = useTheme();
  const colors = useMemo(() => getColors(isDarkMode), [isDarkMode]);
  return (
    <Svg
      viewBox="0 -0.5 21 21"
      fill={colors.background}
      stroke={colors.background}
      width="12px"
      height="15px"
    >
      <G
        id="Page-1"
        stroke="none"
        strokeWidth="1"
        fill="none"
        fillRule="evenodd"
      >
        <G
          id="Dribbble-Light-Preview"
          transform="translate(-179.000000, -360.000000)"
          fill={colors.icon}
        >
          <G id="icons" transform="translate(56.000000, 160.000000)">
            <Path d="M130.35,216 L132.45,216 L132.45,208 L130.35,208 L130.35,216 Z M134.55,216 L136.65,216 L136.65,208 L134.55,208 L134.55,216 Z M128.25,218 L138.75,218 L138.75,206 L128.25,206 L128.25,218 Z M130.35,204 L136.65,204 L136.65,202 L130.35,202 L130.35,204 Z M138.75,204 L138.75,200 L128.25,200 L128.25,204 L123,204 L123,206 L126.15,206 L126.15,220 L140.85,220 L140.85,206 L144,206 L144,204 L138.75,204 Z"></Path>
          </G>
        </G>
      </G>
    </Svg>
  );
}

export { BackIcon, ThemeIcon, CreateIcon, ClearIcon, EditIcon, DeleteIcon };
