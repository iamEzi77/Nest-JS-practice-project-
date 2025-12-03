import { Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.services';
import type { Response } from "express";;
import { LocalAuthGuard } from './strateges/guard/local-auth.guard';

@Controller()
export class AuthController {
    constructor(private authservices: AuthService) { }
    @UseGuards(LocalAuthGuard)
    @Post("login")
    async login(@Req() req, @Res() res: Response) {
        const token = await this.authservices.login(req.user)
        return res.json({ token });
    }
}
