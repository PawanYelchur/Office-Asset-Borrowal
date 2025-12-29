import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { validate } from "class-validator";
import { ExtractJwt,Strategy } from "passport-jwt"

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy)
{
    constructor(){
        super({
            jwtFromRequest:ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration:false,
            secretOrKey:'abcdefghijklmnop',
        })
    }
    validate(payload:any){
        console.log('JWT PAYLOAD:', payload);
 
        return {emp_id:payload.emp_id,email:payload.email,role:payload.role};
    }
}