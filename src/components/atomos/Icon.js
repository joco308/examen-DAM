import { Ionicons } from "react-native";
import { colors } from "../../theme";

export default function Icon({name, size=20,color=colors.text}){
    return <Ionicons name={name} size={size} color={color}/>;
}