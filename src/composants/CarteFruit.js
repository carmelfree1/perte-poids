import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../styles/styles';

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

export default CarteFruit;