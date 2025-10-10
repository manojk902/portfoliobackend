import UserModel from "../model/user.model";

export const searchUsers = async (searchTerm: string, limit: number) => {
  const filters: any = {};

  if (searchTerm) {
    filters.$or = [
      { firstName: { $regex: searchTerm, $options: "i" } },
      { lastName: { $regex: searchTerm, $options: "i" } },
      { email: { $regex: searchTerm, $options: "i" } },
      { userName: { $regex: searchTerm, $options: "i" } },
      { designation: { $regex: searchTerm, $options: "i" } },
      { city: { $regex: searchTerm, $options: "i" } },
      { state: { $regex: searchTerm, $options: "i" } },
      { country: { $regex: searchTerm, $options: "i" } },
      { gender: { $regex: searchTerm, $options: "i" } },
    ];
  }

  return await UserModel.find(filters).limit(limit);
};
