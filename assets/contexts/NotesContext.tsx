import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Note {
  id: number;
  title: string;
  content: string;
  category: string;
  status: string;
  statusLabel: string;
  createdAt: string;
  updatedAt: string;
}

export interface NotesFilters {
  search: string;
  status: string;
  category: string;
}

interface NotesContextType {
  notes: Note[];
  categories: string[];
  filters: NotesFilters;
  loading: boolean;
  setFilters: (filters: Partial<NotesFilters>) => void;
  createNote: (noteData: CreateNoteData) => Promise<{ success: boolean; message: string }>;
  updateNote: (id: number, noteData: Partial<CreateNoteData>) => Promise<{ success: boolean; message: string }>;
  deleteNote: (id: number) => Promise<{ success: boolean; message: string }>;
  refreshNotes: () => void;
}

interface CreateNoteData {
  title: string;
  content: string;
  category: string;
  status?: string;
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (context === undefined) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
};

interface NotesProviderProps {
  children: ReactNode;
}

export const NotesProvider: React.FC<NotesProviderProps> = ({ children }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [filters, setFiltersState] = useState<NotesFilters>({
    search: '',
    status: '',
    category: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchNotes();
    fetchCategories();
  }, [filters]);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      
      if (filters.search) queryParams.append('search', filters.search);
      if (filters.status) queryParams.append('status', filters.status);
      if (filters.category) queryParams.append('category', filters.category);

      const response = await fetch(`/api/notes?${queryParams.toString()}`, {
        method: 'GET',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && Array.isArray(data.notes)) {
          setNotes(data.notes);
        } else {
          console.warn('Unexpected response format:', data);
          setNotes([]);
        }
      } else {
        console.error('Failed to fetch notes, status:', response.status);
        setNotes([]);
      }
    } catch (error) {
      console.error('Failed to fetch notes:', error);
      setNotes([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/notes/categories', {
        method: 'GET',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && Array.isArray(data.categories)) {
          setCategories(data.categories);
        } else {
          console.warn('Unexpected categories response format:', data);
          setCategories([]);
        }
      } else {
        console.error('Failed to fetch categories, status:', response.status);
        setCategories([]);
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      setCategories([]);
    }
  };

  const setFilters = (newFilters: Partial<NotesFilters>) => {
    setFiltersState(prev => ({ ...prev, ...newFilters }));
  };

  const createNote = async (noteData: CreateNoteData): Promise<{ success: boolean; message: string }> => {
    try {
      setLoading(true);
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'same-origin',
        body: JSON.stringify(noteData),
      });

      const data = await response.json();
      
      if (data.success) {
        await fetchNotes(); // Refresh notes list
        await fetchCategories(); // Refresh categories in case new category was added
      }
      
      return { success: data.success, message: data.message };
    } catch (error) {
      return { success: false, message: 'Failed to create note. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const updateNote = async (id: number, noteData: Partial<CreateNoteData>): Promise<{ success: boolean; message: string }> => {
    try {
      setLoading(true);
      const response = await fetch(`/api/notes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'same-origin',
        body: JSON.stringify(noteData),
      });

      const data = await response.json();
      
      if (data.success) {
        await fetchNotes(); // Refresh notes list
        await fetchCategories(); // Refresh categories in case category was changed
      }
      
      return { success: data.success, message: data.message };
    } catch (error) {
      return { success: false, message: 'Failed to update note. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const deleteNote = async (id: number): Promise<{ success: boolean; message: string }> => {
    try {
      setLoading(true);
      const response = await fetch(`/api/notes/${id}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });

      const data = await response.json();
      
      if (data.success) {
        await fetchNotes(); // Refresh notes list
      }
      
      return { success: data.success, message: data.message };
    } catch (error) {
      return { success: false, message: 'Failed to delete note. Please try again.' };
    } finally {
      setLoading(false);
    }
  };

  const refreshNotes = () => {
    fetchNotes();
    fetchCategories();
  };

  const value = {
    notes,
    categories,
    filters,
    loading,
    setFilters,
    createNote,
    updateNote,
    deleteNote,
    refreshNotes,
  };

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
};
