import { StyleSheet, Dimensions } from 'react-native';
import { theme } from '../constantes/theme';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  conteneurPrincipal: {
    flex: 1,
    backgroundColor: theme.couleurs.arrierePlan,
  },
  enTete: {
    backgroundColor: theme.couleurs.principal,
    paddingVertical: theme.espacement.grand,
    paddingHorizontal: theme.espacement.moyen,
    borderBottomLeftRadius: theme.bordures.rayonGrand,
    borderBottomRightRadius: theme.bordures.rayonGrand,
  },
  titrePrincipal: {
    ...theme.typographie.titre,
    color: theme.couleurs.surface,
    textAlign: 'center',
    marginBottom: theme.espacement.petit
  },
  sousTitre: {
    ...theme.typographie.legende,
    color: theme.couleurs.surface,
    textAlign: 'center',
    opacity: 0.9
  },
  conteneurListe: {
    flex: 1,
    padding: theme.espacement.moyen,
  },
  conteneurRecherche: {
    backgroundColor: theme.couleurs.surface,
    marginBottom: theme.espacement.moyen,
    borderRadius: theme.bordures.rayonMoyen,
    padding: theme.espacement.petit,
  },
  entreeRecherche: {
    padding: theme.espacement.petit,
    fontSize: 16,
    color: theme.couleurs.texte,
  },
  carteFruit: {
    backgroundColor: theme.couleurs.surface,
    borderRadius: theme.bordures.rayonMoyen,
    marginBottom: theme.espacement.moyen,
    padding: theme.espacement.moyen,
    borderLeftWidth: 4,
  },
  enTeteCarte: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.espacement.moyen,
  },
  emojiFruit: {
    fontSize: 32,
    marginRight: theme.espacement.moyen,
  },
  contenuCarte: {
    flex: 1,
  },
  nomFruit: {
    ...theme.typographie.sousTitre,
    color: theme.couleurs.texte,
    marginBottom: 4,
  },
  caloriesFruit: {
    ...theme.typographie.legende,
    color: theme.couleurs.texteSecondaire,
  },
  conteneurAvantages: {
    borderTopWidth: 1,
    borderTopColor: theme.couleurs.bordure,
    paddingTop: theme.espacement.moyen,
  },
  titreAvantages: {
    ...theme.typographie.legende,
    fontWeight: '600',
    color: theme.couleurs.texte,
    marginBottom: theme.espacement.petit,
  },
  avantageItem: {
    ...theme.typographie.legende,
    color: theme.couleurs.texteSecondaire,
    marginBottom: 4,
    lineHeight: 18,
  },
  listeVide: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.espacement.tresGrand,
  },
  texteListeVide: {
    ...theme.typographie.corps,
    color: theme.couleurs.texteSecondaire,
    textAlign: 'center',
  },
  fondModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contenuModal: {
    backgroundColor: theme.couleurs.surface,
    borderRadius: theme.bordures.rayonGrand,
    padding: theme.espacement.grand,
    width: width * 0.9,
    maxHeight: height * 0.8,
  },
  enTeteModal: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.espacement.moyen,
  },
  emojiModal: {
    fontSize: 40,
    marginRight: theme.espacement.moyen,
  },
  titreModal: {
    ...theme.typographie.titre,
    color: theme.couleurs.texte,
    flex: 1,
  },
  badgeCalories: {
    backgroundColor: theme.couleurs.principal + '20',
    paddingHorizontal: theme.espacement.moyen,
    paddingVertical: theme.espacement.petit,
    borderRadius: theme.bordures.rayonMoyen,
    alignSelf: 'flex-start',
    marginBottom: theme.espacement.moyen,
  },
  texteCalories: {
    ...theme.typographie.legende,
    color: theme.couleurs.principal,
    fontWeight: '600',
  },
  sectionModal: {
    marginBottom: theme.espacement.moyen,
  },
  sousTitreModal: {
    ...theme.typographie.sousTitre,
    color: theme.couleurs.texte,
    marginBottom: theme.espacement.petit,
  },
  texteModal: {
    ...theme.typographie.corps,
    color: theme.couleurs.texteSecondaire,
    lineHeight: 20,
  },
  boutonFermer: {
    backgroundColor: theme.couleurs.principal,
    padding: theme.espacement.moyen,
    borderRadius: theme.bordures.rayonMoyen,
    alignItems: 'center',
    marginTop: theme.espacement.moyen,
  },
  texteBouton: {
    ...theme.typographie.corps,
    color: theme.couleurs.surface,
    fontWeight: '600',
  }
});