import { View, FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { obce } from '../data/obce';

const DATA = obce.map(obec => ({id: obec.id.toString(), title: obec.nazov, okres: obec.okres}));


const Item = ({ title, okres }) => (
  <View style={styles.item}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.okres}>{okres}</Text>
  </View>
);

const Card = () => (
  <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <FlatList
        data={DATA}
        renderItem={({item}) => <Item title={item.title} okres={item.okres} />}
        keyExtractor={item => item.id}
      />
    </SafeAreaView>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 32,

  },
  okres: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#555',
  },
});

export default Card;