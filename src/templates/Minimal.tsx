import React from 'react';
import { View, Text, StyleSheet } from '@react-pdf/renderer';

interface TemplateProps {
  answers: Record<number, string>;
  themeColor?: string;
}

const styles = StyleSheet.create({
  page: {
    padding: 35,
    backgroundColor: '#FFFFFF',
    fontFamily: 'Helvetica',
    height: '100%',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  profession: {
    fontSize: 10.5,
    fontWeight: 'medium',
    color: '#64748B',
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  divider: {
    width: '100%',
    height: 1.5,
    backgroundColor: '#D4AF37',
    marginTop: 10,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
    fontSize: 8.5,
    color: '#64748B',
    marginTop: 8,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 10.5,
    fontWeight: 'bold',
    color: '#1E293B',
    textTransform: 'uppercase',
    marginTop: 15,
    marginBottom: 8,
    letterSpacing: 1,
  },
  contentBlock: {
    marginBottom: 12,
  },
  blockHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  blockTitle: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#334155',
  },
  blockDate: {
    fontSize: 8.5,
    color: '#94A3B8',
  },
  blockSubtitle: {
    fontSize: 8.5,
    color: '#64748B',
    marginBottom: 4,
  },
  text: {
    fontSize: 9,
    color: '#475569',
    lineHeight: 1.45,
  },
});

export const Minimal: React.FC<TemplateProps> = ({ answers, themeColor }) => {
  const name = answers[1] || "Mamadou Diop";
  const phone = answers[2] || "+221 77 123 45 67";
  const address = answers[3] || "Dakar, Sénégal";
  const degree = answers[4] || "Master en Informatique";
  const profession = answers[5] || "Développeur Full Stack";

  const primaryColor = themeColor || '#D4AF37';

  return (
    <View style={styles.page}>
      {/* Centered Header */}
      <View style={styles.header}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.profession}>{profession}</Text>
        <View style={[styles.divider, { backgroundColor: primaryColor }]} />
      </View>

      {/* Details contact Row */}
      <View style={styles.detailsRow}>
        <Text>📞 {phone}</Text>
        <Text>•</Text>
        <Text>📍 {address}</Text>
        <Text>•</Text>
        <Text>🎓 {degree}</Text>
      </View>

      {/* Summary Section */}
      <Text style={styles.sectionTitle}>Résumé</Text>
      <View style={styles.contentBlock}>
        <Text style={styles.text}>
          Profil minimaliste et pragmatique, orienté sur l'efficacité et la clarté. Titulaire d'un diplôme de type {degree}, j'exerce mes fonctions de {profession} avec rigueur, en veillant constamment à livrer des solutions propres, documentées et performantes.
        </Text>
      </View>

      {/* Experience Section */}
      <Text style={styles.sectionTitle}>Expérience professionnelle</Text>
      
      <View style={styles.contentBlock}>
        <View style={styles.blockHeader}>
          <Text style={styles.blockTitle}>{profession} Senior</Text>
          <Text style={styles.blockDate}>2024 - Présent</Text>
        </View>
        <Text style={styles.blockSubtitle}>Entreprise Globale</Text>
        <Text style={styles.text}>
          Conception d'architectures applicatives fiables. Amélioration des pipelines de développement et animation d'équipes de développeurs.
        </Text>
      </View>

      <View style={styles.contentBlock}>
        <View style={styles.blockHeader}>
          <Text style={styles.blockTitle}>{profession}</Text>
          <Text style={styles.blockDate}>2021 - 2023</Text>
        </View>
        <Text style={styles.blockSubtitle}>Start-up Tech</Text>
        <Text style={styles.text}>
          Développement de nouvelles fonctionnalités produits. Intégration continue, tests unitaires et maintenance applicative.
        </Text>
      </View>

      {/* Formation Section */}
      <Text style={styles.sectionTitle}>Formation</Text>
      <View style={styles.contentBlock}>
        <View style={styles.blockHeader}>
          <Text style={styles.blockTitle}>{degree}</Text>
          <Text style={styles.blockDate}>Promotion 2021</Text>
        </View>
        <Text style={styles.blockSubtitle}>Université de Technologie</Text>
        <Text style={styles.text}>
          Algorithmique avancée, génie logiciel, architectures micro-services et bases de données complexes.
        </Text>
      </View>
    </View>
  );
};
