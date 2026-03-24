import { UserAttributes } from "models/user.model";

export declare global {
  namespace Express {
    interface Request {
      user?: UserAttributes;
    }
  }
}
