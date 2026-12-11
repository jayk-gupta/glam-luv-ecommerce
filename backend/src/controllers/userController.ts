import { Request, Response } from "express";
import Address from "../models/Address.js";
import Cart from "../models/Cart.js";
import User from "../models/User.js";
import { UpdateProfile } from "../types/ProfileBody.js";
import { HttpError } from "../middleware/errorHandler.js";

//////////////////////////////////////////////////////////////////
export interface AuthRequest extends Request<{}, {}, UpdateProfile> {
  userPayload: {
    userId: string;
    email: string;
  };
}

export const getProfile = async (req: AuthRequest, res: Response) => {
  const userId = req.userPayload.userId;
  const user = await User.findById(userId).select("email name phone");
  if (!user) throw new HttpError(404, "User not found");
  const addresses = await Address.find({ userId });

  res.status(200).json({
    user: {
      email: user.email,
      name: user.name,
      phone: user.phone,
    },
    addresses,
  });
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
  const userId = req.userPayload.userId;
  const { name, phone, address } = req.body;
  // 1. Update user basic info
  const updatedUser = await User.findByIdAndUpdate(
    userId,
    { name, phone },
    { returnDocument: "after", runValidators: true }
  ).select("email name phone");

  if (!updatedUser) throw new HttpError(404, "User not found");

  // 2. If address provided, update or create it
  if (address) {
    const { _id, ...addressData } = address;
    if (_id) {
      // Update existing address
      await Address.findOneAndUpdate(
        { _id, userId },
        { ...addressData },
        { returnDocument: "after", runValidators: true }
      );
    } else {
      // Create new address
      await Address.create({ ...addressData, userId });
    }
  }

  // 3. Fetch updated addresses
  const addresses = await Address.find({ userId });
  return res.status(200).json({
    message: "Profile updated successfully",
    user: updatedUser,
    addresses,
  });
};

export const deleteProfile = async (req: AuthRequest, res: Response) => {
  const userId = req.userPayload.userId;
  // Find user
  const user = await User.findById(userId);
  if (!user) throw new HttpError(404, "User not found");

  // Delete only THIS user's data. The filter inside deleteMany matters:
  // without it, MongoDB deletes every document in the collection.
  await Address.deleteMany({ userId });
  await Cart.deleteMany({ user: userId });
  // The user goes last, so if something above fails they can try again.
  await user.deleteOne();

  // ✅ Clear the httpOnly token cookie
  res.clearCookie("token", {
    httpOnly: true,
    secure: false, // keep it same as when you set cookie
    sameSite: "lax",
  });

  return res.status(200).json({
    message: "User Deleted successfully",
  });
};
