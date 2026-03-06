// In-memory mock database for testing without MongoDB
const mockStore = {
    users: [],
    listings: [],
    transactions: [],
    meterData: [],
};

class MockModel {
    constructor(data) {
        this.data = data;
        this._id = data._id || Math.random().toString(36).substr(2, 9);
    }

    async save() {
        return this;
    }

    toJSON() {
        return this.data;
    }
}

const createMockMongoose = () => {
    return {
        connect: async () => ({
            connection: {
                host: 'mock-in-memory',
            },
        }),
        Schema: function (schema) {
            this.schema = schema;
        },
        model: (modelName, schema) => {
            const collection = mockStore[modelName.toLowerCase() + 's'] || [];

            return {
                findOne: async (query) => {
                    const result = collection.find((item) => {
                        for (const key in query) {
                            if (item[key] !== query[key]) return false;
                        }
                        return true;
                    });
                    return result ? new MockModel(result) : null;
                },
                findById: async (id) => {
                    const result = collection.find((item) => item._id === id || item._id?.toString() === id);
                    return result ? new MockModel(result) : null;
                },
                find: async (query = {}) => {
                    return collection
                        .filter((item) => {
                            for (const key in query) {
                                if (item[key] !== query[key]) return false;
                            }
                            return true;
                        })
                        .map((item) => new MockModel(item));
                },
                countDocuments: async (query = {}) => {
                    return collection.filter((item) => {
                        for (const key in query) {
                            if (item[key] !== query[key]) return false;
                        }
                        return true;
                    }).length;
                },
                findByIdAndUpdate: async (id, update, opts = {}) => {
                    const idx = collection.findIndex((item) => item._id === id || item._id?.toString() === id);
                    if (idx !== -1) {
                        const updated = { ...collection[idx], ...update.$inc };
                        collection[idx] = updated;
                        return opts.new ? new MockModel(updated) : new MockModel(collection[idx]);
                    }
                    return null;
                },
                create: async (data) => {
                    const item = {
                        _id: Math.random().toString(36).substr(2, 9),
                        ...data,
                    };
                    collection.push(item);
                    return new MockModel(item);
                },
                updateOne: async (query, update) => {
                    const item = collection.find((item) => {
                        for (const key in query) {
                            if (item[key] !== query[key]) return false;
                        }
                        return true;
                    });
                    if (item) {
                        Object.assign(item, update.$set || update);
                    }
                    return { matched: item ? 1 : 0 };
                },
                aggregate: async (pipeline) => {
                    return [];
                },
                populate: function () {
                    return this;
                },
                sort: function () {
                    return this;
                },
                limit: function () {
                    return this;
                },
            };
        },
        connection: {
            on: () => {},
        },
    };
};

module.exports = {
    createMockMongoose,
    mockStore,
};
