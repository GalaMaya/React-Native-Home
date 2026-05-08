import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Todo } from "../types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onPress: (todo: Todo) => void;
}

export default function TodoItem({
  todo,
  onToggle,
  onDelete,
  onPress,
}: TodoItemProps) {
  const handleDelete = () => {
    Alert.alert("Hapus Todo", `Yakin ingin menghapus "${todo.title}"?`, [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: () => onDelete(todo.id),
      },
    ]);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(todo)}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => onToggle(todo.id)}
            style={styles.checkbox}
          >
            <Text style={styles.checkboxText}>
              {todo.isCompleted ? "✅" : "⬜"}
            </Text>
          </TouchableOpacity>
          <Text style={[styles.title, todo.isCompleted && styles.completed]}>
            {todo.title}
          </Text>
          <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
            <Text style={styles.deleteText}>🗑️</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {todo.description}
        </Text>

        <Text style={styles.date}>📅 {formatDate(todo.created_at)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  checkbox: {
    marginRight: 12,
  },
  checkboxText: {
    fontSize: 24,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  completed: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  deleteButton: {
    padding: 4,
  },
  deleteText: {
    fontSize: 18,
  },
  description: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
    marginLeft: 36,
  },
  date: {
    fontSize: 11,
    color: "#999",
    marginLeft: 36,
  },
});
