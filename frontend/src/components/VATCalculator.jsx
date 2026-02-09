import { useState } from 'react';
import axios from 'axios';

const VATCalculator = () => {
  const [productId, setProductId] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!productId) {
      setError('Please enter a product ID');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL || ''}/products/${productId}/vat`);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Product not found');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Find Product to See VAT</h1>

      <div style={styles.formContainer}>
        <div style={styles.searchSection}>
          <label style={styles.label}>Enter Product ID:</label>
          <input
            type="number"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter product ID"
            style={styles.input}
          />
          <button
            onClick={handleSearch}
            disabled={loading}
            style={styles.button}
          >
            {loading ? 'Searching...' : 'Search Product'}
          </button>
        </div>

        {error && <p style={styles.error}>{error}</p>}

        {result && (
          <div style={styles.result}>
            <h3 style={styles.resultTitle}>Product Found:</h3>
            
            <div style={styles.productInfo}>
              <div style={styles.infoRow}>
                <span style={styles.label}>Product ID:</span>
                <span style={styles.value}>{result.productId}</span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.label}>Name:</span>
                <span style={styles.value}>{result.name}</span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.label}>Description:</span>
                <span style={styles.value}>{result.description}</span>
              </div>
              <div style={styles.infoRow}>
                <span style={styles.label}>Price:</span>
                <span style={styles.value}>${result.price}</span>
              </div>
            </div>

            <div style={styles.vatSection}>
              <div style={styles.vatRow}>
                <span style={styles.vatLabel}>VAT (15%):</span>
                <span style={styles.vatValue}>${result.vat}</span>
              </div>
              <div style={styles.totalRow}>
                <span style={styles.totalLabel}>Total with VAT:</span>
                <span style={styles.totalValue}>${result.totalWithVAT}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '600px',
    margin: '50px auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px',
    fontSize: '28px',
  },
  formContainer: {
    backgroundColor: '#f9f9f9',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  searchSection: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: 'bold',
    color: '#555',
    fontSize: '16px',
  },
  input: {
    width: '100%',
    padding: '12px',
    fontSize: '16px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    outline: 'none',
    marginBottom: '15px',
  },
  button: {
    width: '100%',
    padding: '14px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: '#007bff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  error: {
    color: 'red',
    marginTop: '15px',
    textAlign: 'center',
    fontWeight: 'bold',
    padding: '10px',
    backgroundColor: '#ffe6e6',
    borderRadius: '4px',
  },
  result: {
    marginTop: '30px',
  },
  resultTitle: {
    marginBottom: '20px',
    color: '#28a745',
    fontSize: '22px',
    borderBottom: '2px solid #28a745',
    paddingBottom: '10px',
  },
  productInfo: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '4px',
    marginBottom: '20px',
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #eee',
  },
  value: {
    fontWeight: 'normal',
    color: '#333',
  },
  vatSection: {
    backgroundColor: '#e9f7ef',
    padding: '20px',
    borderRadius: '4px',
    borderLeft: '4px solid #28a745',
  },
  vatRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px',
    fontSize: '18px',
  },
  vatLabel: {
    fontWeight: 'bold',
    color: '#555',
  },
  vatValue: {
    fontWeight: 'bold',
    color: '#28a745',
    fontSize: '20px',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    paddingTop: '15px',
    borderTop: '2px solid #28a745',
    fontSize: '20px',
  },
  totalLabel: {
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontWeight: 'bold',
    color: '#28a745',
    fontSize: '24px',
  },
};

export default VATCalculator;