import { Request, Response } from "express";
import { searchUsers } from "../service/searchUser.service";

export const searchUsersController = async (req: Request, res: Response) => {
  try {
    const { q, limit } = req.query;
    const searchTerm = q ? q.toString() : "";
    const parsedLimit = limit ? Number(limit) : 10;

    const searchedUser = await searchUsers(searchTerm, parsedLimit);

    if (searchedUser.length > 0) {
      return res.status(200).json({
        status: "success",
        message: "User(s) found",
        data: searchedUser,
      });
    } else {
      return res.status(404).json({
        status: "not-found",
        message: "No users found",
      });
    }
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Server error",
      error,
    });
  }
};
