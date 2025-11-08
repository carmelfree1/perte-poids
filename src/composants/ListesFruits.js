import React, { useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TextInput, 
  Modal,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { donneesFruits } from '../donnees/donneesFruits';
import CarteFruit from './CarteFruit';
import Header from './Header';
import { styles } from '../styles/styles';

const ListeFruits = () => {
  const [requeteRecherche, setRequeteRecherche] = useState('');
  const [fruitSelectionne, setFruitSelectionne] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const fruitsFiltres = donneesFruits.filter(fruit =>
    fruit.nom.toLowerCase().includes(requeteRecherche.toLowerCase())
  );

  const gererAppuiFruit = (fruit) => {
    setFruitSelectionne(fruit);
    setModalVisible(true);
  };

  const rendreElementFruit = ({ item }) => (
    <CarteFruit fruit={item} onAppuyer={() => gererAppuiFruit(item)} />
  );

  return (
    <View style={styles.conteneurPrincipal}>
      <Header />
      
      <View style={styles.conteneurListe}>
        {/* Barre de recherche */}
        <View style={styles.conteneurRecherche}>
          <TextInput
            style={styles.entreeRecherche}
            placeholder="Rechercher un fruit..."
            placeholderTextColor="#999"
            value={requeteRecherche}
            onChangeText={setRequeteRecherche}
          />
        </View>

        {/* Liste des fruits */}
        {fruitsFiltres.length > 0 ? (
          <FlatList
            data={fruitsFiltres}
            renderItem={rendreElementFruit}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        ) : (
          <View style={styles.listeVide}>
            <Text style={styles.texteListeVide}>
              Aucun fruit trouvé pour "{requeteRecherche}"
            </Text>
          </View>
        )}

        {/* Modal des détails */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <TouchableOpacity 
            style={styles.fondModal}
            activeOpacity={1}
            onPress={() => setModalVisible(false)}
          >
            <TouchableOpacity 
              style={styles.contenuModal}
              activeOpacity={1}
              onPress={(e) => e.stopPropagation()}
            >
              <ScrollView showsVerticalScrollIndicator={false}>
                {fruitSelectionne && (
                  <>
                    <View style={styles.enTeteModal}>
                      <Text style={styles.emojiModal}>{fruitSelectionne.emoji}</Text>
                      <Text style={styles.titreModal}>{fruitSelectionne.nom}</Text>
                    </View>
                    
                    <View style={styles.badgeCalories}>
                      <Text style={styles.texteCalories}>
                        {fruitSelectionne.calories} calories pour 100g
                      </Text>
                    </View>
                    
                    <View style={styles.sectionModal}>
                      <Text style={styles.sousTitreModal}>Bienfaits pour la perte de poids :</Text>
                      {fruitSelectionne.avantages.map((avantage, index) => (
                        <Text key={index} style={styles.texteModal}>• {avantage}</Text>
                      ))}
                    </View>

                    <View style={styles.sectionModal}>
                      <Text style={styles.sousTitreModal}>Conseil pratique :</Text>
                      <Text style={styles.texteModal}>{fruitSelectionne.conseils}</Text>
                    </View>
                  </>
                )}
                
                <TouchableOpacity
                  style={styles.boutonFermer}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.texteBouton}>Fermer</Text>
                </TouchableOpacity>
              </ScrollView>
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>
      </View>
    </View>
  );
};

export default ListeFruits;