import jwt from 'jsonwebtoken';
import { config } from '@/config/index.js';

interface TokenPayload {
  userId: string;
  role: string;
  email: string;
}

export const generateToken = (userId: string, role: string, email: string): string => {
  return jwt.sign(
    {
      userId,
      role,
      email,
    },
    config.jwt.secret,
    {
      expiresIn: config.jwt.expiresIn,
    }
  );
};

export const verifyToken = (token: string): TokenPayload | null => {
  try {
    return jwt.verify(token, config.jwt.secret) as TokenPayload;
  } catch (error) {
    return null;
  }
};

export const decodeToken = (token: string): TokenPayload | null => {
  return jwt.decode(token) as TokenPayload | null;
};
