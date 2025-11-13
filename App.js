import { StyleSheet, Text, View, TextInput, Button, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import TodoItem from './components/TodoItem';

export default function App() {
  // --- State ---
  const [enteredTaskText, setEnteredTaskText] = useState('');
  const [tasks, setTasks] = useState([]);

  // --- Handler Fonksiyonları ---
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

  // YENİ - Bölüm 4: Silme fonksiyonu
  function deleteTaskHandler(id) {
    setTasks((currentTasks) => {
      return currentTasks.filter((task) => task.id !== id); //
    });
  }

  // --- JSX (Görünüm) ---
  return (
    <SafeAreaView style={styles.appContainer}>
      <View style={styles.contentContainer}>
        {/* Başlık */}
        <Text style={styles.title}>My Todo List</Text>

        {/* Girdi Alanı */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Add a new task..."
            onChangeText={taskInputHandler}
            value={enteredTaskText}
          />
          <Button title="Add" onPress={addTaskHandler} />
        </View>

        {/* Liste Alanı */}
        <View style={styles.listContainer}>
          <FlatList
            data={tasks}
            // GÜNCELLENDİ - Bölüm 4: id ve onDelete prop'ları eklendi
            renderItem={({ item }) => (
              <TodoItem
                text={item.text}
                id={item.id} //
                onDelete={deleteTaskHandler} //
              />
            )}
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
  listContainer: {
    flex: 5,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#888',
  },
});