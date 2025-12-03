import { User } from "@prisma/client";
import { prisma } from "../config/db.config"
import { Injectable, UnauthorizedException } from "@nestjs/common";
import * as bcrypt from "bcryptjs"

@Injectable()
export class AuthRespository {
    async validateUser(data: any): Promise<User> {
        const user = await prisma.user.findUnique({ where: { email: data.email } })
        if (!user) {
            throw new UnauthorizedException("user not found")
        }

        const password = await bcrypt.compare(data.password, user.password);
        if (!password) {
            throw new UnauthorizedException('Password invalid');
        }

        return user
    }
}