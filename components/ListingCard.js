import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../constants/colors";

const CATEGORY_ICONS = {
  "Restaurant": "🍽️",
  "Retail": "🛍️",
  "Health & Wellness": "🧘",
  "Technology": "💻",
  "Construction": "🔨",
  "Finance": "💰",
  "Education": "📚",
  "Beauty & Personal Care": "💅",
  "Other": "📋",
};

export default function ListingCard({ business }) {
  const { name, category, description } = business;
  const icon = CATEGORY_ICONS[category] || "📋";

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.icon}>{icon}</Text>
        <View style={styles.headerText}>
          <Text style={styles.name} numberOfLines={1}>{name}</Text>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>{category}</Text>
          </View>
        </View>
      </View>
      {description ? (
        <Text style={styles.description} numberOfLines={2}>{description}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  icon: { fontSize: 28, marginRight: 12 },
  headerText: { flex: 1 },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 4,
  },
  categoryPill: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.primary + "15",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  categoryText: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: "600",
  },
  description: {
    fontSize: 13,
    color: COLORS.textLight,
    lineHeight: 18,
  },
});