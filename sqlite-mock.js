// sqlite-mock.js
const dummyDB = {
  execAsync: async () => [],
  runAsync: async () => ({ lastInsertRowId: 0, changes: 0 }),
  getFirstAsync: async () => null,
  getAllAsync: async () => [],
  prepareAsync: async () => ({
    executeAsync: async () => ({ getAllAsync: async () => [] }),
    finalizeAsync: async () => {},
  }),
};

module.exports = {
  openDatabaseAsync: async () => dummyDB,
  openDatabaseSync: () => dummyDB,
};
