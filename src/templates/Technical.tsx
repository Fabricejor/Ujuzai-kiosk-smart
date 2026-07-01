import React from 'react';
import { View, Text, StyleSheet } from '@react-pdf/renderer';

interface TemplateProps {
  answers: Record<number, string>;
  themeColor?: string;
}

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    fontFamily: 'Helvetica',
    height: '100%',
  },
  leftSidebar: {
    width: '24%',
    backgroundColor: '#0F172A',
    color: '#FFFFFF',
    padding: 15,
    height: '100%',
  },
  sidebarAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    alignSelf: 'center',
  },
  avatarLetter: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: 'bold',
  },
  sidebarHeader: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#D4AF37',
    textTransform: 'uppercase',
    marginTop: 15,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    paddingBottom: 2,
  },
  sidebarText: {
    fontSize: 8,
    color: '#94A3B8',
    marginBottom: 5,
    lineHeight: 1.3,
  },
  mainContent: {
    flex: 1,
    padding: 20,
  },
  header: {
    borderBottomWidth: 1.5,
    borderBottomColor: '#3B82F6',
    paddingBottom: 8,
    marginBottom: 15,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    textTransform: 'uppercase',
  },
  profession: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginTop: 4,
    textTransform: 'uppercase',
  },
  sectionTitle: {
    fontSize: 10.5,
    fontWeight: 'bold',
    color: '#0E5A6F',
    textTransform: 'uppercase',
    marginTop: 12,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
    paddingBottom: 2,
  },
  contentBlock: {
    marginBottom: 10,
  },
  blockTitle: {
    fontSize: 9.5,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  blockSubtitle: {
    fontSize: 8,
    color: '#64748B',
    marginBottom: 3,
  },
  text: {
    fontSize: 8.5,
    color: '#475569',
    lineHeight: 1.45,
  },
  techPillsRow: {
    flexDirection: 'row',
    gap: 5,
    marginTop: 6,
  },
  pill: {
    fontSize: 7.5,
    fontWeight: 'bold',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.2)',
    color: '#2563EB',
    textTransform: 'uppercase',
  },
});

export const Technical: React.FC<TemplateProps> = ({ answers, themeColor }) => {
  const name = answers[1] || "Mamadou Diop";
  const phone = answers[2] || "+221 77 123 45 67";
  const address = answers[3] || "Dakar, Sénégal";
  const degree = answers[4] || "Master en Informatique";
  const profession = answers[5] || "Développeur Full Stack";

  const primaryColor = themeColor || '#3B82F6';

  return (
    <View style={styles.page}>
      {/* Left Sidebar */}
      <View style={styles.leftSidebar}>
        <View style={[styles.sidebarAvatar, { borderColor: primaryColor + '60', backgroundColor: primaryColor + '20' }]}>
          <Text style={[styles.avatarLetter, { color: primaryColor }]}>{name.charAt(0)}</Text>
        </View>

        <Text style={styles.sidebarHeader}>Contact</Text>
        <Text style={styles.sidebarText}>📞 {phone}</Text>
        <Text style={styles.sidebarText}>📍 {address}</Text>
        <Text style={styles.sidebarText}>🎓 {degree}</Text>

        <Text style={styles.sidebarHeader}>Technologies</Text>
        <Text style={styles.sidebarText}>• JavaScript / TypeScript</Text>
        <Text style={styles.sidebarText}>• React / Next.js</Text>
        <Text style={styles.sidebarText}>• Node.js / Express</Text>
        <Text style={styles.sidebarText}>• Python / Django</Text>
        <Text style={styles.sidebarText}>• PostgreSQL / MongoDB</Text>
        <Text style={styles.sidebarText}>• Docker / CI/CD</Text>
      </View>

      {/* Main Content Area */}
      <View style={styles.mainContent}>
        {/* Header Title */}
        <View style={[styles.header, { borderBottomColor: primaryColor }]}>
          <Text style={styles.name}>{name}</Text>
          <Text style={[styles.profession, { color: primaryColor }]}>{profession}</Text>
        </View>

        {/* Competences Section */}
        <Text style={[styles.sectionTitle, { color: primaryColor }]}>Compétences Techniques</Text>
        <View style={styles.contentBlock}>
          <Text style={styles.text}>
            Ingénieur spécialisé, expert de la pile technique associée au poste de {profession}. Disposant d'un bagage académique ({degree}), je combine rigueur technique et expertise dans les frameworks web modernes pour livrer des produits performants et évolutifs.
          </Text>
        </View>

        {/* Expérience Section */}
        <Text style={[styles.sectionTitle, { color: primaryColor }]}>Expérience Récente</Text>
        <View style={styles.contentBlock}>
          <Text style={styles.blockTitle}>{profession} - Tech Lead</Text>
          <Text style={styles.blockSubtitle}>Tech Corp | 2024 - Présent</Text>
          <Text style={styles.text}>
            Conception et architecture de micro-services web complexes. Intégration d'APIs tierces et sécurisation globale des environnements de serveurs.
          </Text>
        </View>

        <View style={styles.contentBlock}>
          <Text style={styles.blockTitle}>{profession}</Text>
          <Text style={styles.blockSubtitle}>Software Factory | 2022 - 2023</Text>
          <Text style={styles.text}>
            Développement complet de projets agiles avec couverture de tests unitaires et d'intégration à 90%.
          </Text>
        </View>

        {/* Formation Section */}
        <Text style={[styles.sectionTitle, { color: primaryColor }]}>Formation</Text>
        <View style={styles.contentBlock}>
          <Text style={styles.blockTitle}>{degree}</Text>
          <Text style={styles.blockSubtitle}>Faculté Polytechnique | 2021</Text>
        </View>

        {/* Tech Stack Pills at bottom */}
        <View style={styles.techPillsRow}>
          <Text style={[styles.pill, { color: primaryColor, backgroundColor: primaryColor + '10', borderColor: primaryColor + '20' }]}>React</Text>
          <Text style={[styles.pill, { color: primaryColor, backgroundColor: primaryColor + '10', borderColor: primaryColor + '20' }]}>Node</Text>
          <Text style={[styles.pill, { color: primaryColor, backgroundColor: primaryColor + '10', borderColor: primaryColor + '20' }]}>Python</Text>
          <Text style={[styles.pill, { color: primaryColor, backgroundColor: primaryColor + '10', borderColor: primaryColor + '20' }]}>Docker</Text>
        </View>
      </View>
    </View>
  );
};
