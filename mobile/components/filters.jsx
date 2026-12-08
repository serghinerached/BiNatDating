import { Text, View } from 'react-native';
import SimpleSelect from './simpleSelect';

const Filters = ({ filters, onChange }) => {
  return (
    <View style={{ paddingHorizontal: 20,marginBottom:10 }}>
      <View style={{ flexDirection: 'row',gap:45}}>
        <Text>Type </Text>
        <SimpleSelect
          options={['Tous', 'Maison', 'Appartement']}
          value={filters.type}
          onChange={(value) =>
            onChange({ ...filters, type: value })
          }
        />
      </View>

       {/* Chauffage */}
      <View style={{ flexDirection: 'row',gap:11}}>
        <Text>Chauffage </Text>
        <SimpleSelect
          options={['Tous', 'Gaz', 'Fioul','Electrique','PAC','Autre']}
          value={filters.chauffage}
          onChange={(value) =>
            onChange({ ...filters, chauffage: value })
          }        
        />
      </View>

      {/* Pieces */}
      <View style={{ flexDirection: 'row',gap:32}}>
        <Text>Pieces  </Text>
        <SimpleSelect
          options={['Tous', '1', '2','3','4','5','6','7','+7']}
          value={filters.pieces}
          onChange={(value) =>
            onChange({ ...filters, pieces: value })
          }        
        />
      </View>

       {/* surface */}
      <View style={{ flexDirection: 'row',gap:3}}>
        <Text>Surface min </Text>
        <SimpleSelect
          options={['Tous', '50', '100','200','300','+300']}
          value={filters.surface}
          onChange={(value) =>
            onChange({ ...filters, surface: value })
          }        
        />
      </View>

      {/* prix */}
      <View style={{ flexDirection: 'row',gap:25}}>
        <Text>Prix max </Text>
        <SimpleSelect
          options={['Tous', '50 000', '100 000','150 000','250 000','300 000','+300 000']}
          value={filters.prix}
          onChange={(value) =>
            onChange({ ...filters, prix: value })
          }        
        />
      </View>

    </View>
  );
};

export default Filters;
