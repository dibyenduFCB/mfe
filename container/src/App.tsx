import React, { lazy, Suspense } from "react";
import Header from "./Header";

// Dynamically import mfe1 using Module Federation
const MFE1App = lazy(() => import("mfe1/app"));

const App: React.FC = () => (
  <>
    <Header />
    <main style={{ padding: 20 }}>
      <section style={{ marginTop: 20 }}>
        <h1>Container (Root MFE)</h1>
        <p>This is the main container application.</p>
        
        {/* Load MFE1 component here */}
        <Suspense fallback={<div>Loading MFE1...</div>}>
          <MFE1App />
        </Suspense>
      </section>
    </main>
  </>
);

export default App;
