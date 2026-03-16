import React, { useState } from "react";
import {
  Alert,
  Image,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function Bmi() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState("0.00");
  const [resultText, setResultText] = useState("");
  const handleResetPress = () => {
    Keyboard.dismiss();
    setWeight("");
    setHeight("");
    setResult("0.00");
    setResultText("");
  };
  const handleCalPress = () => {
    Keyboard.dismiss();

    if (weight.length === 0 || height.length === 0) {
      Alert.alert("คำเตือน", "กรุณากรอกข้อมูลให้ครบ");
      return;
    }
    if (weight === "0" || height === "0") {
      Alert.alert("คำเตือน", "กรุณาป้อนน้ำหนักและส่วนสูงมากกว่า 0");
      return;
    }

    let heightValue = parseFloat(height) / 100;
    let weightValue = parseFloat(weight);
    let bmiValue = weightValue / (heightValue * heightValue);
    setResult(bmiValue.toFixed(2));
    if (bmiValue < 18.5) {
      setResultText("ผอม");
    } else if (bmiValue < 25) {
      setResultText("ปกติ");
    } else {
      setResultText("อ้วน");
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Image
          source={require("@/assets/images/bmilogo.png")}
          style={{ width: 120, height: 120, marginTop: 20 }}
        />
        <View style={styles.cardInput}>
          <Text style={styles.lableInput}>ป้อนน้ำหนัก (kg)</Text>
          <TextInput
            placeholder="น้ำหนัก"
            style={[styles.textInput]}
            keyboardType="numeric"
            value={weight}
            onChangeText={setWeight}
          />
          <Text style={styles.lableInput}>ป้อนส่วนสูง (cm)</Text>
          <TextInput
            placeholder="ส่วนสูง"
            style={[styles.textInput]}
            keyboardType="numeric"
            value={height}
            onChangeText={setHeight}
          />
          <View style={{ flexDirection: "row", marginTop: 20, gap: 10 }}>
            <TouchableOpacity
              style={styles.btnReset}
              onPress={handleResetPress}
            >
              <Text style={{ color: "white", fontFamily: "Kanit_400Regular" }}>
                รีเซ็ต
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btnCalculate}
              onPress={handleCalPress}
            >
              <Text style={{ color: "white", fontFamily: "Kanit_400Regular" }}>
                คํานวณ
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.cardResult}>
          <Text style={{ fontSize: 18, fontFamily: "Kanit_700Bold" }}>BMI</Text>
          <Text style={{ fontSize: 18, fontFamily: "Kanit_700Bold" }}>
            {result}
          </Text>
          <Text style={{ fontSize: 18, fontFamily: "Kanit_700Bold" }}>
            ผลลัพธ์: {resultText}
          </Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  cardResult: {
    backgroundColor: "white",
    width: "80%",
    padding: 20,
    borderRadius: 10,
    shadowColor: "black",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.25,
    elevation: 5,
    alignItems: "center",
    marginTop: 20,
  },
  btnReset: {
    backgroundColor: "red",
    flex: 1,
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.25,
    elevation: 5,
  },
  btnCalculate: {
    backgroundColor: "green",
    flex: 4,
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.25,
    elevation: 5,
  },
  textInput: {
    backgroundColor: "white",
    width: "100%",
    padding: 10,
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 5,
    shadowColor: "black",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.25,
    elevation: 5,
    marginVertical: 10,
  },
  lableInput: {
    fontFamily: "Kanit_400Regular",
    fontSize: 16,
  },
  cardInput: {
    backgroundColor: "white",
    width: "80%",
    padding: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.25,
    elevation: 5,
    marginTop: 20,
  },
  container: {
    flex: 1,
    alignItems: "center",
  },
});
