import { useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Filters from './filters.jsx';

const BtnFilter = ({ mode, initialFilters, onApply }) => {
  console.log('BtnFilter initialFilters :', initialFilters);
  const [visible, setVisible] = useState(false);

  // État local temporaire (tant que le popup est ouvert)
  const [tempFilters, setTempFilters] = useState(initialFilters);

  const applyFilters = () => {
    onApply(tempFilters); // 🔥 remonte les données
    setVisible(false);
  };

  return (
    <>
      {/* Bouton Filtrer */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          setTempFilters(initialFilters); // reset à l’ouverture
          setVisible(true);
        }}
      >
        <Text style={styles.buttonText}>Filtrer</Text>
      </TouchableOpacity>

      {/* Popup */}
      <Modal
        visible={visible}
        transparent
        animationType="slide"
      >
        <View style={styles.overlay}>
          <View style={styles.popup}>
            <Text style={styles.title}>Filtres</Text>

            {/* Contenu du popup */}
            <Filters
              filters={tempFilters}
              onChange={setTempFilters}
            />

            {/* Actions */}
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => setVisible(false)}>
                <Text>Annuler</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={applyFilters}>
                <Text style={{ fontWeight: '600' }}>Appliquer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#000',
    padding: 5,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
 overlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.4)',
  justifyContent: 'center', // 👈 au lieu de flex-end
  alignItems: 'center',
}
,
  popup: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomRightRadius:16,
    borderBottomLeftRadius:16,
    paddingBottom: 20,
  },
  title: {
    padding: 20,
    fontSize: 18,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
});

export default BtnFilter;
