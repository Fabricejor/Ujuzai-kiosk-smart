import React from 'react';
import { View, Text, StyleSheet } from '@react-pdf/renderer';

interface TemplateProps {
  answers: Record<number, string>;
  themeColor?: string;
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#FAF9F6',
    fontFamily: 'Helvetica',
    height: '100%',
  },
  headerBlock: {
    backgroundColor: '#D4AF37',
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  avatarText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  headerText: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },
  profession: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#0E5A6F',
    textTransform: 'uppercase',
    marginTop: 3,
    letterSpacing: 1,
  },
  grid: {
    flexDirection: 'row',
    flex: 1,
    padding: 20,
    gap: 20,
  },
  leftCol: {
    flex: 3,
  },
  rightCol: {
    flex: 2,
    backgroundColor: 'rgba(14, 90, 111, 0.03)',
    borderRadius: 10,
    padding: 15,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0E5A6F',
    textTransform: 'uppercase',
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#D4AF37',
    paddingBottom: 2,
  },
  sectionTitleRight: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0E5A6F',
    textTransform: 'uppercase',
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#0E5A6F',
    paddingBottom: 2,
    marginTop: 12,
  },
  contentBlock: {
    marginBottom: 12,
  },
  blockTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1C1917',
  },
  blockSubtitle: {
    fontSize: 8.5,
    color: '#64748B',
    marginBottom: 4,
  },
  text: {
    fontSize: 9,
    color: '#44403C',
    lineHeight: 1.4,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    marginTop: 5,
  },
  chip: {
    backgroundColor: '#0E5A6F',
    color: '#FFFFFF',
    fontSize: 7.5,
    fontWeight: 'bold',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  chipSecondary: {
    backgroundColor: '#D4AF37',
    color: '#FFFFFF',
    fontSize: 7.5,
    fontWeight: 'bold',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
});

export const Creative: React.FC<TemplateProps> = ({ answers, themeColor }) => {
  const name = answers[1] || "Mamadou Diop";
  const phone = answers[2] || "+221 77 123 45 67";
  const address = answers[3] || "Dakar, Sénégal";
  const degree = answers[4] || "Master en Informatique";
  const profession = answers[5] || "Développeur Full Stack";

  const primaryColor = themeColor || '#D4AF37';

  return (
    <View style={styles.page}>
      {/* Header bar */}
      <View style={[styles.headerBlock, { backgroundColor: primaryColor }]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{name.charAt(0)}</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.profession}>{profession}</Text>
        </View>
      </View>

      {/* Grid structure */}
      <View style={styles.grid}>
        {/* Left Column (Main content) */}
        <View style={styles.leftCol}>
          <Text style={[styles.sectionTitle, { borderBottomColor: primaryColor }]}>Profil Professionnel</Text>
          <View style={styles.contentBlock}>
            <Text style={styles.text}>
              Créatif et axé sur les résultats, avec de solides compétences développées lors de mon parcours d'études ({degree}). Passionné par l'innovation visuelle et technique, je propose mon profil en tant que {profession} pour enrichir vos interfaces et optimiser l'architecture de vos projets web.
            </Text>
          </View>

          <Text style={[styles.sectionTitle, { borderBottomColor: primaryColor }]}>Expérience</Text>
          <View style={styles.contentBlock}>
            <Text style={styles.blockTitle}>{profession} - Freelance</Text>
            <Text style={styles.blockSubtitle}>Projets Innovants | 2024 - Présent</Text>
            <Text style={styles.text}>
              Conception d'identités web interactives, intégrations asynchrones et développement d'interfaces fluides optimisées SEO.
            </Text>
          </View>

          <View style={styles.contentBlock}>
            <Text style={styles.blockTitle}>{profession}</Text>
            <Text style={styles.blockSubtitle}>Agence Web Créative | 2021 - 2023</Text>
            <Text style={styles.text}>
              Développement d'animations haut de gamme, applications single-page réactives et gestion de la relation technique client.
            </Text>
          </View>
        </View>

        {/* Right Column (Side details) */}
        <View style={styles.rightCol}>
          <Text style={styles.sectionTitleRight}>Contact</Text>
          <Text style={[styles.text, { marginBottom: 4 }]}>📞 {phone}</Text>
          <Text style={[styles.text, { marginBottom: 4 }]}>📍 {address}</Text>
          <Text style={[styles.text, { marginBottom: 8 }]}>🎓 {degree}</Text>

          <Text style={styles.sectionTitleRight}>Expertises</Text>
          <View style={styles.chipContainer}>
            <Text style={styles.chip}>UI/UX Design</Text>
            <Text style={styles.chip}>Front-End</Text>
            <Text style={styles.chip}>Back-End</Text>
            <Text style={[styles.chipSecondary, { backgroundColor: primaryColor }]}>Responsive</Text>
            <Text style={[styles.chipSecondary, { backgroundColor: primaryColor }]}>Animations</Text>
          </View>

          <Text style={styles.sectionTitleRight}>Centres d'intérêt</Text>
          <Text style={styles.text}>• Nouvelles technologies</Text>
          <Text style={styles.text}>• Design graphique</Text>
          <Text style={styles.text}>• Photographie</Text>
        </View>
      </View>
    </View>
  );
};
