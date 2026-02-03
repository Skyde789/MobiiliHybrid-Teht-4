import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo } from '../types/Todo';

const STORAGE_KEY = '@todos';

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) setTodos(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load todos', error);
      }
    };
    loadTodos();
  }, []);

  useEffect(() => {
    const saveTodos = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
      } catch (error) {
        console.error('Failed to save todos', error);
      }
    };
    saveTodos();
  }, [todos]);

  const addTodo = (text: string) => {
    if (!text.trim()) return;
    const maxId = todos.length ? Math.max(...todos.map(t => t.id)) : 0;
    setTodos([...todos, { id: maxId + 1, text, completed: false }]);
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, completed:  !todo.completed} : todo));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return { todos, addTodo, toggleTodo, deleteTodo };
};
