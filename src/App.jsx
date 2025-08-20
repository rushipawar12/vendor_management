
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { VendorProvider } from './context/VendorContext';
import VendorList from './pages/VendorList';
import AddVendor from './pages/AddVendor';
import EditVendor from './pages/EditVendor';
import VendorDetails from './pages/VendorDetails';

function App() {
  return (
    <VendorProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<VendorList />} />
            <Route path="/add" element={<AddVendor />} />
            <Route path="/edit/:id" element={<EditVendor />} />
            <Route path="/vendor/:id" element={<VendorDetails />} />
            {/* Catch all route - redirect to home */}
            <Route path="*" element={<VendorList />} />
          </Routes>
        </div>
      </Router>
    </VendorProvider>
  );
}

export default App;
