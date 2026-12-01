import { Text } from "react-native";
import { colors } from "../../theme";

export default function AppText({children, size=15, bold, color= colors.text, style}){
    return (
        <Text style={[{fontSize:size, color, fontWeight:bold?"700":"400"},style]}>
            {children}
        </Text>
    );
}