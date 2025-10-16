import { Injectable, HttpException, HttpStatus, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class MeService {
  private readonly logger = new Logger(MeService.name);

  public async getProfile() {
    let catFact = 'Cats are mysterious creatures. (fallback fact)';

    try {
      const response = await axios.get('https://catfact.ninja/fact', {
        timeout: 5000,
      });
      catFact = response.data.fact;
    } catch (error) {
      this.logger.error('Failed to fetch cat fact:', error.message);
    }

    //  response
    return {
      status: 'success',
      user: {
        email: 'abdulkareemahmad413@gmail.com',
        name: 'Ahmad Abdulkareem',
        stack: 'NestJS/TypeScript',
      },
      timestamp: new Date().toISOString(),
      fact: catFact,
    };
  }
}
