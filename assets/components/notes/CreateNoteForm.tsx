import React, { useState } from 'react';
import styled from 'styled-components';
import { useNotes } from '../../contexts/NotesContext';
import { LoadingSpinner } from '../common/LoadingSpinner';

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const FormRow = styled.div`
  display: flex;
  gap: 1rem;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const Label = styled.label`
  font-weight: 500;
  color: #333;
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const Select = styled.select`
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  background: white;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const Textarea = styled.textarea`
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
  font-family: inherit;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Button = styled.button<{ variant?: 'primary' | 'secondary' }>`
  background: ${props => props.variant === 'secondary' ? '#95a5a6' : '#27ae60'};
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
  flex: 1;

  &:hover:not(:disabled) {
    background: ${props => props.variant === 'secondary' ? '#7f8c8d' : '#229954'};
  }

  &:disabled {
    background: #bdc3c7;
    cursor: not-allowed;
  }
`;

const ErrorMessage = styled.div`
  color: #e74c3c;
  font-size: 0.9rem;
  text-align: center;
  padding: 0.5rem;
  background: #fadbd8;
  border-radius: 4px;
  margin-bottom: 1rem;
`;

const SuccessMessage = styled.div`
  color: #27ae60;
  font-size: 0.9rem;
  text-align: center;
  padding: 0.5rem;
  background: #d5f4e6;
  border-radius: 4px;
  margin-bottom: 1rem;
`;

interface CreateNoteFormProps {
  onSuccess?: () => void;
}

export const CreateNoteForm: React.FC<CreateNoteFormProps> = ({ onSuccess }) => {
  const { createNote, loading } = useNotes();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    status: 'new',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }
    
    if (formData.title.trim().length < 3) {
      setError('Title must be at least 3 characters long');
      return;
    }
    
    if (!formData.content.trim()) {
      setError('Content is required');
      return;
    }
    
    if (!formData.category.trim()) {
      setError('Category is required');
      return;
    }

    if (formData.category.trim().length < 2) {
      setError('Category must be at least 2 characters long');
      return;
    }

    try {
      const result = await createNote({
        title: formData.title.trim(),
        content: formData.content.trim(),
        category: formData.category.trim(),
        status: formData.status,
      });
      
      if (result.success) {
        setSuccess(result.message);
        setFormData({
          title: '',
          content: '',
          category: '',
          status: 'new',
        });
        
        // Call success callback after a short delay
        setTimeout(() => {
          onSuccess?.();
        }, 1000);
      } else {
        setError(result.message);
      }
    } catch (error) {
      console.error('Create note error:', error);
      setError('Failed to create note. Please try again.');
    }
  };

  const handleCancel = () => {
    onSuccess?.();
  };

  if (loading) {
    return <LoadingSpinner text="Creating note..." />;
  }

  return (
    <Form onSubmit={handleSubmit}>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {success && <SuccessMessage>{success}</SuccessMessage>}
      
      <FormGroup>
        <Label htmlFor="title">Title *</Label>
        <Input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter note title"
          maxLength={255}
        />
      </FormGroup>

      <FormRow>
        <FormGroup style={{ flex: 1 }}>
          <Label htmlFor="category">Category *</Label>
          <Input
            type="text"
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g., Work, Personal, Ideas"
            maxLength={100}
          />
        </FormGroup>

        <FormGroup style={{ flex: 1 }}>
          <Label htmlFor="status">Status</Label>
          <Select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="new">New</option>
            <option value="todo">To Do</option>
            <option value="done">Done</option>
          </Select>
        </FormGroup>
      </FormRow>

      <FormGroup>
        <Label htmlFor="content">Content *</Label>
        <Textarea
          id="content"
          name="content"
          value={formData.content}
          onChange={handleChange}
          placeholder="Write your note content here..."
        />
      </FormGroup>

      <ButtonGroup>
        <Button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Note'}
        </Button>
        <Button type="button" variant="secondary" onClick={handleCancel}>
          Cancel
        </Button>
      </ButtonGroup>
    </Form>
  );
};
