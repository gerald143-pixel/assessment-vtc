import React, { useState } from 'react';
import styled from 'styled-components';
import { useNotes } from '../../contexts/NotesContext';

const FiltersContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FilterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const FilterLabel = styled.label`
  font-weight: 600;
  color: #2c3e50;
  font-size: 0.9rem;
`;

const SearchInput = styled.input`
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const Select = styled.select`
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
  background: white;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

const ClearButton = styled.button`
  background: #95a5a6;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-size: 0.85rem;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 0.5rem;

  &:hover {
    background: #7f8c8d;
  }
`;

const StatusBadge = styled.div<{ status: string }>`
  display: inline-block;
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
  margin: 0.1rem;
`;

const StatusLegend = styled.div`
  margin-top: 1rem;
`;

const LegendTitle = styled.h4`
  color: #2c3e50;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
`;

export const NotesFilters: React.FC = () => {
  const { filters, setFilters, categories } = useNotes();
  const [searchValue, setSearchValue] = useState(filters.search);
  const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    
    // Clear existing timeout
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }
    
    // Set new timeout for debounced search
    const newTimeout = setTimeout(() => {
      setFilters({ search: value });
    }, 300);
    
    setSearchTimeout(newTimeout);
  };

  // Cleanup timeout on unmount
  React.useEffect(() => {
    return () => {
      if (searchTimeout) {
        clearTimeout(searchTimeout);
      }
    };
  }, [searchTimeout]);

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ status: e.target.value });
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ category: e.target.value });
  };

  const clearFilters = () => {
    setSearchValue('');
    setFilters({ search: '', status: '', category: '' });
  };

  return (
    <FiltersContainer>
      <FilterSection>
        <FilterLabel>Search Notes</FilterLabel>
        <SearchInput
          type="text"
          placeholder="Search title or content..."
          value={searchValue}
          onChange={handleSearchChange}
        />
      </FilterSection>

      <FilterSection>
        <FilterLabel>Filter by Status</FilterLabel>
        <Select value={filters.status} onChange={handleStatusChange}>
          <option value="">All Statuses</option>
          <option value="new">New</option>
          <option value="todo">To Do</option>
          <option value="done">Done</option>
        </Select>
      </FilterSection>

      <FilterSection>
        <FilterLabel>Filter by Category</FilterLabel>
        <Select value={filters.category} onChange={handleCategoryChange}>
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </Select>
      </FilterSection>

      <ClearButton onClick={clearFilters}>
        Clear All Filters
      </ClearButton>

      <StatusLegend>
        <LegendTitle>Status Legend:</LegendTitle>
        <StatusBadge status="new">New</StatusBadge>
        <StatusBadge status="todo">To Do</StatusBadge>
        <StatusBadge status="done">Done</StatusBadge>
      </StatusLegend>
    </FiltersContainer>
  );
};
