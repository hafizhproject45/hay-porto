import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import type { CvEntry, CvModel } from './model';

// Satu kolom, Helvetica bawaan PDF, tanpa tabel/ikon/foto supaya ATS membaca
// teks berurutan.
const styles = StyleSheet.create({
  page: {
    paddingVertical: 30,
    paddingHorizontal: 44,
    fontFamily: 'Helvetica',
    fontSize: 9.5,
    lineHeight: 1.3,
    color: '#15131C',
  },
  name: { fontFamily: 'Helvetica-Bold', fontSize: 20, lineHeight: 1.2 },
  role: { fontSize: 12, marginTop: 2 },
  contact: { fontSize: 9.5, marginTop: 6, color: '#3A3845' },
  section: { marginTop: 10 },
  heading: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 11.5,
    paddingBottom: 3,
    marginBottom: 6,
    borderBottomWidth: 0.75,
    borderBottomColor: '#B9B6C6',
  },
  entry: { marginBottom: 6 },
  entryTitle: { fontFamily: 'Helvetica-Bold' },
  entryMeta: { color: '#3A3845' },
  bullet: { flexDirection: 'row', marginTop: 1 },
  bulletMark: { width: 10 },
  bulletText: { flex: 1 },
});

function Entry({ entry }: { entry: CvEntry }) {
  return (
    <View style={styles.entry} wrap={false}>
      <Text style={styles.entryTitle}>{entry.title}</Text>
      {/* Periode sebaris dengan subjudul agar urutan teks hasil ekstraksi tetap. */}
      {entry.subtitle || entry.period ? (
        <Text style={styles.entryMeta}>
          {[entry.subtitle, entry.period].filter(Boolean).join(' | ')}
        </Text>
      ) : null}
      {entry.bullets.map((bullet) => (
        <View key={bullet} style={styles.bullet}>
          <Text style={styles.bulletMark}>-</Text>
          <Text style={styles.bulletText}>{bullet}</Text>
        </View>
      ))}
    </View>
  );
}

export function CvDocument({ model, lang }: { model: CvModel; lang: string }) {
  return (
    <Document
      title={`${model.name} CV`}
      author={model.name}
      subject={model.role}
      language={lang}
    >
      <Page size='A4' style={styles.page}>
        <Text style={styles.name}>{model.name}</Text>
        <Text style={styles.role}>{model.role}</Text>
        <Text style={styles.contact}>{model.contact.join(' | ')}</Text>

        {model.sections.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.heading}>{section.heading}</Text>
            {section.paragraphs?.map((paragraph) => (
              <Text key={paragraph}>{paragraph}</Text>
            ))}
            {section.entries?.map((item) => (
              <Entry key={`${item.title}-${item.period ?? ''}`} entry={item} />
            ))}
            {section.items ? <Text>{section.items.join(', ')}</Text> : null}
          </View>
        ))}
      </Page>
    </Document>
  );
}
