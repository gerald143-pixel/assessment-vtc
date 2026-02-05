import React, { useState } from 'react';
import styled from 'styled-components';
import { useNotes, Note } from '../../contexts/NotesContext';
import { NoteCard } from './NoteCard';
import { EditNoteForm } from './EditNoteForm';
import { LoadingSpinner } from '../common/LoadingSpinner';

const ListContainer = styled.div`
  padding: 1.5rem;
`;

const ListHeader = styled.div`
  display: flex;
  justify-content: between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const NotesCount = styled.span`
  color: #7f8c8d;
  font-size: 0.9rem;
`;

const NotesGrid = styled.div`
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: #7f8c8d;
`;

const EmptyIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
`;

const EmptyTitle = styled.h3`
  margin-bottom: 0.5rem;
  color: #2c3e50;
`;

const EmptyMessage = styled.p`
  font-size: 0.9rem;
`;

const Modal = styled.div<{ isOpen: boolean }>`
  display: ${props => props.isOpen ? 'flex' : 'none'};
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  z-index: 1000;
  align-items: center;
  justify-content: center;
  padding: 1rem;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 8px;
  padding: 2rem;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const ModalTitle = styled.h3`
  color: #2c3e50;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #7f8c8d;
  
  &:hover {
    color: #2c3e50;
  }
`;

export const NotesList: React.FC = () => {
  const { notes, loading } = useNotes();
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const handleEdit = (note: Note) => {
    setEditingNote(note);
  };

  const handleCloseEdit = () => {
    setEditingNote(null);
  };

  if (loading) {
    return <LoadingSpinner text="Loading notes..." />;
  }

  return (
    <ListContainer>
      <ListHeader>
        <NotesCount>
          {notes.length} {notes.length === 1 ? 'note' : 'notes'}
        </NotesCount>
      </ListHeader>

      {notes.length === 0 ? (
        <EmptyState>
          <EmptyIcon>📝</EmptyIcon>
          <EmptyTitle>No notes found</EmptyTitle>
          <EmptyMessage>
            Create your first note or adjust your filters to see existing notes.
          </EmptyMessage>
        </EmptyState>
      ) : (
        <NotesGrid>
          {notes.map(note => (
            <NoteCard 
              key={note.id} 
              note={note} 
              onEdit={handleEdit}
            />
          ))}
        </NotesGrid>
      )}

      <Modal isOpen={!!editingNote}>
        <ModalContent>
          <ModalHeader>
            <ModalTitle>Edit Note</ModalTitle>
            <CloseButton onClick={handleCloseEdit}>×</CloseButton>
          </ModalHeader>
          {editingNote && (
            <EditNoteForm 
              note={editingNote} 
              onSuccess={handleCloseEdit} 
            />
          )}
        </ModalContent>
      </Modal>
    </ListContainer>
  );
};
