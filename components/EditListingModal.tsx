import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { THEME } from '../styles/colors';
import type { Listing } from '../context/Provider';

const CATEGORIES = [
  { id: 'playstation', label: 'PlayStation' },
  { id: 'xbox', label: 'Xbox' },
  { id: 'phones', label: 'Telefonai' },
];

type Props = {
  visible: boolean;
  onClose: () => void;
  onSubmit: (payload: Omit<Listing, 'id' | 'createdAt' | 'images'>) => void;
  editing?: Listing;
};

export const EditListingModal = ({ visible, onClose, onSubmit, editing }: Props) => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState('');
  const [contact, setContact] = useState('');
  const [category, setCategory] = useState<'playstation' | 'xbox' | 'phones'>('playstation');

  useEffect(() => {
    if (visible) {
      setTitle(editing?.title ?? '');
      setDesc(editing?.description ?? '');
      setPrice(editing?.price != null ? String(editing.price) : '');
      setContact(editing?.contact ?? '');
      setCategory((editing?.category as any) ?? 'playstation');
    }
  }, [visible, editing]);

  const handleSave = () => {
    onSubmit({
      title: title.trim(),
      description: desc.trim(),
      price: Number(price) || 0,
      contact: contact.trim(),
      category,
    });
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>{editing ? 'Redaguoti' : 'Naujas skelbimas'}</Text>

          <TextInput
            style={styles.input}
            placeholder="Pavadinimas"
            placeholderTextColor="#889"
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={styles.input}
            placeholder="Aprašymas"
            placeholderTextColor="#889"
            value={desc}
            onChangeText={setDesc}
          />
          <TextInput
            style={styles.input}
            placeholder="Kaina (€)"
            keyboardType="numeric"
            placeholderTextColor="#889"
            value={price}
            onChangeText={setPrice}
          />
          <TextInput
            style={styles.input}
            placeholder="Kontaktai"
            placeholderTextColor="#889"
            value={contact}
            onChangeText={setContact}
          />


          <View style={styles.catRow}>
            {CATEGORIES.map((c) => (
              <TouchableOpacity
                key={c.id}
                onPress={() => setCategory(c.id as any)}
                style={[styles.catChip, category === c.id && styles.catChipActive]}
                activeOpacity={0.85}
              >
                <Text style={[styles.catText, category === c.id && styles.catTextActive]}>{c.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.row}>
            <TouchableOpacity style={styles.cancel} onPress={onClose}>
              <Text style={styles.btnText}>Atšaukti</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.save} onPress={handleSave}>
              <Text style={styles.btnText}>{editing ? 'Išsaugoti' : 'Pridėti'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: THEME.card, borderRadius: 16, padding: 16, width: '90%', gap: 8 },
  title: { color: THEME.text, fontSize: 20, fontWeight: '700', marginBottom: 4 },
  input: { backgroundColor: THEME.card2, color: THEME.text, borderRadius: 10, padding: 10 },
  catRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginTop: 6 },
  catChip: { flex: 1, backgroundColor: THEME.card2, borderRadius: 30, paddingVertical: 8, alignItems: 'center' },
  catChipActive: { backgroundColor: THEME.primary },
  catText: { color: THEME.text, fontWeight: '600' },
  catTextActive: { color: '#001018', fontWeight: '800' },
  row: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 10 },
  cancel: { backgroundColor: THEME.danger, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10 },
  save: { backgroundColor: THEME.primary, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10 },
  btnText: { color: '#001018', fontWeight: '800' },
});
