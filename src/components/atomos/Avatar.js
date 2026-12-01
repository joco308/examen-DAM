import { Image } from "react-native";

export default function Avatar({uri, size = 44}){
    return (<Image
        source={{url}}
        style={{width:size, height: size, borderRadius: size/2}}
    />);
}