const Restaurant = require("../models/Restaurant");

exports.getRestaurants = async (req, res) => {
  try {
    const {
      search,
      minRating,
      maxCost,
      page = 1,
      limit = 10,
      sort
    } = req.query;

    let query = {};

    // 🔎 Search by name
    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    // ⭐ Filter by rating
    if (minRating) {
      query.rating = { $gte: Number(minRating) };
    }

    // 💰 Filter by cost
    if (maxCost) {
      query.costForTwo = { $lte: Number(maxCost) };
    }

    // 📄 Pagination logic
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    const skip = (pageNumber - 1) * limitNumber;

    // 📊 Sorting logic
    let sortOption = {};
    if (sort) {
      const sortField = sort.replace("-", "");
      sortOption[sortField] = sort.startsWith("-") ? -1 : 1;
    }

    // 🔥 Fetch data
    const restaurants = await Restaurant.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNumber);

    // 📦 Count total documents for metadata
    const total = await Restaurant.countDocuments(query);

    res.json({
      total,
      page: pageNumber,
      pages: Math.ceil(total / limitNumber),
      results: restaurants.length,
      data: restaurants
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    res.json(restaurant);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
