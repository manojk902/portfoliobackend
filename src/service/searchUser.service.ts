import UserModel from "../model/user.model";

// ---------------------------------------------------------------------------------SEARCH USER
export const searchUsers = async (query: {
  name?: string;
  email?: string;
  userName?: string;
  designation?: string;
  city?: string;
  state?: string;
  country?: string;
  gender?: string;
}, limit:number) => {
  const {
    name,
    email,
    userName,
    designation,
    city,
    state,
    country,
    gender,
  } = query;

  const filters: any = {};

  // name can match firstName or lastName
  if (name) {
    filters.$or = [
      { firstName: { $regex: name, $options: "i" } },
      { lastName: { $regex: name, $options: "i" } },
    ];
  }

  if (email) filters.email = { $regex: email, $options: "i" };
  if (userName) filters.userName = { $regex: userName, $options: "i" };
  if (designation) filters.designation = { $regex: designation, $options: "i" };
  if (city) filters.city = { $regex: city, $options: "i" };
  if (state) filters.state = { $regex: state, $options: "i" };
  if (country) filters.country = { $regex: country, $options: "i" };
  if (gender) filters.gender = { $regex: gender, $options: "i" };

  // if no filters → return all users
  return await UserModel.find(filters).limit(limit);
};
