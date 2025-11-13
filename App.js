import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.appContainer}>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>My Todo List</Text>
        {/* Input area will go here */}
        {/* List area will go here */}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1, // 'flex: 1' [cite: 44] ve 'backgroundColor' [cite: 45] stilini appContainer'a taşıdım (belgedeki yazım hatası düzeltildi).
    backgroundColor: '#f0f2f5', // Light gray background [cite: 45]
  },
  contentContainer: {
    flex: 1, // [cite: 48]
    padding: 20, // [cite: 49]
    paddingTop: 40, // [cite: 50]
  },
  title: {
    fontSize: 24, // [cite: 52]
    fontWeight: 'bold', // [cite: 53]
    marginBottom: 20, // [cite: 54]
    textAlign: 'center', // [cite: 55]
  },
});