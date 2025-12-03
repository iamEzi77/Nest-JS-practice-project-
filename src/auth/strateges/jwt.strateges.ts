import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-jwt";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor() {
    super({
      jwtFromRequest: (req) => {
        if (!req.headers || !req.headers['authorization']) return null;
        const authHeader = req.headers['authorization'];
        // Extract token from "Bearer <token>" format
        if (authHeader.startsWith('Bearer ')) {
          return authHeader.substring(7);
        }
        return authHeader;
      },
      secretOrKey: process.env.JWT_SECRET,
    });
  }

  async validate(payload: any) {
    return payload;
  }
}
