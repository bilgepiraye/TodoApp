import { StyleSheet, Text, View, TextInput, Button, FlatList } from 'react-native'; // FlatList eklendi
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import TodoItem from './components/TodoItem'; // Yeni bileşen import edildi

export default function App() {
  // --- State (Bölüm 2) ---
  const [enteredTaskText, setEnteredTaskText] = useState('');
  const [tasks, setTasks] = useState([]);

  // --- Handler Fonksiyonları (Bölüm 2) ---
  function taskInputHandler(enteredText) {
    setEnteredTaskText(enteredText);
  }

  function addTaskHandler() {
    if (enteredTaskText.trim().length === 0) {
      return;
    }
    setTasks((currentTasks) => [
      ...currentTasks,
      { id: Math.random().toString(), text: enteredTaskText },
    ]);
    setEnteredTaskText('');
  }

  // --- JSX (Görünüm) ---
  return (
    <SafeAreaView style={styles.appContainer}>
      <View style={styles.contentContainer}>
        {/* Başlık (Bölüm 1) */}
        <Text style={styles.title}>My Todo List</Text>

        {/* Girdi Alanı (Bölüm 2) */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Add a new task..."
            onChangeText={taskInputHandler}
            value={enteredTaskText}
          />
          <Button title="Add" onPress={addTaskHandler} />
        </View>

        {/* Liste Alanı (Bölüm 3) */}
        <View style={styles.listContainer}>
          <FlatList
            data={tasks}
            renderItem={({ item }) => <TodoItem text={item.text} />}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={<Text style={styles.emptyText}>No tasks yet. Add one!</Text>}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

// --- Stiller ---
const styles = StyleSheet.create({
  // Bölüm 1 Stilleri
  appContainer: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  contentContainer: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  // Bölüm 2 Stilleri
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingBottom: 10,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 6,
    marginRight: 10,
    fontSize: 16,
  },
  // Bölüm 3 Stilleri
  listContainer: {
    flex: 5, // Listeye daha çok yer ayır
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#888',
  },
});