class BaseRepository {
    constructor(model) {
        this.model = model;
    }

    async getAll(filter = {}, populateFields = '') {
        let query = this.model.find(filter);
        if (populateFields) {
            query = query.populate(populateFields);
        }
        return query;
    }

    async getById(id, populateFields = '') {
        let query = this.model.findById(id);
        if (populateFields) {
            query = query.populate(populateFields);
        }
        return query;
    }

    async getOne(filter = {}, populateFields = '') {
        let query = this.model.findOne(filter);
        if (populateFields) {
            query = query.populate(populateFields);
        }
        return query;
    }

    async create(data) {
        return this.model.create(data);
    }

    async update(id, data) {
        return this.model.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true
        });
    }

    async updateOne(filter, data) {
        return this.model.findOneAndUpdate(filter, data, {
            new: true,
            runValidators: true
        });
    }

    async delete(id) {
        return this.model.findByIdAndDelete(id);
    }

    async deleteOne(filter) {
        return this.model.findOneAndDelete(filter);
    }

    async count(filter = {}) {
        return this.model.countDocuments(filter);
    }
}

module.exports = BaseRepository;