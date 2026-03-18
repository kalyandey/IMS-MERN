import jwt from 'jsonwebtoken';

export function signJwt(payload: object, secret: string, options?: jwt.SignOptions) {
  return jwt.sign(payload, secret, options);
}

export function verifyJwt(token: string, secret: string) {
  try {
    return jwt.verify(token, secret);
  } catch (err) {
    return null;
  }
}
