import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Initial state
const initialState = {
  vendors: [],
  loading: false,
  error: null,
  searchTerm: '',
  statusFilter: 'all',
  currentPage: 1,
  itemsPerPage: 10
};

// No initial sample data - start with empty state

// Action types
const ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_VENDORS: 'SET_VENDORS',
  ADD_VENDOR: 'ADD_VENDOR',
  UPDATE_VENDOR: 'UPDATE_VENDOR',
  DELETE_VENDOR: 'DELETE_VENDOR',
  SET_SEARCH_TERM: 'SET_SEARCH_TERM',
  SET_STATUS_FILTER: 'SET_STATUS_FILTER',
  SET_CURRENT_PAGE: 'SET_CURRENT_PAGE',
  SET_ITEMS_PER_PAGE: 'SET_ITEMS_PER_PAGE'
};

// Reducer function
const vendorReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    
    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    
    case ACTIONS.SET_VENDORS:
      return { ...state, vendors: action.payload, loading: false, error: null };
    
    case ACTIONS.ADD_VENDOR:
      const newVendor = {
        ...action.payload,
        id: Date.now(), // Simple ID generation
        createdAt: new Date().toISOString()
      };
      return { 
        ...state, 
        vendors: [...state.vendors, newVendor],
        loading: false,
        error: null
      };
    
    case ACTIONS.UPDATE_VENDOR:
      return {
        ...state,
        vendors: state.vendors.map(vendor =>
          vendor.id === action.payload.id
            ? { ...vendor, ...action.payload, updatedAt: new Date().toISOString() }
            : vendor
        ),
        loading: false,
        error: null
      };
    
    case ACTIONS.DELETE_VENDOR:
      return {
        ...state,
        vendors: state.vendors.filter(vendor => vendor.id !== action.payload),
        loading: false,
        error: null
      };
    
    case ACTIONS.SET_SEARCH_TERM:
      return { ...state, searchTerm: action.payload, currentPage: 1 };
    
    case ACTIONS.SET_STATUS_FILTER:
      return { ...state, statusFilter: action.payload, currentPage: 1 };
    
    case ACTIONS.SET_CURRENT_PAGE:
      return { ...state, currentPage: action.payload };
    
    case ACTIONS.SET_ITEMS_PER_PAGE:
      return { ...state, itemsPerPage: action.payload, currentPage: 1 };
    
    default:
      return state;
  }
};

// Create context
const VendorContext = createContext();

// Provider component
export const VendorProvider = ({ children }) => {
  const [state, dispatch] = useReducer(vendorReducer, initialState);

  // Load initial data
  useEffect(() => {
    const savedVendors = localStorage.getItem('vendors');
    if (savedVendors) {
      dispatch({ type: ACTIONS.SET_VENDORS, payload: JSON.parse(savedVendors) });
    } else {
      dispatch({ type: ACTIONS.SET_VENDORS, payload: [] }); // Start with empty array
    }
  }, []);

  // Save to localStorage whenever vendors change
  useEffect(() => {
    if (state.vendors.length > 0) {
      localStorage.setItem('vendors', JSON.stringify(state.vendors));
    }
  }, [state.vendors]);

  // Action creators
  const addVendor = (vendorData) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      dispatch({ type: ACTIONS.ADD_VENDOR, payload: vendorData });
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
    }
  };

  const updateVendor = (vendorData) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      dispatch({ type: ACTIONS.UPDATE_VENDOR, payload: vendorData });
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
    }
  };

  const deleteVendor = (vendorId) => {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      dispatch({ type: ACTIONS.DELETE_VENDOR, payload: vendorId });
    } catch (error) {
      dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
    }
  };

  const setSearchTerm = (term) => {
    dispatch({ type: ACTIONS.SET_SEARCH_TERM, payload: term });
  };

  const setStatusFilter = (status) => {
    dispatch({ type: ACTIONS.SET_STATUS_FILTER, payload: status });
  };

  const setCurrentPage = (page) => {
    dispatch({ type: ACTIONS.SET_CURRENT_PAGE, payload: page });
  };

  const setItemsPerPage = (items) => {
    dispatch({ type: ACTIONS.SET_ITEMS_PER_PAGE, payload: items });
  };

  // Get filtered vendors
  const getFilteredVendors = () => {
    let filtered = state.vendors;

    // Apply search filter
    if (state.searchTerm) {
      filtered = filtered.filter(vendor =>
        vendor.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
        vendor.email.toLowerCase().includes(state.searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (state.statusFilter !== 'all') {
      filtered = filtered.filter(vendor => 
        vendor.status.toLowerCase() === state.statusFilter.toLowerCase()
      );
    }

    return filtered;
  };

  // Get paginated vendors
  const getPaginatedVendors = () => {
    const filtered = getFilteredVendors();
    const startIndex = (state.currentPage - 1) * state.itemsPerPage;
    const endIndex = startIndex + state.itemsPerPage;
    return filtered.slice(startIndex, endIndex);
  };

  // Get vendor by ID
  const getVendorById = (id) => {
    return state.vendors.find(vendor => vendor.id === parseInt(id));
  };

  // Get total pages
  const getTotalPages = () => {
    const filtered = getFilteredVendors();
    return Math.ceil(filtered.length / state.itemsPerPage);
  };

  const value = {
    ...state,
    addVendor,
    updateVendor,
    deleteVendor,
    setSearchTerm,
    setStatusFilter,
    setCurrentPage,
    setItemsPerPage,
    getFilteredVendors,
    getPaginatedVendors,
    getVendorById,
    getTotalPages
  };

  return (
    <VendorContext.Provider value={value}>
      {children}
    </VendorContext.Provider>
  );
};

// Custom hook to use the context
export const useVendor = () => {
  const context = useContext(VendorContext);
  if (!context) {
    throw new Error('useVendor must be used within a VendorProvider');
  }
  return context;
};

export default VendorContext;
