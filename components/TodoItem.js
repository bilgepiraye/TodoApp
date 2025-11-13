import { StyleSheet, Text, View, Pressable } from 'react-native'; // Bölüm 4

export default function TodoItem({ text, id, onDelete }) { // Bölüm 4
  return (
    <Pressable // Bölüm 4
      onPress={() => onDelete(id)} // Bölüm 4
      style={({ pressed }) => [
        styles.taskItem,
        pressed && styles.pressedItem, // Bölüm 4
      ]}
    >
      <Text style={styles.taskText}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Bölüm 3 Stilleri
  taskItem: {
    marginVertical: 5,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  taskText: {
    fontSize: 16,
  },
  // Bölüm 4 Stili
  pressedItem: {
    opacity: 0.5,
    backgroundColor: '#dddddd',
  },
});