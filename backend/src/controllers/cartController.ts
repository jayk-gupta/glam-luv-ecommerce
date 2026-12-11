import { Request, Response } from "express";
import mongoose from "mongoose";
import Cart from "../models/Cart.js";
import { HttpError } from "../middleware/errorHandler.js";

interface AuthRequest extends Request {
  userPayload: {
    userId: string;
  };
}

function checkProductId(productId: unknown) {
  if (typeof productId !== "string" || !mongoose.isValidObjectId(productId)) {
    throw new HttpError(400, "Invalid product ID");
  }
}

function checkQuantity(quantity: unknown) {
  if (!Number.isInteger(quantity) || (quantity as number) < 1) {
    throw new HttpError(400, "Quantity must be a whole number, 1 or more");
  }
}
//////////////////////////////////////////////////////////
// GET CART
export const getCart = async (req: AuthRequest, res: Response) => {
  const userId = req.userPayload.userId;
  // find user cart
  const cart = await Cart.findOne({
    user: userId,
  }).populate("items.product", "name price api_featured_image");

  if (!cart) return res.status(200).json({ items: [] });
  res.status(200).json(cart);
};
//////////////////////////////////////////////////////////
// ADD TO CART

export const addToCart = async (req: AuthRequest, res: Response) => {
  const userId = req.userPayload.userId;
  const { productId, quantity = 1 } = req.body;
  checkProductId(productId);
  checkQuantity(quantity);
  // find user cart
  let cart = await Cart.findOne({ user: userId });
  // if no cart then create cart
  if (!cart) {
    cart = new Cart({ user: userId, items: [] });
  }
  // if item already exists in cart then increase quantity
  const existingItem = cart.items.find(
    (item) => item.product?.toString() == productId
  );
  if (existingItem) {
    existingItem.quantity += quantity;
  }
  // else push item to cart
  else {
    cart.items.push({ product: productId, quantity });
  }
  // save cart
  await cart.save();
  res.status(200).json({ message: "Cart updated", cart });
};
//////////////////////////////////////////////////////////
// Update Cart
export const updateCartItem = async (req: AuthRequest, res: Response) => {
  const userId = req.userPayload.userId;
  const { productId, quantity } = req.body;
  checkProductId(productId);
  checkQuantity(quantity);

  const cart = await Cart.findOne({ user: userId });
  // if cart does not exist
  if (!cart) throw new HttpError(404, "Cart not found");

  const item = cart.items.find(
    (item) => item.product?.toString() == productId
  );

  if (!item) throw new HttpError(404, "Item not in cart");

  item.quantity = quantity;
  await cart.save();
  res.status(200).json({ message: "Quantity updated", cart });
};
/////////////////////////////////////////////////////////////////
// DELETE/REMOVE

export const removeFromCart = async (req: AuthRequest, res: Response) => {
  const userId = req.userPayload.userId;
  const { productId } = req.body;
  checkProductId(productId);

  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw new HttpError(404, "Cart not found");
  cart.set(
    "items",
    cart.items.filter((item) => item.product?.toString() !== productId)
  );
  await cart.save();

  res.status(200).json({ message: "Item removed", cart });
};

export const clearCart = async (req: AuthRequest, res: Response) => {
  const userId = req.userPayload.userId;

  const cart = await Cart.findOne({ user: userId });
  if (!cart) throw new HttpError(404, "Cart not found");

  //   empty cart
  cart.set("items", []);
  await cart.save();
  res.status(200).json({ message: "Cart cleared", cart });
};
