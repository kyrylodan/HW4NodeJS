import { Router } from "express";
import {commonMiddleware} from "../middlewares/common.middleware";
import {UserValidator} from "../validators/user.validator";
import {authController} from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth.middleware";



const router = Router();

router.post(
    "/sign-up",
    commonMiddleware.isBodyValid(UserValidator.create),
    authController.signUp,
);
router.post(
    "/sign-in",
    // commonMiddleware.isBodyValid(UserValidator.signIn),
    authController.signIn,
);
router.post("/logout", authMiddleware.checkAccessToken, authController.logout);
router.post("/logout-all", authMiddleware.checkAccessToken, authController.logoutAll);
// router.post("/refresh",
//     authMiddleware.checkAccessToken,
//     authController.refresh,
//     );



export const authRouter = router;