import React, { useEffect, useState } from 'react';
import { useData } from '../contexts/DataContext';
import DataTable from '../components/DataTable';
import Filters from '../components/Filters';
import Pagination from '../components/Pagination';

const Products = () => {
  const { fetchData, allData, currentPage, pageSize, updatePagination, setCurrentPage, resetFilters } = useData();
  const [activeTab, setActiveTab] = useState('ALL');

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'title', label: 'Title' },
    { key: 'brand', label: 'Brand' },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price' },
    { key: 'discountPercentage', label: 'Discount %' },
    { key: 'rating', label: 'Rating' },
    { key: 'stock', label: 'Stock' },
    { key: 'tags', label: 'Tags' },
    { key: 'sku', label: 'SKU' },
    { key: 'weight', label: 'Weight' },
    { key: 'warrantyInformation', label: 'Warranty' }
  ];

  const filterFields = [
    { key: 'title', label: 'Title' },
    { key: 'brand', label: 'Brand' },
    { key: 'category', label: 'Category' }
  ];

  // Reset filters and fetch data on component mount
  useEffect(() => {
    resetFilters();
    if (activeTab === 'ALL') {
      fetchData('products');
    } else if (activeTab === 'Laptops') {
      fetchData('products/category/laptops');
    }
  }, []);

  // Fetch data based on active tab (when tab changes)
  useEffect(() => {
    resetFilters();
    if (activeTab === 'ALL') {
      fetchData('products');
    } else if (activeTab === 'Laptops') {
      fetchData('products/category/laptops');
    }
  }, [activeTab]);

  useEffect(() => {
    if (allData.length > 0) {
      updatePagination();
    }
  }, [currentPage, pageSize]);

  const handlePageChange = () => {
    updatePagination();
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Products</h1>
        <div className="breadcrumb">
          <span>Home</span> / <span className="active">Products</span>
        </div>
      </div>

      <div className="content-card">
        <div className="tabs-container">
          <button 
            className={`tab-button ${activeTab === 'ALL' ? 'active' : ''}`}
            onClick={() => handleTabChange('ALL')}
          >
            ALL
          </button>
          <button 
            className={`tab-button ${activeTab === 'Laptops' ? 'active' : ''}`}
            onClick={() => handleTabChange('Laptops')}
          >
            Laptops
          </button>
        </div>

        <Filters 
          filterFields={filterFields}
          allData={allData}
        />
        
        <DataTable columns={columns} />
        
        <Pagination onPageChange={handlePageChange} />
      </div>
    </div>
  );
};

export default Products;
