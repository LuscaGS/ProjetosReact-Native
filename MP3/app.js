import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from "react-native";

export default function App() {
  const eventDate = new Date("2026-06-24T18:00:00-03:00").getTime();

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [adults, setAdults] = useState(0);
  const [elders, setElders] = useState(0);
  const [children, setChildren] = useState(0);
  const [confirmedGuests, setConfirmedGuests] = useState(null); // estado para guardar confirmação

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const diff = eventDate - now;

    if (diff > 0) {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, minutes, seconds });
    } else {
      setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    }
  };

  useEffect(() => {
    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, []);

  const totalGuests = adults + elders + children;

  const confirmAttendance = () => {
    setConfirmedGuests({
      adults,
      elders,
      children,
      total: totalGuests,
    });
  };

  return (
    <ImageBackground
      source={require("./assets/pexels-luiz-henrique-mendes-1417367475-26604432.jpg")}
      style={styles.container}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>🎊 Arraiá da Alegria 🎊</Text>
        <Text style={styles.subtitle}>Você está convidado pro nosso São João!</Text>

        <Text style={styles.sectionTitle}>📅 Data do Evento:</Text>
        <Text style={styles.date}>24/06/2025 às 18:00</Text>

        <Text style={styles.sectionTitle}>⏳ Contagem Regressiva:</Text>
        <Text style={styles.timer}>
          {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
        </Text>

        <Text style={styles.sectionTitle}>👨‍👩‍👧 Confirme sua presença:</Text>

        <View style={styles.rowBackground}>
          <Text style={styles.rowText}>Adultos:</Text>
          <TouchableOpacity onPress={() => setAdults(adults + 1)} style={styles.button}><Text>+</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => adults > 0 && setAdults(adults - 1)} style={styles.button}><Text>-</Text></TouchableOpacity>
          <Text style={styles.rowText}>{adults}</Text>
        </View>

        <View style={styles.rowBackground}>
          <Text style={styles.rowText}>Idosos:</Text>
          <TouchableOpacity onPress={() => setElders(elders + 1)} style={styles.button}><Text>+</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => elders > 0 && setElders(elders - 1)} style={styles.button}><Text>-</Text></TouchableOpacity>
          <Text style={styles.rowText}>{elders}</Text>
        </View>

        <View style={styles.rowBackground}>
          <Text style={styles.rowText}>Crianças:</Text>
          <TouchableOpacity onPress={() => setChildren(children + 1)} style={styles.button}><Text>+</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => children > 0 && setChildren(children - 1)} style={styles.button}><Text>-</Text></TouchableOpacity>
          <Text style={styles.rowText}>{children}</Text>
        </View>

        <TouchableOpacity onPress={confirmAttendance} style={styles.confirmButton}>
          <Text style={styles.confirmText}>✅ Confirmar Presença</Text>
        </TouchableOpacity>

        {confirmedGuests && (
          <View style={styles.confirmedSection}>
            <Text style={styles.sectionTitle}>🎉 Convidados Confirmados:</Text>
            <Text style={styles.confirmedText}>Adultos: {confirmedGuests.adults}</Text>
            <Text style={styles.confirmedText}>Idosos: {confirmedGuests.elders}</Text>
            <Text style={styles.confirmedText}>Crianças: {confirmedGuests.children}</Text>
            <Text style={styles.confirmedText}>Total: {confirmedGuests.total}</Text>
          </View>
        )}

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, resizeMode: "cover" },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: { fontSize: 30, fontWeight: "bold", color: "#FFD700", marginBottom: 10 },
  subtitle: { fontSize: 18, color: "#fff", marginBottom: 20, textAlign: "center" },
  sectionTitle: { fontSize: 20, fontWeight: "bold", color: "#FF6347", marginTop: 20 },
  date: { fontSize: 18, color: "#fff", marginBottom: 10 },
  timer: { fontSize: 24, fontWeight: "bold", color: "#FFD700", marginBottom: 20 },
  rowBackground: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
    padding: 10,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 10,
  },
  rowText: { color: "#fff", fontWeight: "bold" },
  button: { backgroundColor: "#FFA500", padding: 5, borderRadius: 5, marginHorizontal: 5 },
  confirmButton: { backgroundColor: "#32CD32", padding: 10, borderRadius: 10, marginTop: 15 },
  confirmText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  confirmedSection: { marginTop: 20, alignItems: "center" },
  confirmedText: { color: "#90EE90", fontSize: 18, fontWeight: "bold", marginVertical: 2 },
});
