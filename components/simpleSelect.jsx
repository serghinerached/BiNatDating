import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const SimpleSelect = ({ options, value, onChange, width = 140 }) => {
  const [open, setOpen] = useState(false);

  return (
    <View style={{ width }}>
      <TouchableOpacity
        style={styles.selectButton}
        onPress={() => setOpen(!open)}
      >
        <Text>{value}</Text>
      </TouchableOpacity>

      {open && (
        <View style={[styles.dropdown, { width }]}>
          {options.map((option) => (
            <TouchableOpacity
              key={option}
              style={styles.option}
              onPress={() => {
                onChange(option);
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
  selectButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  dropdown: {
    position: 'absolute',
    top: 45, // juste sous le champ
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    backgroundColor: '#fff',
    zIndex: 1000,
  },
  option: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
});

export default SimpleSelect;
