import { Text, View } from 'react-native';
import SimpleSelect from './simpleSelect';

const Filters = ({ filters, onChange }) => {
  console.log('Filters :', filters);
  return (
    <View style={{ paddingHorizontal: 20,marginBottom:10 }}>
      <View style={{ flexDirection: 'row',gap:45}}>
        <Text>Age </Text>
        <SimpleSelect
          options={['Tous', '20', '30']}
          value={filters.age}
          onChange={(value) =>
            onChange({ ...filters, age: value })
          }
        />
      </View>

       {/* Departement */}
      <View style={{ flexDirection: 'row',gap:11}}>
        <Text>Departement </Text>
        <SimpleSelect
          options={['Tous', 'Aude', 'Aveyron','Haute-Garonne','Paris','Tarn']}
          value={filters.departement}
          onChange={(value) =>
            onChange({ ...filters, departement: value })
          }        
        />
      </View>

      {/* Pieces */}
      <View style={{ flexDirection: 'row',gap:32}}>
        <Text>2de Nationalité  </Text>
        <SimpleSelect
          options={['Tous', 'Algerienne', 'Marocaine','Tunisienne']}
          value={filters.secondeNationalite}
          onChange={(value) =>
            onChange({ ...filters, secondeNationalite: value })
          }        
        />
      </View>

       {/* statut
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
 */}
    </View>
  );
};

export default Filters;
