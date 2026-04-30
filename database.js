const fs = require('fs');
const path = require('path');

const dbPath = path.resolve(__dirname, 'data_store.json');

// Initialize store if not exists
if (!fs.existsSync(dbPath)) {
  fs.writeFileSync(dbPath, JSON.stringify([]));
  console.log('Created JSON fallback data_store.');
}

function readData() {
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data);
}

function writeData(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

const db = {
  // Insert a record
  insert: (record) => {
    const data = readData();
    data.push(record);
    writeData(data);
    return record;
  },
  
  // Find all records matching criteria
  find: (criteria) => {
    const data = readData();
    return data.filter(item => {
      for (const key in criteria) {
        if (item[key] !== criteria[key]) return false;
      }
      return true;
    });
  },

  // Find one record matching criteria
  findOne: (criteria) => {
    const data = readData();
    return data.find(item => {
      for (const key in criteria) {
        if (item[key] !== criteria[key]) return false;
      }
      return true;
    });
  },

  // Update a record by ID
  updateById: (id, entity_name, user_id, updatedDataStr) => {
    const data = readData();
    const index = data.findIndex(item => item.id === id && item.entity_name === entity_name && item.user_id === user_id);
    if (index === -1) return false;
    
    data[index].data = updatedDataStr;
    writeData(data);
    return true;
  },

  // Delete a record by ID
  deleteById: (id, entity_name, user_id) => {
    const data = readData();
    const index = data.findIndex(item => item.id === id && item.entity_name === entity_name && item.user_id === user_id);
    if (index === -1) return false;

    data.splice(index, 1);
    writeData(data);
    return true;
  }
};

module.exports = db;
