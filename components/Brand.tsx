import { View, Text } from "react-native";
import { s } from "../lib/styles";

export default function Brand({ subtitle }: { subtitle?: string }) {
  return (
    <View>
    <View style={s.logo}>
    <Text style={s.logoText}>K</Text>
    </View>
    <Text style={s.title}>Kxai bot</Text>
      {subtitle ? <Text style={s.sub}>{subtitle}</Text> : null}
    </View>
    );
}
