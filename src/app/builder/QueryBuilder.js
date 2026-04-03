
class QueryBuilder {
  constructor(modelQuery, query) {
    this.modelQuery = modelQuery;
    this.query = query;
  }

  // search query
  search(searchableFields) {
    const { searchTerm } = this.query;

    if (searchTerm) {
      const searchRegex = new RegExp(searchTerm, "i");
      this.modelQuery = this.modelQuery.find({
        $or: searchableFields.map((field) => ({ [field]: searchRegex })),
      });
    }

    return this;
  }

  // Price range query
  priceRange() {
    const minPrice = Number(this.query.minPrice);
    const maxPrice = Number(this.query.maxPrice);

    if (minPrice && maxPrice) {
      this.modelQuery = this.modelQuery.find({
        price: { $gte: minPrice, $lte: maxPrice },
      });
    } else if (minPrice) {
      this.modelQuery = this.modelQuery.find({ price: { $gte: minPrice } });
    } else if (maxPrice) {
      this.modelQuery = this.modelQuery.find({ price: { $lte: maxPrice } });
    }

    return this;
  }

  // filter query
  filter() {
    const queryObject = { ...this.query };

    const excludeFields = ["searchTerm", "limit", "sort", "page", "fields", "minPrice", "maxPrice"];
    excludeFields.forEach((field) => delete queryObject[field]);

    const fields = Object.entries(queryObject);
    if (!fields.length) return this;

    // Each filter key becomes an $or across its values, combined with $and
    const andConditions = fields.map(([key, value]) => {
      const values = Array.isArray(value) ? value : value.split(",");
      return {
        $or: values.map((v) => ({ [key]: v.trim() })),
      };
    });

    this.modelQuery = this.modelQuery.find({ $and: andConditions });
    return this;
  }

  // sort query
  sort() {
    const sort = (this.query.sort || "").split(",").join(" ") || "-createdAt";
    this.modelQuery = this.modelQuery.sort(sort);
    return this;
  }

  // limit query
  limit() {
    const limit = this.query.limit ? Number(this.query.limit) : Infinity;
    this.modelQuery = this.modelQuery.limit(limit);
    return this;
  }

  // pagination query
  paginate() {
    const page = Number(this.query.page) || 1;
    const limit = this.query.limit ? Number(this.query.limit) : Infinity;
    const skip = (page - 1) * limit;
    this.modelQuery = this.modelQuery.skip(skip).limit(limit);
    return this;
  }

  // field limiting
  fields() {
    const fields = (this.query.fields || "").split(",").join(" ") || "-__v";
    this.modelQuery = this.modelQuery.select(fields);
    return this;
  }

  async countTotal() {
    const totalQueries = this.modelQuery.getFilter();

    const total = await this.modelQuery.model.countDocuments(totalQueries);
    const page = Number(this.query.page) || 1;
    const limit = this.query.limit ? Number(this.query.limit) : Infinity;
    const totalPages = Math.ceil(total / limit);
    return {
      total,
      page,
      limit,
      totalPages,
    };
  }
}
export default QueryBuilder;