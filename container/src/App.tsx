import React, { lazy, Suspense } from "react";
import Header from "./Header";
import SearchComponent from "./SearchComponent";
import PaginationComponent from "./PaginationComponent";

// Dynamically import mfe1 using Module Federation
const MFE1App = lazy(() => import("mfe1/app"));

const App: React.FC = () => (
  <>
    <Header />
    <main style={{ padding: 20 }}>
      <section style={{ marginTop: 20 }}>
        <h1>Container (Root MFE)</h1>
        <p>This is the main container application with React 18 & TanStack Query demos.</p>
        
        {/* React 18 Features Component */}
        <SearchComponent />
        
        {/* TanStack Query Pagination Component */}
        <PaginationComponent />
        
        {/* Load MFE1 component here */}
        <section style={{ marginTop: 30 }}>
          <h2 style={{ marginBottom: 15 }}>Child Micro-Frontend (MFE1)</h2>
          <Suspense fallback={<div style={{ padding: 20, textAlign: 'center' }}>Loading MFE1...</div>}>
            <MFE1App />
          </Suspense>
        </section>
      </section>
    </main>
  </>
);

export default App;
