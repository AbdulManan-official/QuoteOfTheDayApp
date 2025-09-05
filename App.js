import React, { useState, useRef } from "react";
import { StyleSheet, View, Text, Pressable, Animated } from "react-native";

const quotes = [
  "Believe you can and you're halfway there.",
  "Your limitation—it’s only your imagination.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Dream it. Wish it. Do it.",
  "Don’t stop when you’re tired. Stop when you’re done.",
  "Wake up with determination. Go to bed with satisfaction.",
];

export default function App() {
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const showNewQuote = () => {
    const newQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setCurrentQuote(newQuote);
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable style={styles.container} onPress={showNewQuote}>
      <Animated.Text style={[styles.quote, { opacity: fadeAnim }]}>
        {currentQuote}
      </Animated.Text>
      <Text style={styles.hint}>Tap anywhere for a new quote</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  quote: {
    fontSize: 26,
    fontWeight: "700",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 60,
    lineHeight: 36,
  },
  hint: {
    fontSize: 16,
    color: "#fca311",
    position: "absolute",
    bottom: 50,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});
