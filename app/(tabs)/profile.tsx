import React from "react";
import { Image, StyleSheet, View, TouchableOpacity } from "react-native";
import { Link, router } from "expo-router";
import { Appbar, Button, Card, Divider, Text } from "react-native-paper";
import { ArrowLeft, LogOut } from "lucide-react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Appbar.Header>
        {/* Panah ke Beranda */}
        <Link href="/beranda" asChild>
          <TouchableOpacity style={styles.iconButton}>
            <ArrowLeft size={24} color="#000" />
          </TouchableOpacity>
        </Link>

        <Appbar.Content title="Profile" />

        {/* Logout ke Landing */}
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => router.replace("/landing")}
        >
          <LogOut size={22} color="#000" />
        </TouchableOpacity>
      </Appbar.Header>

      {/* PROFILE HEADER */}
      <View style={styles.header}>
        <Image
          source={require("@/assets/images/perpus.jpg")}
          style={styles.avatarLarge}
        />
        <Text variant="titleLarge" style={styles.name}>
          miko
        </Text>
        <Text variant="bodyMedium" style={styles.email}>
          miko@example.com
        </Text>
        <Button mode="contained" style={styles.editButton}>
          Edit Profile
        </Button>
      </View>

      <Divider />

      {/* MENU */}
      <View style={styles.sections}>
        <Card style={styles.card}>
          <Card.Title title="Buku Saya" subtitle="Daftar buku yang dipinjam" />
        </Card>

        <Card style={styles.card}>
          <Card.Title
            title="Riwayat Peminjaman"
            subtitle="Lihat transaksi sebelumnya"
          />
        </Card>

        <Card style={styles.card}>
          <Card.Title
            title="Pengaturan"
            subtitle="Notifikasi, akun, bantuan"
          />
        </Card>
      </View>
    </View>
  );
}

/* STYLES */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  iconButton: {
    paddingHorizontal: 12,
  },
  header: {
    alignItems: "center",
    paddingVertical: 24,
  },
  avatarLarge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 12,
  },
  name: {
    marginTop: 4,
    fontWeight: "600",
  },
  email: {
    color: "#666",
    marginBottom: 12,
  },
  editButton: {
    width: 160,
  },
  sections: {
    padding: 16,
  },
  card: {
    marginBottom: 12,
  },
});
