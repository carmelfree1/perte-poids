import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../styles/styles';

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

export default Header;