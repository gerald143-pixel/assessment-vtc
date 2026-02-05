import React, { useState } from 'react';
import styled from 'styled-components';
import { NotesProvider } from '../../contexts/NotesContext';
import { NotesList } from '../notes/NotesList';
import { NotesFilters } from '../notes/NotesFilters';
import { CreateNoteForm } from '../notes/CreateNoteForm';
import { LoadingSpinner } from '../common/LoadingSpinner';

const DashboardContainer = styled.div`
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  width: 100%;
`;

const DashboardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const Title = styled.h2`
  color: #2c3e50;
  font-size: 1.8rem;
`;

const CreateButton = styled.button`
  background: #27ae60;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #229954;
  }
`;

const DashboardContent = styled.div`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const Sidebar = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  height: fit-content;
`;

const MainContent = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  overflow: hidden;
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

export const Dashboard: React.FC = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);

  const handleCreateNote = () => {
    setShowCreateForm(true);
  };

  const handleCloseModal = () => {
    setShowCreateForm(false);
  };

  return (
    <NotesProvider>
      <DashboardContainer>
        <DashboardHeader>
          <Title>My Notes</Title>
          <CreateButton onClick={handleCreateNote}>
            + Create Note
          </CreateButton>
        </DashboardHeader>

        <DashboardContent>
          <Sidebar>
            <NotesFilters />
          </Sidebar>
          
          <MainContent>
            <NotesList />
          </MainContent>
        </DashboardContent>

        <Modal isOpen={showCreateForm}>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>Create New Note</ModalTitle>
              <CloseButton onClick={handleCloseModal}>×</CloseButton>
            </ModalHeader>
            <CreateNoteForm onSuccess={handleCloseModal} />
          </ModalContent>
        </Modal>
      </DashboardContainer>
    </NotesProvider>
  );
};
