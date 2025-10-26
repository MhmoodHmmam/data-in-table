import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [allData, setAllData] = useState([]); // Store all data
  const [data, setData] = useState([]); // Current page data
  const [filteredData, setFilteredData] = useState([]); // Filtered data
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalRecords, setTotalRecords] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState({});

  const fetchData = async (endpoint, params = {}) => {
    setLoading(true);
    setError(null);
    try {
      // Fetch ALL data first (no pagination) to populate filter dropdowns
      const allResponse = await axios.get(`https://dummyjson.com/${endpoint}`, {
        params: {
          limit: 0, // Get all items
          ...params
        }
      });
      
      const fetchedData = allResponse.data[endpoint] || allResponse.data.products || allResponse.data.users;
      setAllData(fetchedData);
      setTotalRecords(allResponse.data.total || fetchedData.length);
      
      // Apply current filters and pagination
      applyFiltersAndPagination(fetchedData, activeFilters, searchTerm, currentPage, pageSize);
      
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const applyFiltersAndPagination = (dataToFilter, filters, search, page, size) => {
    let result = [...dataToFilter];
    
    // Apply dropdown filters
    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        result = result.filter(item => {
          const keys = key.split('.');
          let value = item;
          for (let k of keys) {
            value = value?.[k];
          }
          return String(value) === String(filters[key]);
        });
      }
    });
    
    // Apply search filter
    if (search) {
      result = result.filter(item => {
        return Object.values(item).some(value => {
          if (value && typeof value === 'object') {
            return Object.values(value).some(v => 
              String(v).toLowerCase().includes(search.toLowerCase())
            );
          }
          return String(value).toLowerCase().includes(search.toLowerCase());
        });
      });
    }
    
    // Update total after filtering
    setTotalRecords(result.length);
    
    // Apply pagination
    const skip = (page - 1) * size;
    const paginatedData = result.slice(skip, skip + size);
    
    setData(paginatedData);
    setFilteredData(paginatedData);
  };

  const applyClientSideSearch = (searchValue) => {
    setSearchTerm(searchValue);
    setCurrentPage(1); // Reset to first page
    applyFiltersAndPagination(allData, activeFilters, searchValue, 1, pageSize);
  };

  const applyFilters = (filters) => {
    setActiveFilters(filters);
    setCurrentPage(1); // Reset to first page
    applyFiltersAndPagination(allData, filters, searchTerm, 1, pageSize);
  };

  const updatePagination = () => {
    applyFiltersAndPagination(allData, activeFilters, searchTerm, currentPage, pageSize);
  };

  const resetFilters = () => {
    setActiveFilters({});
    setSearchTerm('');
    setCurrentPage(1);
    applyFiltersAndPagination(allData, {}, '', 1, pageSize);
  };

  const value = {
    allData,
    data,
    filteredData,
    loading,
    error,
    totalRecords,
    currentPage,
    pageSize,
    searchTerm,
    activeFilters,
    setCurrentPage,
    setPageSize,
    setSearchTerm,
    setActiveFilters,
    fetchData,
    applyClientSideSearch,
    applyFilters,
    updatePagination,
    resetFilters
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

