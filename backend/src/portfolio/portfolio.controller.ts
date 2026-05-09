import { Body, Controller, Get, Post } from '@nestjs/common';
import { PortfolioService } from './portfolio.service';
import { CreateContactMessageDto } from './dto/create-contact-message.dto';

@Controller('api')
export class PortfolioController {
  constructor(private readonly portfolioService: PortfolioService) {}

  @Get('projects')
  getProjects() {
    return this.portfolioService.getProjects();
  }

  @Get('skills')
  getSkills() {
    return this.portfolioService.getSkillGroups();
  }

  @Get('about')
  getAbout() {
    return this.portfolioService.getAbout();
  }

  @Post('contact')
  createContactMessage(@Body() createContactMessageDto: CreateContactMessageDto) {
    return this.portfolioService.createContactMessage(createContactMessageDto);
  }
}
