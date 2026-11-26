import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TextInput, TouchableOpacity,
  FlatList, SafeAreaView, StatusBar,
} from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now().toString(), title: text.trim() }]);
    setText('');
  };

  const removeTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>My Test App 🚀</Text>

      <View style={styles.card}>
        <Text style={styles.counter}>{count}</Text>
        <View style={styles.row}>
          <TouchableOpacity style={styles.btn} onPress={() => setCount(count + 1)}>
            <Text style={styles.btnText}>+1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.grey]} onPress={() => setCount(0)}>
            <Text style={styles.btnText}>Reset</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Add a task..."
          value={text}
          onChangeText={setText}
          onSubmitEditing={addTask}
        />
        <TouchableOpacity style={styles.btn} onPress={addTask}>
          <Text style={styles.btnText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        style={{ marginTop: 12 }}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.task} onPress={() => removeTask(item.id)}>
            <Text style={styles.taskText}>{item.title}</Text>
            <Text style={styles.hint}>tap to delete</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50, backgroundColor: '#f5f6fa' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 20, alignItems: 'center', marginBottom: 20, elevation: 3 },
  counter: { fontSize: 56, fontWeight: 'bold', marginBottom: 10 },
  row: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  btn: { backgroundColor: '#4f46e5', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 10 },
  grey: { backgroundColor: '#6b7280' },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  input: { flex: 1, backgroundColor: '#fff', borderRadius: 10, padding: 12, fontSize: 16 },
  task: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between' },
  taskText: { fontSize: 16 },
  hint: { color: '#9ca3af', fontSize: 12 },
  empty: { textAlign: 'center', color: '#9ca3af', marginTop: 20 },
});