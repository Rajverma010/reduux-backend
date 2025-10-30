import User from '../models/user.model';
import { IUser } from '../models/user.model';

export class UserService {
  // Register a new user
  async register(data: { name: string; email: string }) {
    const user = await User.create(data);
    return user;
  }

  // Get all users
  async getAllUsers() {
    return await User.find();
  }
}
