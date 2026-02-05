import React, { useState } from 'react';
import styled from 'styled-components';
import { Note, useNotes } from '../../contexts/NotesContext';

const Card = styled.div`
  background: white;
  border: 1px solid #ecf0f1;
  border-radius: 8px;
  padding: 1.5rem;
  transition: all 0.2s;
  cursor: pointer;

  &:hover {
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    transform: translateY(-2px);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`;

const Title = styled.h3`
  color: #2c3e50;
  font-size: 1.1rem;
  margin: 0;
  flex: 1;
  margin-right: 1rem;
  word-break: break-word;
`;

const StatusBadge = styled.span<{ status: string }>`
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
  background: ${props => {
    switch (props.status) {
      case 'new': return '#3498db';
      case 'todo': return '#f39c12';
      case 'done': return '#27ae60';
      default: return '#95a5a6';
    }
  }};
  color: white;
  white-space: nowrap;
`;

const Content = styled.p`
  color: #34495e;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
`;

const Category = styled.span`
  background: #ecf0f1;
  color: #2c3e50;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
`;

const Actions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ActionButton = styled.button<{ variant?: 'edit' | 'delete' }>`
  background: ${props => {
    switch (props.variant) {
      case 'edit': return '#3498db';
      case 'delete': return '#e74c3c';
      default: return '#95a5a6';
    }
  }};
  color: white;
  border: none;
  padding: 0.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.8rem;
  transition: background 0.2s;
  min-width: 60px;

  &:hover {
    background: ${props => {
      switch (props.variant) {
        case 'edit': return '#2980b9';
        case 'delete': return '#c0392b';
        default: return '#7f8c8d';
      }
    }};
  }
`;

const Timestamp = styled.div`
  font-size: 0.75rem;
  color: #95a5a6;
  margin-top: 0.5rem;
`;

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit }) => {
  const { deleteNote } = useNotes();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(note);
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!window.confirm('Are you sure you want to delete this note?')) {
      return;
    }

    try {
      setIsDeleting(true);
      const result = await deleteNote(note.id);
      
      if (!result.success) {
        alert('Failed to delete note: ' + result.message);
      }
    } catch (error) {
      console.error('Delete note error:', error);
      alert('Failed to delete note. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card>
      <CardHeader>
        <Title>{note.title}</Title>
        <StatusBadge status={note.status}>
          {note.statusLabel}
        </StatusBadge>
      </CardHeader>

      <Content>{note.content}</Content>

      <CardFooter>
        <Category>{note.category}</Category>
        <Actions>
          <ActionButton 
            variant="edit" 
            onClick={handleEdit}
            title="Edit note"
          >
            Edit
          </ActionButton>
          <ActionButton 
            variant="delete" 
            onClick={handleDelete}
            disabled={isDeleting}
            title="Delete note"
          >
            {isDeleting ? '...' : 'Delete'}
          </ActionButton>
        </Actions>
      </CardFooter>

      <Timestamp>
        Created: {formatDate(note.createdAt)}
        {note.updatedAt !== note.createdAt && (
          <> • Updated: {formatDate(note.updatedAt)}</>
        )}
      </Timestamp>
    </Card>
  );
};
