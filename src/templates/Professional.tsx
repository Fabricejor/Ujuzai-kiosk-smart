import React from 'react';
import { View, Text, StyleSheet } from '@react-pdf/renderer';

interface TemplateProps {
  answers: Record<number, string>;
  themeColor?: string;
}

const styles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    fontFamily: 'Helvetica',
    height: '100%',
  },
  sidebar: {
    width: '32%',
    backgroundColor: '#0E5A6F',
    color: '#FFFFFF',
    padding: 20,
    height: '100%',
  },
  sidebarTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#D4AF37',
    textTransform: 'uppercase',
    marginBottom: 8,
    marginTop: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    paddingBottom: 3,
  },
  sidebarText: {
    fontSize: 9,
    color: '#E2E8F0',
    marginBottom: 6,
    lineHeight: 1.3,
  },
  main: {
    flex: 1,
    padding: 25,
  },
  header: {
    borderBottomWidth: 1.5,
    borderBottomColor: '#0E5A6F',
    paddingBottom: 10,
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0E5A6F',
    textTransform: 'uppercase',
  },
  profession: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginTop: 4,
    textTransform: 'uppercase',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0E5A6F',
    textTransform: 'uppercase',
    marginTop: 12,
    marginBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingBottom: 2,
  },
  contentBlock: {
    marginBottom: 10,
  },
  blockTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  blockSubtitle: {
    fontSize: 8.5,
    color: '#64748B',
    marginBottom: 3,
  },
  text: {
    fontSize: 9,
    color: '#334155',
    lineHeight: 1.4,
  },
});

export const Professional: React.FC<TemplateProps> = ({ answers, themeColor }) => {
  const name = answers[1] || "Mamadou Diop";
  const phone = answers[2] || "+221 77 123 45 67";
  const address = answers[3] || "Dakar, Sénégal";
  const degree = answers[4] || "Master en Informatique";
  const profession = answers[5] || "Développeur Full Stack";

  const primaryColor = themeColor || '#0E5A6F';

  return (
    <View style={styles.page}>
      {/* Left Sidebar */}
      <View style={[styles.sidebar, { backgroundColor: primaryColor }]}>
        <View style={{ alignItems: 'center', marginBottom: 15 }}>
          {/* Mock Avatar placeholder represented by styling */}
          <View style={{ width: 45, height: 45, borderRadius: 22.5, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center', marginBottom: 8 }}>
            <Text style={{ fontSize: 16, color: '#FFFFFF', fontWeight: 'bold' }}>
              {name.charAt(0)}
            </Text>
          </View>
        </View>

        <Text style={styles.sidebarTitle}>Contact</Text>
        <Text style={styles.sidebarText}>📞 {phone}</Text>
        <Text style={styles.sidebarText}>📍 {address}</Text>

        <Text style={styles.sidebarTitle}>Compétences</Text>
        <Text style={styles.sidebarText}>• Gestion de projets complexes</Text>
        <Text style={styles.sidebarText}>• Analyse & Résolution de problèmes</Text>
        <Text style={styles.sidebarText}>• Travail en équipe agile</Text>
        <Text style={styles.sidebarText}>• Communication multiculturelle</Text>

        <Text style={styles.sidebarTitle}>Langues</Text>
        <Text style={styles.sidebarText}>• Français (Courant)</Text>
        <Text style={styles.sidebarText}>• Anglais (Technique)</Text>
        <Text style={styles.sidebarText}>• Wolof (Langue maternelle)</Text>
      </View>

      {/* Right Main Content */}
      <View style={styles.main}>
        {/* Header Name & Title */}
        <View style={[styles.header, { borderBottomColor: primaryColor }]}>
          <Text style={[styles.name, { color: primaryColor }]}>{name}</Text>
          <Text style={styles.profession}>{profession}</Text>
        </View>

        {/* Profil Section */}
        <Text style={[styles.sectionTitle, { color: primaryColor }]}>Profil Professionnel</Text>
        <View style={styles.contentBlock}>
          <Text style={styles.text}>
            Professionnel qualifié, titulaire d'un {degree}. Spécialisé en tant que {profession}, avec une solide maîtrise des concepts d'architecture logicielle et de conception de systèmes. Motivé pour concevoir des applications web de haute performance répondant aux exigences métiers de l'entreprise.
          </Text>
        </View>

        {/* Expérience Section */}
        <Text style={[styles.sectionTitle, { color: primaryColor }]}>Expérience Professionnelle</Text>
        <View style={styles.contentBlock}>
          <Text style={styles.blockTitle}>{profession} - CDI</Text>
          <Text style={styles.blockSubtitle}>Entreprise Technologique | 2024 - Présent</Text>
          <Text style={styles.text}>
            • Développement et déploiement d'applications web scalables.{"\n"}
            • Optimisation des requêtes de base de données et amélioration de la réactivité des pages.{"\n"}
            • Collaboration active avec l'équipe design pour une meilleure expérience utilisateur.
          </Text>
        </View>

        <View style={styles.contentBlock}>
          <Text style={styles.blockTitle}>{profession} Junior</Text>
          <Text style={styles.blockSubtitle}>Agence Digitale | 2021 - 2023</Text>
          <Text style={styles.text}>
            • Intégration de maquettes web adaptatives pour divers clients de l'agence.{"\n"}
            • Maintenance corrective et évolutive d'applications existantes.
          </Text>
        </View>

        {/* Formation Section */}
        <Text style={[styles.sectionTitle, { color: primaryColor }]}>Formation</Text>
        <View style={styles.contentBlock}>
          <Text style={styles.blockTitle}>{degree}</Text>
          <Text style={styles.blockSubtitle}>Université Internationale d'Ingénierie | Promotion 2021</Text>
          <Text style={styles.text}>
            Spécialisation dans les architectures distribuées, bases de données relationnelles et non relationnelles, et sécurité applicative.
          </Text>
        </View>
      </View>
    </View>
  );
};
