import {Request, Response} from 'express'
import { searchUsers } from '../service/searchUser.service'

export const searchUsersController = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.query;

    // Fix: only throw error if both are missing
    if (!name && !email) {
      return res.status(403).json({ status: "required", message: "name or email is required" });
    }

    const searchedUser = await searchUsers({
      name: name?.toString(),
      email: email?.toString()
    });

    if (searchedUser && searchedUser.length > 0) {
      return res.status(200).json({ status: "success", message: "User(s) found", searchedUser });
    } else {
      return res.status(404).json({ status: "not-found", message: "User not found" });
    }
  } catch (error) {
    return res.status(500).json({ status: "error", message: "Server error", error });
  }
};
