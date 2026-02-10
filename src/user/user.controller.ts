import { Controller, Get, UseGuards } from '@nestjs/common';
import { RolesGuard } from '../guards/roles/roles.guard';
import { Roles } from '../guards/roles/roles.decorator';
import { Role } from '../guards/roles/roles.enums';

@Controller('user')
export class UserController {
  @Get('admin-data')
  @UseGuards(RolesGuard)
  @Roles(Role.Admin)
 getAdminData() {
    return {
      message: "only admin can access"
    }
  }
}
