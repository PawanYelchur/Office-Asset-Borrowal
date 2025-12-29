import { BadGatewayException, BadRequestException, HttpException, Injectable, Post } from '@nestjs/common';
import { AuthDto } from './dto/auth.dto';
import { createUserDto } from './dto/createUser.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import * as schema from './employee.schema';
import { Inject } from '@nestjs/common/decorators/core/inject.decorator';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';
import { updateEmployeDto } from './dto/updateEmployee.dto';

@Injectable()
export class AuthService {

    constructor(private jwtService:JwtService,
        @Inject('DrizzleDb') private db: NodePgDatabase<typeof schema>,
    ){}

    async login(credentials:AuthDto){
        const {email,pwd}=credentials;

        const [found]=await this.db
                              .select()
                              .from(schema.EmployeeSchema)
                              .where(eq(schema.EmployeeSchema.email,email));
        if(!found)
        {
            throw new HttpException('User Not Found',404);
        }
        const ismatch=bcrypt.compareSync(pwd,found.password);
        if(ismatch)
        {
            const payload={emp_id:found.emp_id,email:found.email,role:found.role};
            return this.jwtService.sign(payload);
        }

        throw new HttpException('Invalid Credentials',404);
    }



    async signup(signupDetails:createUserDto){
        //hashing password keept the salt rounds upto your own wish
        const saltOrRounds=10;
        const hashpwd=bcrypt.hashSync(signupDetails.pwd,saltOrRounds);


        await this.db.insert(schema.EmployeeSchema).values({
            emp_id: signupDetails.emp_id,
            name: signupDetails.name,
            email: signupDetails.email,
            password: hashpwd,
        });

        return {"signup Successfull":true};
    }



    async getUserData(data:string){
        console.log('ID:', data);
        const [result]=await this.db
                               .select({name:schema.EmployeeSchema.name,
                                       email:schema.EmployeeSchema.email,
                                       role:schema.EmployeeSchema.role,
                                       created_At:schema.EmployeeSchema.created_at})
                               .from(schema.EmployeeSchema)
                               .where(eq(schema.EmployeeSchema.emp_id,data));
        return result;
    }


    async updateEmpInfo(payload,emp_id: string,updateDetails: updateEmployeDto)
    {
        const isSelfChange = payload.emp_id === emp_id;
        const isManagement = payload.role === 'management';

        if (!isSelfChange && !isManagement) {
            throw new BadRequestException(
            "Employee cannot update other employee's details",
            );
        }

        if (!isManagement && updateDetails.role) {
            throw new BadRequestException(
            'Employee cannot update his own role',
            );
        }

        const allowedRoles = ['employee', 'management', 'asset_administrator'];

        if (updateDetails.role && !allowedRoles.includes(updateDetails.role)) {
            throw new BadRequestException('Invalid role value');
        }

        var updateData: Partial<typeof schema.EmployeeSchema.$inferInsert> = {};

        if (updateDetails.name) {
            updateData.name = updateDetails.name;
        }

        if (updateDetails.email) {
            updateData.email = updateDetails.email;
        }

        if (updateDetails.pwd) {
            updateData.password = bcrypt.hashSync(updateDetails.pwd, 10);
        }

        if (isManagement && updateDetails.role) {
            updateData.role = updateDetails.role;
            updateData.granted_by = payload.emp_id;
        }

         // ✅ PREVENT EMPTY UPDATE (VERY IMPORTANT)
        if (Object.keys(updateData).length === 0) {
           throw new BadRequestException('No valid fields to update');
        }
        updateData.updated_at=new Date();
        await this.db
            .update(schema.EmployeeSchema)
            .set(updateData)
            .where(eq(schema.EmployeeSchema.emp_id, emp_id));

        return { message: 'Employee details updated successfully' };
    }

    async ViewAllEmp(payload){
        if(payload.role !== 'management'){
            throw new BadRequestException('Only management can view all employees');
        }
        const result=await this.db
                               .select({emp_id:schema.EmployeeSchema.emp_id,
                                       name:schema.EmployeeSchema.name,
                                       email:schema.EmployeeSchema.email,
                                       role:schema.EmployeeSchema.role})
                               .from(schema.EmployeeSchema);
        return result;
    }
}
