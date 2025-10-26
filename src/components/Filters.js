import React, { useState, useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import SearchableDropdown from './SearchableDropdown';

const Filters = ({ filterFields, allData }) => {
  const { 
    pageSize, 
    setPageSize, 
    setCurrentPage, 
    applyClientSideSearch,
    applyFilters,
    activeFilters,
    searchTerm
  } = useData();
  
  const [showSearch, setShowSearch] = useState(false);
  const [localSearchTerm, setLocalSearchTerm] = useState('');
  const [showPageSizeDropdown, setShowPageSizeDropdown] = useState(false);
  const [filterValues, setFilterValues] = useState({});
  const [filterOptions, setFilterOptions] = useState({});

  const pageSizeOptions = [5, 10, 20, 50];

  useEffect(() => {
    if (Object.keys(activeFilters).length === 0 && Object.keys(filterValues).length > 0) {
      setFilterValues({});
    }
  }, [activeFilters]);

  useEffect(() => {
    if (!searchTerm && localSearchTerm) {
      setLocalSearchTerm('');
      setShowSearch(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    if (allData && allData.length > 0) {
      const options = {};
      filterFields.forEach(field => {
        const uniqueValues = [...new Set(
          allData.map(item => {
            const keys = field.key.split('.');
            let value = item;
            for (let key of keys) {
              value = value?.[key];
            }
            return value;
          })
          .filter(val => val !== null && val !== undefined && val !== '')
          .map(val => String(val))
        )].sort();
        options[field.key] = uniqueValues;
      });
      setFilterOptions(options);
    }
  }, [allData, filterFields]);

  const handlePageSizeChange = (size) => {
    setPageSize(size);
    setCurrentPage(1);
    setShowPageSizeDropdown(false);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
    applyClientSideSearch(value);
  };

  const handleFilterChange = (field, value) => {
    const newFilterValues = {
      ...filterValues,
      [field]: value
    };
    setFilterValues(newFilterValues);
    setCurrentPage(1);
    // Apply filters immediately
    applyFilters(newFilterValues);
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
    if (showSearch) {
      setLocalSearchTerm('');
      applyClientSideSearch('');
    }
  };

  return (
    <div className="filters-container">
      <div className="filters-row">
        <div className="page-size-filter">
          <span className="filter-label">Entries</span>
          <div className="dropdown-wrapper">
            <button 
              className="page-size-button"
              onClick={() => setShowPageSizeDropdown(!showPageSizeDropdown)}
            >
              {pageSize} ▼
            </button>
            {showPageSizeDropdown && (
              <div className="dropdown-menu">
                {pageSizeOptions.map(size => (
                  <div 
                    key={size}
                    className="dropdown-item"
                    onClick={() => handlePageSizeChange(size)}
                  >
                    {size}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="search-filter">
          <button className="search-icon-button fa fa-search" onClick={toggleSearch}></button>
          {showSearch && (
            <input
              type="text"
              className="search-input"
              placeholder="Search..."
              value={localSearchTerm}
              onChange={handleSearchChange}
            />
          )}
        </div>
      </div>

      <div className="filters-row">
        {filterFields.map(field => (
          <SearchableDropdown
            key={field.key}
            label={field.label}
            options={filterOptions[field.key] || []}
            value={filterValues[field.key] || ''}
            onChange={(value) => handleFilterChange(field.key, value)}
            placeholder={`All ${field.label}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Filters;
