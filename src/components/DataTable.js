import React from 'react';
import { useData } from '../contexts/DataContext';

const DataTable = ({ columns }) => {
  const { filteredData, loading, error } = useData();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  if (!filteredData || filteredData.length === 0) {
    return <div className="no-data">No data available</div>;
  }

  const renderCellValue = (item, column) => {
    const keys = column.key.split('.');
    let value = item;
    
    for (let key of keys) {
      if (value && typeof value === 'object') {
        value = value[key];
      } else {
        value = undefined;
        break;
      }
    }
    
    if (value === null || value === undefined) {
      return '-';
    }
    
    if (typeof value === 'object') {
      return JSON.stringify(value);
    }
    
    return String(value);
  };

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map(column => (
              <th key={column.key}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item, index) => (
            <tr key={item.id || index} className={index % 2 === 0 ? 'even-row' : 'odd-row'}>
              {columns.map(column => (
                <td key={column.key}>{renderCellValue(item, column)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
