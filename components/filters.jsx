import React from 'react';
import { View } from 'react-native';
import SimpleSelect from './simpleSelect';

const Filters = ({ filters, onChange }) => {
  return (
    <View style={{ paddingHorizontal: 20 }}>
      <SimpleSelect
        options={['Tous', 'Maison', 'Appartement']}
        value={filters.type}
        onChange={(value) =>
          onChange({ ...filters, type: value })
        }
      />

       {/* Chauffage */}
      <SimpleSelect
        options={['Tous', 'Gaz', 'Fioul']}
        value={filters.chauffage}
        onChange={(value) =>
          onChange({ ...filters, chauffage: value })
        }        
      />

      {/* Pieces */}
      <SimpleSelect
        options={['Tous', '1', '2','3']}
        value={filters.pieces}
        onChange={(value) =>
          onChange({ ...filters, pieces: value })
        }        
      />

       {/* surface */}
      <SimpleSelect
        options={['Tous', '50', '100','200','300','+300']}
        value={filters.surface}
        onChange={(value) =>
          onChange({ ...filters, surface: value })
        }        
      />

      {/* prix */}
      <SimpleSelect
        options={['Tous', '50 000', '100 000','150 000','250 000','300 000','+300 000']}
        value={filters.prix}
        onChange={(value) =>
          onChange({ ...filters, prix: value })
        }        
      />
    </View>
  );
};

export default Filters;
