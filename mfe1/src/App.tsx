import React from 'react';
import MultiStepForm from './MultiStepForm';

const App: React.FC = () => {
  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid blue',
      borderRadius: '8px',
      backgroundColor: '#f9f9f9',
      margin: '20px 0'
    }}>
      <h2 style={{ color: '#333', marginBottom: '20px' }}>
        MFE1 - Child Micro-Frontend (Multi-Step Form)
      </h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>
        This is a shared form component from the mfe1 micro-frontend.
      </p>
      <MultiStepForm />
    </div>
  );
};

export default App;