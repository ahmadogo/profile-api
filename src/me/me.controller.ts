import { Controller, Get } from '@nestjs/common';
import { MeService } from './provider/me.service';

@Controller('me')
export class MeController {
  constructor(private readonly meService: MeService) {}

  @Get()
  async getProfile() {
    return this.meService.getProfile();
  }
}
