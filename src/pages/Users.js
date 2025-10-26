import React, { useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import DataTable from '../components/DataTable';
import Filters from '../components/Filters';
import Pagination from '../components/Pagination';

const Users = () => {
  const { fetchData, allData, currentPage, pageSize, updatePagination, resetFilters } = useData();

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'firstName', label: 'First Name' },
    { key: 'lastName', label: 'Last Name' },
    { key: 'maidenName', label: 'Maiden Name' },
    { key: 'age', label: 'Age' },
    { key: 'gender', label: 'Gender' },
    { key: 'email', label: 'Email' },
    { key: 'username', label: 'Username' },
    { key: 'bloodGroup', label: 'Blood Group' },
    { key: 'eyeColor', label: 'Eye Color' },
    { key: 'hair.color', label: 'Hair Color' },
    { key: 'address.city', label: 'City' }
  ];

  const filterFields = [
    { key: 'firstName', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'birthDate', label: 'Birth Date' },
    { key: 'gender', label: 'Gender' }
  ];

  useEffect(() => {
    resetFilters();
    fetchData('users');
  }, []);

  useEffect(() => {
    if (allData.length > 0) {
      updatePagination();
    }
  }, [currentPage, pageSize]);

  const handlePageChange = () => {
    updatePagination();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Users</h1>
        <div className="breadcrumb">
          <span>Home</span> / <span className="active">Users</span>
        </div>
      </div>

      <div className="content-card">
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

export default Users;
