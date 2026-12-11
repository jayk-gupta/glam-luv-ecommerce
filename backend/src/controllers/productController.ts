import { Request, Response } from "express";
import Product from "../models/Product.js";
import mongoose from "mongoose";
import { HttpError } from "../middleware/errorHandler.js";

// Characters like ( * + have a special meaning in a regular expression.
// Putting a backslash before them makes MongoDB search for them as plain text.
function escapeRegex(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export const getProductById = async (req: Request, res: Response) => {
  const { id } = req.params;
  // Validate if the ID is a valid ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new HttpError(400, "Invalid product ID format");
  }

  const product = await Product.findById(id);
  if (!product) throw new HttpError(404, "Product not found");
  return res.json(product);
};

export const getProducts = async (req: Request, res: Response) => {
  const { product_type, category, brand, tag_list, page = "1" } = req.query;
  const matchFilter: any = {};
  if (category && typeof category === "string") {
    matchFilter.category = category;
  }
  if (brand && typeof brand === "string") {
    matchFilter.brand = brand;
  }
  if (product_type && typeof product_type === "string") {
    matchFilter.product_type = product_type;
  }
  if (tag_list) {
    const tagArray = Array.isArray(tag_list) ? tag_list : [tag_list];
    matchFilter.tag_list = { $all: tagArray };
  }
  const pageNumber = Math.max(parseInt(page as string) || 1, 1);
  const limit = 10;
  const skip = (pageNumber - 1) * limit;
  const products = await Product.aggregate([
    {
      $match: matchFilter,
    },
    {
      $skip: skip,
    },
    {
      $limit: limit,
    },
    {
      $project: {
        _id: 1,
        brand: 1,
        name: 1,
        price: 1,
        category: 1,
        product_type: 1,
        tag_list: 1,
        api_featured_image: 1,
      },
    },
  ]);

  const totalProducts = await Product.countDocuments(matchFilter);
  const totalPages = Math.ceil(totalProducts / limit);

  // No matches is a normal result: 200 with an empty list.
  return res.json({
    products,
    currentPage: pageNumber,
    totalPages,
  });
};

export const searchProducts = async (req: Request, res: Response) => {
  const { q } = req.query;

  if (!q || typeof q !== "string") {
    throw new HttpError(400, "Missing search query");
  }
  if (q.length > 100) {
    throw new HttpError(400, "Search query is too long");
  }
  const searchRegex = new RegExp(escapeRegex(q), "i");

  const products = await Product.find({
    $or: [
      { name: searchRegex },
      { brand: searchRegex },
      { product_type: searchRegex },
    ],
  })
    .limit(20)
    .select("_id name brand price api_featured_image product_type");
  return res.json(products);
};
