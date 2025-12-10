import { NextFunction, Request, Response } from "express";
import { ISignIn, IUser } from "../interfaces/user.interface";
import { authService } from "../services/auth.servise";
import { tokenRepository } from "../repositories/token.repository";
import { emailService } from "../services/email.servise";
import { EmailTypeEnum } from "../enums/email-type.enum";

class AuthController {
    public async signUp(req: Request, res: Response, next: NextFunction) {
        try {
            const dto = req.body as IUser;
            const result = await authService.signUp(dto);
            res.status(201).json(result);
        } catch (e) {
            next(e);
        }
    }

    public async signIn(req: Request, res: Response, next: NextFunction) {
        try {
            const dto = req.body as ISignIn;
            const result = await authService.signIn(dto);
            res.status(201).json(result);
        } catch (e) {
            next(e);
        }
    }

    // Logout одного токена
    public async logout(req: Request, res: Response, next: NextFunction) {
        try {
            const header = req.headers.authorization;
            if (!header) return res.status(401).json({ message: "Token not provided" });

            const accessToken = header.split("Bearer ")[1];
            const token = await tokenRepository.findByParams({ accessToken } as any);
            if (!token) return res.status(401).json({ message: "Token invalid" });

            await tokenRepository.deleteByParams({ accessToken } as any);


            await emailService.sendMail(
                "kyrylodan13@gmail.com",
                EmailTypeEnum.OLD_VISITOR,
                { name: "User" }
            );

            res.json({ message: "Logged out successfully" });
        } catch (e) {
            next(e);
        }
    }

    // Logout всіх токенів
    public async logoutAll(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = res.locals.jwtPayload.userId;
            await tokenRepository.deleteByParams({ _userId: userId } as any);

            // Відправка листа
            await emailService.sendMail(
                "kyrylodan13@gmail.com",
                EmailTypeEnum.OLD_VISITOR,
                { name: "User" }
            );

            res.json({ message: "Logged out from all devices" });
        } catch (e) {
            next(e);
        }
    }
}

export const authController = new AuthController();
