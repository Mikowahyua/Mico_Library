import { Link } from "expo-router";
import { Utensils } from "lucide-react-native";
import React, { useState } from "react";
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Appbar, Button, Card, Modal, Portal, Text } from "react-native-paper";

export default function RecipeHomeScreen() {
  const [visible, setVisible] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const showModal = (recipe) => {
    setSelectedRecipe(recipe);
    setVisible(true);
  };

  const hideModal = () => setVisible(false);

  const recipes = [
    {
       id: 1,
    title: "Nasi Goreng",
    cover: require("@/assets/images/nasgor.jpg"),
    ingredients: [
      "Nasi seiklasnya",
      "Bawang putih seiklasnya",
      "bawang merah seiklasnya",
      "Telur seiklasnya",
      "Garam seiklasnya",
      "Kecap seiklasnya",
      "1 sdm saus tiram (opsional) ",
      "Minyak untuk menumis",
      "ayam 1 ekor",
      ],

  
      steps: [
        "Panaskan minyak",
        "Tumis bawang merah dan bawang putih sampai harum.",
        "Masukkan telur, orak-arik.",
        "Tambahkan kecap",
        "Masukkan nasi, aduk rata.",
        "Tambahkan kecap manis, saus tiram, garam, Aduk sampai nasi berwarna cokelat merata.",
        " aduk sebentar, lalu angkat.",
        " Lalu sajikan",
      ]
    },
    {
      id: 2,
      title: "Mie Goreng",
        cover: require("@/assets/images/Miegor.jpg"),
      ingredients: [
      "Mie seiklasnya",
      "Bawang putih seiklasnya",
      "bawang merah seiklasnya",
      "Telur seiklasnya",
      "Garam seiklasnya",
      "Kecap seiklasnya",
      "1 sdm saus tiram (opsional) ",
      "Minyak untuk menumis",
      "ayam 1 ekor",
      ],
      steps: [
       "Panaskan minyak",
        "Tumis bawang merah dan bawang putih sampai harum.",
        "Masukkan telur, orak-arik.",
        "Tambahkan kecap",
        "Masukkan Mie yang sudah direbus, aduk rata.",
        "Tambahkan kecap manis, saus tiram, garam, Aduk sampai mie berwarna cokelat merata.",
        " aduk sebentar, lalu angkat.",
        " Lalu sajikan",
      ]
    }
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      
      <Appbar.Header>
        <Appbar.Content title="Resep Masakan" />
        <Link href="/profile" asChild>
          <TouchableOpacity accessibilityRole="button" style={styles.avatarWrap}>
            <Image source={require("@/assets/images/perpus.jpg")} style={styles.avatar} />
          </TouchableOpacity>
        </Link>
        <Utensils size={24} color="white" />
      </Appbar.Header>

      <ScrollView style={{ padding: 16 }}>

        <Text style={styles.sectionTitle}>Resep Populer</Text>

        <View style={styles.grid}>
          {recipes.map((item) => (
            <Card key={item.id} style={styles.card}>
             <Card.Cover source={item.cover} />

              <Card.Content>
                <Text variant="titleMedium">{item.title}</Text>
              </Card.Content>
              <Card.Actions>
                <Button mode="contained" onPress={() => showModal(item)}>
                  Lihat Resep
                </Button>
              </Card.Actions>
            </Card>
          ))}
        </View>

      </ScrollView>

      {/* MODAL SHOW RESEP */}
      <Portal>
        <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={styles.modal}>
          {selectedRecipe && (
            <>
              <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
                {selectedRecipe.title}
              </Text>

              <Text style={{ fontWeight: "bold" }}>Bahan-bahan:</Text>
              {selectedRecipe.ingredients.map((bahan, index) => (
                <Text key={index}>• {bahan}</Text>
              ))}

              <Text style={{ fontWeight: "bold", marginTop: 10 }}>Langkah:</Text>
              {selectedRecipe.steps.map((step, index) => (
                <Text key={index}>{index + 1}. {step}</Text>
              ))}

              <Button style={{ marginTop: 20 }} onPress={hideModal}>
                Tutup
              </Button>
            </>
          )}
        </Modal>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    marginBottom: 16,
  },
  modal: {
    backgroundColor: "white",
    padding: 20,
    margin: 20,
    borderRadius: 10,
  }
  ,
  avatarWrap: {
    marginRight: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  }
});
