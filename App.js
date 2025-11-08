import React, { useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TextInput, 
  TouchableOpacity,
  Modal,
  ScrollView,
  StyleSheet,
  Dimensions,
  StatusBar,
  Platform
} from 'react-native';

const { width, height } = Dimensions.get('window');

// Données des fruits
const donneesFruits = [
  {
    id: 1,
    nom: 'Pomme',
    calories: 52,
    avantages: ['Riche en fibres et pectine', 'Coupe-faim naturel efficace', 'Faible index glycémique'],
    conseils: 'Consommez avec la peau pour plus de fibres',
    emoji: '🍎',
    couleur: '#FF6B6B'
  },
  {
    id: 2,
    nom: 'Pamplemousse',
    calories: 42,
    avantages: ['Brûle-graisse naturel reconnu', 'Riche en vitamine C', 'Régule la glycémie'],
    conseils: 'À consommer au petit déjeuner',
    emoji: '🍊',
    couleur: '#FFA726'
  },
  {
    id: 3,
    nom: 'Baies (Myrtilles, Framboises)',
    calories: 57,
    avantages: ['Antioxydants puissants', 'Faible index glycémique', 'Riche en fibres'],
    conseils: 'Myrtilles, framboises, mûres',
    emoji: '🫐',
    couleur: '#7E57C2'
  },
  {
    id: 4,
    nom: 'Pastèque',
    calories: 30,
    avantages: ['95% d\'eau - très léger', 'Très peu calorique', 'Effet satiétogène'],
    conseils: 'Idéal en collation',
    emoji: '🍉',
    couleur: '#EF5350'
  },
  {
    id: 5,
    nom: 'Kiwi',
    calories: 61,
    avantages: ['Riche en vitamine C', 'Facilite la digestion', 'Aide à brûler les graisses'],
    conseils: 'Consommez le kiwi bien mûr',
    emoji: '🥝',
    couleur: '#9CCC65'
  },
  {
    id: 6,
    nom: 'Orange',
    calories: 47,
    avantages: ['Riche en fibres solubles', 'Boost le métabolisme', 'Vitamine C énergisante'],
    conseils: 'Préférez le fruit entier au jus',
    emoji: '🍊',
    couleur: '#FF9800'
  },
  {
    id: 7,
    nom: 'Fraise',
    calories: 32,
    avantages: ['Antioxydants puissants', 'Anti-inflammatoire naturel', 'Faible en sucre'],
    conseils: 'De saison de mai à juillet',
    emoji: '🍓',
    couleur: '#F44336'
  },
  {
    id: 8,
    nom: 'Ananas',
    calories: 50,
    avantages: ['Contient de la bromélaïne', 'Aide à digérer les protéines', 'Effet détoxifiant'],
    conseils: 'Consommez le cœur riche en fibres',
    emoji: '🍍',
    couleur: '#FFEB3B'
  }
];

// Styles
const styles = StyleSheet.create({
  conteneurPrincipal: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  enTete: {
    backgroundColor: '#4CAF50',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  titrePrincipal: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 6
  },
  sousTitre: {
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
    opacity: 0.9
  },
  conteneurListe: {
    flex: 1,
    padding: 16,
  },
  conteneurRecherche: {
    backgroundColor: 'white',
    marginBottom: 16,
    borderRadius: 12,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  entreeRecherche: {
    padding: 12,
    fontSize: 16,
    color: '#2E3439',
  },
  carteFruit: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  enTeteCarte: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  emojiFruit: {
    fontSize: 32,
    marginRight: 16,
  },
  contenuCarte: {
    flex: 1,
  },
  nomFruit: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E3439',
    marginBottom: 4,
  },
  caloriesFruit: {
    fontSize: 14,
    color: '#666666',
  },
  conteneurAvantages: {
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 12,
  },
  titreAvantages: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2E3439',
    marginBottom: 8,
  },
  avantageItem: {
    fontSize: 13,
    color: '#555555',
    marginBottom: 4,
    lineHeight: 18,
  },
  listeVide: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  texteListeVide: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  fondModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  contenuModal: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: width * 0.9,
    maxHeight: height * 0.8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  enTeteModal: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  emojiModal: {
    fontSize: 40,
    marginRight: 16,
  },
  titreModal: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2E3439',
    flex: 1,
  },
  badgeCalories: {
    backgroundColor: '#E8F5E8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  texteCalories: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  sectionModal: {
    marginBottom: 16,
  },
  sousTitreModal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E3439',
    marginBottom: 8,
  },
  texteModal: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 20,
    marginBottom: 4,
  },
  boutonFermer: {
    backgroundColor: '#4CAF50',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  texteBouton: {
    fontSize: 16,
    color: 'white',
    fontWeight: '600',
  }
});

// Composant CarteFruit
const CarteFruit = ({ fruit, onAppuyer }) => {
  return (
    <TouchableOpacity 
      style={[styles.carteFruit, { borderLeftColor: fruit.couleur }]}
      onPress={onAppuyer}
      activeOpacity={0.7}
    >
      <View style={styles.enTeteCarte}>
        <Text style={styles.emojiFruit}>{fruit.emoji}</Text>
        <View style={styles.contenuCarte}>
          <Text style={styles.nomFruit}>{fruit.nom}</Text>
          <Text style={styles.caloriesFruit}>{fruit.calories} kcal/100g</Text>
        </View>
      </View>
      
      <View style={styles.conteneurAvantages}>
        <Text style={styles.titreAvantages}>Bienfaits :</Text>
        {fruit.avantages.slice(0, 2).map((avantage, index) => (
          <Text key={index} style={styles.avantageItem}>• {avantage}</Text>
        ))}
        {fruit.avantages.length > 2 && (
          <Text style={styles.avantageItem}>• ... et {fruit.avantages.length - 2} autres bienfaits</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

// Composant Header
const Header = () => {
  return (
    <View style={styles.enTete}>
      <Text style={styles.titrePrincipal}>🍎 Fruits Minceur</Text>
      <Text style={styles.sousTitre}>
        Découvrez les fruits qui vous aident à perdre du poids
      </Text>
    </View>
  );
};

// Composant principal App
export default function App() {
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
      <StatusBar 
        barStyle="light-content" 
        backgroundColor="#4CAF50" 
        translucent={true}
      />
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
              {requeteRecherche ? `Aucun fruit trouvé pour "${requeteRecherche}"` : 'Chargement des fruits...'}
            </Text>
          </View>
        )}

        {/* Modal des détails */}
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.fondModal}>
            <View style={styles.contenuModal}>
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

                    <View style={styles.sectionModal}>
                      <Text style={styles.sousTitreModal}>Comment le consommer :</Text>
                      <Text style={styles.texteModal}>
                        • En collation entre les repas{'\n'}
                        • Au petit déjeuner{'\n'}
                        • Avant l'entraînement{'\n'}
                        • Combiné avec des protéines
                      </Text>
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
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
}