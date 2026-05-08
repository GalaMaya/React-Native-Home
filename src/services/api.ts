import { Todo } from "../types/todo";

// Data dummy lokal
let mockTodos: Todo[] = [
  {
    id: 1,
    title: "Belajar C#",
    description: "Pelajari ASP.NET Core Web API untuk backend IoT",
    isCompleted: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Buat Mobile App",
    description: "Bikin Expo React Native app untuk monitoring sensor",
    isCompleted: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Integrasi Bluetooth",
    description: "Coba konek ke sensor suhu dan humidity",
    isCompleted: false,
    created_at: new Date().toISOString(),
  },
  {
    id: 4,
    title: "Buat Dashboard Real-time",
    description: "Tampilkan data sensor dalam bentuk grafik",
    isCompleted: false,
    created_at: new Date().toISOString(),
  },
];

let nextId = 5;

export const todoApi = {
  // GET all todos
  getAll: async (): Promise<Todo[]> => {
    // Simulasi delay network (biar kelihatan loading)
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [...mockTodos];
  },

  // GET todo by id
  getById: async (id: number): Promise<Todo> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const todo = mockTodos.find((t) => t.id === id);
    if (!todo) throw new Error("Todo not found");
    return { ...todo };
  },

  // POST create new todo
  create: async (todo: {
    title: string;
    description: string;
  }): Promise<Todo> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const newTodo: Todo = {
      id: nextId++,
      title: todo.title,
      description: todo.description,
      isCompleted: false,
      created_at: new Date().toISOString(),
    };
    mockTodos.push(newTodo);
    return newTodo;
  },

  // PUT update todo
  update: async (id: number, todo: Partial<Todo>): Promise<Todo> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const index = mockTodos.findIndex((t) => t.id === id);
    if (index === -1) throw new Error("Todo not found");

    mockTodos[index] = { ...mockTodos[index], ...todo };
    return mockTodos[index];
  },

  // DELETE todo
  delete: async (id: number): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const initialLength = mockTodos.length;
    mockTodos = mockTodos.filter((t) => t.id !== id);
    if (mockTodos.length === initialLength) throw new Error("Todo not found");
  },

  // Toggle completed status (utility function)
  toggleComplete: async (id: number): Promise<Todo> => {
    const todo = await todoApi.getById(id);
    return todoApi.update(id, { isCompleted: !todo.isCompleted });
  },
};
