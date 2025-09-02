import {Request, Response} from 'express'
import { searchUsers } from '../service/searchUser.service'

export const searchUsersController = async (req: Request, res: Response) => {
  try {
    const {
      name,
      email,
      userName,
      designation,
      city,
      state,
      country,
      gender,
      limit
    } = req.query;

    const parsedLimit = limit ? Number(limit) : 10;

    const searchedUser = await searchUsers({
      name: name?.toString(),
      email: email?.toString(),
      userName: userName?.toString(),
      designation: designation?.toString(),
      city: city?.toString(),
      state: state?.toString(),
      country: country?.toString(),
      gender: gender?.toString(),
    }, parsedLimit);

    if (searchedUser && searchedUser.length > 0) {
      return res.status(200).json({
        status: "success",
        message: "User(s) found",
        searchedUser,
      });
    } else {
      return res.status(404).json({
        status: "not-found",
        message: "User not found",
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
