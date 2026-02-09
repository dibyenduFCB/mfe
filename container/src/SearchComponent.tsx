import React, { useState, useTransition } from 'react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

const PRODUCTS: Product[] = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 999 },
  { id: 2, name: 'Mouse', category: 'Electronics', price: 25 },
  { id: 3, name: 'Keyboard', category: 'Electronics', price: 75 },
  { id: 4, name: 'Monitor', category: 'Electronics', price: 299 },
  { id: 5, name: 'Desk Chair', category: 'Furniture', price: 199 },
  { id: 6, name: 'Desk Lamp', category: 'Furniture', price: 45 },
  { id: 7, name: 'Notebook', category: 'Stationery', price: 5 },
  { id: 8, name: 'Pen Set', category: 'Stationery', price: 12 },
];

const SearchComponent: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isPending, startTransition] = useTransition();

  // Filter products based on search and category
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      !selectedCategory || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Handle search input with useTransition
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    
    // Using startTransition to mark this state update as non-urgent
    // This keeps the input responsive while filtering happens in background
    startTransition(() => {
      setSearchQuery(value);
    });
  };

  // Handle category change with useTransition
  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    
    // Both state updates are batched automatically in React 18
    startTransition(() => {
      setSelectedCategory(value);
    });
  };

  return (
    <div
      style={{
        padding: '20px',
        border: '2px solid #4CAF50',
        borderRadius: '8px',
        backgroundColor: '#f5f5f5',
        margin: '20px 0',
      }}
    >
      <h2 style={{ color: '#333', marginBottom: '20px' }}>
        React 18 Features Demo - Product Search
      </h2>

      {/* Search Controls */}
      <div
        style={{
          display: 'grid',
          gap: '15px',
          marginBottom: '20px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        }}
      >
        {/* Search Input */}
        <div>
          <label
            style={{
              display: 'block',
              marginBottom: '5px',
              fontWeight: 'bold',
              color: '#333',
            }}
          >
            🔍 Search Products
          </label>
          <input
            type="text"
            placeholder="Search by product name..."
            value={searchQuery}
            onChange={handleSearchChange}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px',
              boxSizing: 'border-box',
            }}
          />
          {isPending && (
            <small style={{ color: '#FF9800', marginTop: '5px' }}>
              ⏳ Searching...
            </small>
          )}
        </div>

        {/* Category Filter */}
        <div>
          <label
            style={{
              display: 'block',
              marginBottom: '5px',
              fontWeight: 'bold',
              color: '#333',
            }}
          >
            📁 Filter by Category
          </label>
          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px',
              boxSizing: 'border-box',
              cursor: 'pointer',
            }}
          >
            <option value="">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Stationery">Stationery</option>
          </select>
          {isPending && (
            <small style={{ color: '#FF9800', marginTop: '5px' }}>
              ⏳ Filtering...
            </small>
          )}
        </div>
      </div>

      {/* Results Info */}
      <div
        style={{
          marginBottom: '15px',
          padding: '10px',
          backgroundColor: '#e8f5e9',
          borderRadius: '4px',
          border: '1px solid #4CAF50',
        }}
      >
        <strong>Found {filteredProducts.length} product(s)</strong>
        {searchQuery && ` matching "${searchQuery}"`}
        {selectedCategory && ` in ${selectedCategory}`}
        {isPending && ' - updating...'}
      </div>

      {/* Product List */}
      <div
        style={{
          display: 'grid',
          gap: '10px',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        }}
      >
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              style={{
                padding: '15px',
                backgroundColor: 'white',
                border: '1px solid #ddd',
                borderRadius: '4px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                opacity: isPending ? 0.7 : 1,
                transition: 'opacity 0.3s ease',
              }}
            >
              <h4 style={{ margin: '0 0 10px 0', color: '#333' }}>
                {product.name}
              </h4>
              <p style={{ margin: '5px 0', color: '#666', fontSize: '14px' }}>
                <strong>Category:</strong> {product.category}
              </p>
              <p
                style={{
                  margin: '5px 0',
                  color: '#4CAF50',
                  fontSize: '16px',
                  fontWeight: 'bold',
                }}
              >
                ${product.price}
              </p>
            </div>
          ))
        ) : (
          <div
            style={{
              gridColumn: '1 / -1',
              padding: '20px',
              textAlign: 'center',
              color: '#999',
            }}
          >
            <p>No products found</p>
          </div>
        )}
      </div>

      {/* React 18 Features Explanation */}
      <div
        style={{
          marginTop: '30px',
          padding: '15px',
          backgroundColor: '#e3f2fd',
          borderRadius: '4px',
          border: '1px solid #2196F3',
        }}
      >
        <h4 style={{ color: '#1976D2', margin: '0 0 10px 0' }}>
          ✨ React 18 Features Used:
        </h4>
        <ul style={{ margin: '0', paddingLeft: '20px', color: '#333' }}>
          <li>
            <strong>useTransition Hook:</strong> Marks state updates as
            non-urgent, keeping the UI responsive while filtering happens in
            the background
          </li>
          <li>
            <strong>Automatic Batching:</strong> React 18 automatically batches
            state updates from event handlers, reducing re-renders
          </li>
          <li>
            <strong>isPending State:</strong> Shows visual feedback when data is
            being processed (search/filter operations)
          </li>
          <li>
            <strong>Concurrent Rendering:</strong> Long operations don't block
            user input - type smoothly while filtering happens
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SearchComponent;
