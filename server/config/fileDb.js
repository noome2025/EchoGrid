const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, '../data/testdb.json');

// Ensure data directory exists
const dataDir = path.dirname(DB_FILE);
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize database file
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({
        users: [],
        listings: [],
        transactions: [],
        meterData: []
    }), 'utf8');
}

class FileDB {
    static loadDB() {
        try {
            const data = fs.readFileSync(DB_FILE, 'utf8');
            return JSON.parse(data);
        } catch (e) {
            return { users: [], listings: [], transactions: [], meterData: [] };
        }
    }

    static saveDB(db) {
        fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
    }

    static generateId() {
        return Math.random().toString(36).substr(2, 24);
    }
}

class FileDBModel {
    constructor(data = {}) {
        this._id = data._id || FileDB.generateId();
        Object.assign(this, data);
    }

    async save() {
        return this;
    }

    toJSON() {
        return { ...this };
    }

    populate(field) {
        return this;
    }
}

function createFileDBModel(collection) {
    return {
        findOne: async (query) => {
            const db = FileDB.loadDB();
            const col = db[collection] || [];
            const result = col.find(item => {
                for (const key in query) {
                    if (item[key] !== query[key]) return false;
                }
                return true;
            });
            return result ? new FileDBModel(result) : null;
        },

        findById: async (id) => {
            const db = FileDB.loadDB();
            const col = db[collection] || [];
            const result = col.find(item => item._id === id || item._id?.toString() === id);
            return result ? new FileDBModel(result) : null;
        },

        find: async (query = {}) => {
            const db = FileDB.loadDB();
            const col = db[collection] || [];
            return col
                .filter(item => {
                    for (const key in query) {
                        if (key === '$or') {
                            return query.$or.some(q => {
                                for (const k in q) {
                                    if (item[k] === q[k]) return true;
                                }
                                return false;
                            });
                        }
                        if (item[key] !== query[key]) return false;
                    }
                    return true;
                })
                .map(item => new FileDBModel(item));
        },

        countDocuments: async (query = {}) => {
            const db = FileDB.loadDB();
            const col = db[collection] || [];
            return col.filter(item => {
                for (const key in query) {
                    if (item[key] !== query[key]) return false;
                }
                return true;
            }).length;
        },

        findByIdAndUpdate: async (id, update, opts = {}) => {
            const db = FileDB.loadDB();
            const col = db[collection] || [];
            const idx = col.findIndex(item => item._id === id || item._id?.toString() === id);
            if (idx !== -1) {
                if (update.$set) {
                    col[idx] = { ...col[idx], ...update.$set };
                } else if (update.$inc) {
                    for (const key in update.$inc) {
                        col[idx][key] = (col[idx][key] || 0) + update.$inc[key];
                    }
                } else {
                    col[idx] = { ...col[idx], ...update };
                }
                FileDB.saveDB(db);
                return opts.new ? new FileDBModel(col[idx]) : new FileDBModel(col[idx]);
            }
            return null;
        },

        create: async (data) => {
            const db = FileDB.loadDB();
            const col = db[collection] || [];
            const item = new FileDBModel(data);
            col.push({ ...item });
            db[collection] = col;
            FileDB.saveDB(db);
            return new FileDBModel(item);
        },

        updateOne: async (query, update) => {
            const db = FileDB.loadDB();
            const col = db[collection] || [];
            const idx = col.findIndex(item => {
                for (const key in query) {
                    if (item[key] !== query[key]) return false;
                }
                return true;
            });
            if (idx !== -1) {
                if (update.$set) {
                    col[idx] = { ...col[idx], ...update.$set };
                } else {
                    col[idx] = { ...col[idx], ...update };
                }
                FileDB.saveDB(db);
            }
            return { matched: idx !== -1 ? 1 : 0 };
        },

        updateMany: async (query, update) => {
            const db = FileDB.loadDB();
            const col = db[collection] || [];
            let matched = 0;
            col.forEach(item => {
                let matches = true;
                for (const key in query) {
                    if (item[key] !== query[key]) matches = false;
                }
                if (matches) {
                    if (update.$set) {
                        Object.assign(item, update.$set);
                    } else {
                        Object.assign(item, update);
                    }
                    matched++;
                }
            });
            FileDB.saveDB(db);
            return { matched };
        },

        aggregate: async (pipeline) => {
            const db = FileDB.loadDB();
            const col = db[collection] || [];
            return col;
        },

        deleteOne: async (query) => {
            const db = FileDB.loadDB();
            const col = db[collection] || [];
            const idx = col.findIndex(item => {
                for (const key in query) {
                    if (item[key] !== query[key]) return false;
                }
                return true;
            });
            if (idx !== -1) {
                col.splice(idx, 1);
                FileDB.saveDB(db);
                return { deletedCount: 1 };
            }
            return { deletedCount: 0 };
        },
    };
}

module.exports = { FileDB, FileDBModel, createFileDBModel };
