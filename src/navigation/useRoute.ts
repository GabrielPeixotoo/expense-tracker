import { RouteProp, useRoute as useNativeRoute } from "@react-navigation/native";
import { RootStackParamList } from "./types";

export function useRoute<T extends keyof RootStackParamList>() {
  return useNativeRoute<RouteProp<RootStackParamList, T>>();
}
