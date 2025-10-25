// src/components/TableSelection.js
import React, { useEffect, useState } from 'react';
import API from '../Api';

export default function TableSelection({ bookingData, restaurant, onBack, onConfirm, message }) {
  const [selectedTable, setSelectedTable] = useState(null);
  const [tables, setTables] = useState([]);

  // Fetch availability for this date/time/guests
  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await API.get('/api/bookings/availability', {
          params: {
            restaurantId: restaurant.id, // optional in backend
            date: bookingData.date,
            time: bookingData.time,
            guests: bookingData.guests,
          },
        });
        setTables(data.tables || []);
      } catch (e) {
        // fallback: show all tables as available so the grid renders
        setTables([
          // capacity 1
          { id: 16, name: 'Table 16', capacity: 1, status: 'Available' },
          { id: 17, name: 'Table 17', capacity: 1, status: 'Available' },
          { id: 18, name: 'Table 18', capacity: 1, status: 'Available' },
          { id: 1, name: 'Table 1', capacity: 2, status: 'Available' },
          { id: 2, name: 'Table 2', capacity: 2, status: 'Available' },
          { id: 3, name: 'Table 3', capacity: 2, status: 'Available' },
          { id: 13, name: 'Table 13', capacity: 3, status: 'Available' },
          { id: 14, name: 'Table 14', capacity: 3, status: 'Available' },
          { id: 15, name: 'Table 15', capacity: 3, status: 'Available' },
          { id: 4, name: 'Table 4', capacity: 4, status: 'Available' },
          { id: 5, name: 'Table 5', capacity: 4, status: 'Available' },
          { id: 6, name: 'Table 6', capacity: 4, status: 'Available' },
          { id: 7, name: 'Table 7', capacity: 5, status: 'Available' },
          { id: 8, name: 'Table 8', capacity: 5, status: 'Available' },
          { id: 9, name: 'Table 9', capacity: 5, status: 'Available' },
          { id: 10, name: 'Table 10', capacity: 6, status: 'Available' },
          { id: 11, name: 'Table 11', capacity: 6, status: 'Available' },
          { id: 12, name: 'Table 12', capacity: 6, status: 'Available' },
        ]);
      }
    };
    load();
  }, [restaurant.id, bookingData.date, bookingData.time, bookingData.guests]);

  const filteredTables = tables.filter(table => table.capacity === Number(bookingData.guests));

  const handleSelectTable = (table) => {
    if (table.status === "Confirmed" || table.status === "Pending") return; // Can't select booked or held tables
    setSelectedTable(table);
  };

  const handleConfirm = () => {
    if (!selectedTable) return;
    onConfirm({ ...bookingData, table: selectedTable });
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3 style={styles.title}>Book a Table</h3>
          <button onClick={onBack} style={styles.closeBtn}>×</button>
        </div>

        <h4 style={styles.subtitle}>Select a Table</h4>
        <p style={styles.infoText}>
          Showing tables for <strong>{bookingData.guests} guests</strong> on <strong>{bookingData.date}</strong> at <strong>{bookingData.time}</strong>
        </p>
        {message && <div style={styles.inlineWarn}>⚠️ {message}</div>}

        {/* Status Legend */}
        <div style={styles.legend}>
          <span style={{ ...styles.legendItem, backgroundColor: '#4CAF50' }}>Available</span>
          <span style={{ ...styles.legendItem, backgroundColor: '#FFC107' }}>Pending</span>
          <span style={{ ...styles.legendItem, backgroundColor: '#F44336' }}>Confirmed</span>
        </div>

        {/* Tables Grid or No Tables Message */}
        {filteredTables.length === 0 ? (
          <p style={styles.noTables}>
            No tables available for {bookingData.guests} guests. 
            Please go back and choose a different number of guests.
          </p>
        ) : (
          <div style={styles.tablesGrid}>
            {filteredTables.map((table) => (
              <div
                key={table.id}
                style={{
                  ...styles.tableCard,
                  backgroundColor:
                    table.status === "Available"
                      ? "#4CAF50" // green
                      : table.status === "Pending"
                      ? "#FFC107" // yellow
                      : "#F44336", // red for confirmed
                  cursor: table.status === "Confirmed" ? "not-allowed" : "pointer",
                  border: selectedTable?.id === table.id ? "2px solid #333" : "none",
                }}
                onClick={() => handleSelectTable(table)}
              >
                <h4 style={styles.tableName}>{table.name}</h4>
                <div style={styles.tableInfo}>
                  <div>Capacity: {table.capacity} guests</div>
                  <div style={styles.statusBadge}>{table.status}</div>
                </div>
                {table.status !== "Confirmed" && table.status !== "Pending" && (
                  <button
                    style={{
                      ...styles.selectBtn,
                      backgroundColor: table.status === "Pending" ? "#FF9800" : "#f58a2c",
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectTable(table);
                    }}
                  >
                    Select Table
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        <div style={styles.footerButtons}>
          <button onClick={onBack} style={styles.backBtn}>
            Back to Date & Time
          </button>
          {selectedTable && selectedTable.status === 'Available' && (
          <button 
            onClick={handleConfirm} 
            style={styles.confirmBtn}
          >
            Confirm Booking
          </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    width: '90%',
    maxWidth: '800px',
    maxHeight: '90vh',
    overflowY: 'auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  title: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: '#888',
  },
  subtitle: {
    fontSize: '18px',
    marginBottom: '10px',
    color: '#333',
  },
  infoText: {
    fontSize: '14px',
    color: '#555',
    marginBottom: '20px',
  },
  legend: {
    display: 'flex',
    gap: '15px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  legendItem: {
    padding: '4px 10px',
    borderRadius: '4px',
    color: 'white',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  inlineWarn: {
    background: '#fff8e6',
    border: '1px solid #ffe1b2',
    padding: '10px',
    borderRadius: '8px',
    color: '#a15c00',
    marginBottom: '16px',
  },
  noTables: {
    textAlign: 'center',
    color: '#f58a2c',
    fontSize: '16px',
    padding: '20px',
    fontStyle: 'italic',
  },
  tablesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
    marginBottom: '30px',
  },
  tableCard: {
    padding: '15px',
    borderRadius: '8px',
    color: 'white',
    textAlign: 'center',
    transition: 'transform 0.2s',
    cursor: 'pointer',
  },
  tableName: {
    fontSize: '18px',
    marginBottom: '10px',
    fontWeight: 'bold',
  },
  tableInfo: {
    fontSize: '14px',
    marginBottom: '10px',
  },
  statusBadge: {
    fontSize: '12px',
    fontWeight: 'bold',
    padding: '2px 6px',
    borderRadius: '10px',
    display: 'inline-block',
    marginTop: '5px',
  },
  selectBtn: {
    backgroundColor: '#f58a2c',
    color: 'white',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
    width: '100%',
  },
  footerButtons: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px',
  },
  backBtn: {
    backgroundColor: '#eee',
    color: '#333',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '6px',
    fontSize: '14px',
    cursor: 'pointer',
    flex: 1,
  },
  confirmBtn: {
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    padding: '10px 15px',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    flex: 1,
  },
};