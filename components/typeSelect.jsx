import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

const TypeSelect = () => {
  const [selected, setSelected] = useState('Tous type');
  const [open, setOpen] = useState(false);

  const options = ['Tous type', 'Maison', 'Appartement'];

  return (
    <View style={styles.container}>
      {/* Champ select */}
      <TouchableOpacity
        style={styles.selectButton}
        onPress={() => setOpen(!open)}
      >
        <Text>{selected}</Text>
      </TouchableOpacity>

      {/* Liste déroulante juste dessous */}
      {open && (
        <View style={styles.dropdown}>
          {options.map((option) => (
            <TouchableOpacity
              key={option}
              style={styles.option}
              onPress={() => {
                setSelected(option);
                setOpen(false);
              }}
            >
              <Text>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  selectButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    width: 105,
    alignItems: 'center',
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginTop: 2,
    width: 150,      // même largeur que le champ
    backgroundColor: '#fff',
    position: 'absolute', // permet de rester “au dessus” du reste
    zIndex: 1000,
  },
  option: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});

export default TypeSelect;
