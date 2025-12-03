import { PassportStrategy } from "@nestjs/passport"
import { Strategy } from "passport-local"
import { AuthRespository } from "../auth.repository"
import { Injectable, UnauthorizedException } from "@nestjs/common"

@Injectable()
export class LocalStrateges extends PassportStrategy(Strategy) {
    constructor(private authrepo: AuthRespository) {
        super({
            usernameField: 'email',
            passwordField: 'password',
        })
    }

    async validate(email: string, password: string) {
        // const role = req.body.role;
        const user = await this.authrepo.validateUser({ email, password })

        if (!user) {
            throw new UnauthorizedException("user not found")
        }
        return user
    }
}