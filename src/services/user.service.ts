import * as bcrypt from 'bcryptjs';
import { User, IUser } from '../models/user.model';
import { generateToken } from '../utils/jwt.util';
import redisClient from '../config/redis.config';

export class UserService {
  async register(data: IUser) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await User.create({ ...data, password: hashedPassword });
    return user;
  }

  async login(email: string, password: string) {
    const user = await User.findOne({ email });
    if (!user) throw new Error('User not found');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error('Invalid credentials');

    const token = generateToken(user._id.toString());
    await redisClient.set(token, user._id.toString(), { EX: 3600 }); // store 1 hour
    return { user, token };
  }
}
