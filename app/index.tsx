import { router } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
export default function Index() {
  // ใช้ useEffect เพื่อหน่วงเวลาหน้าจอ 3 วิ แล้วเปลี่ยนไปหน้า BMI
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/bmi");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/bmilogo.png")}
        style={styles.imgLogo}
      />
      <Text style={(styles.appName, { fontSize: 40 })}>BMI Calculator</Text>
      <Text style={(styles.appName, { fontSize: 30 })}>คำนวณ: BMI</Text>
      <ActivityIndicator
        size="large"
        color={"#000"}
        style={{ marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  appName: {
    marginTop: 20,
    fontFamily: "Kanit_700Bold",
  },
  imgLogo: { width: 120, height: 120 },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "lightgray",
  },
});
