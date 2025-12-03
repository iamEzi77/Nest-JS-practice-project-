import { Injectable } from "@nestjs/common";
import { AuthRespository } from "./auth.repository";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {
  constructor(
    private jwtServices: JwtService
  ) { }
  async login(user: any) {
    const payload = { id: user.id, email: user.email, role: user.role };
    const token = this.jwtServices.sign(payload);
    return token;
  }
}
