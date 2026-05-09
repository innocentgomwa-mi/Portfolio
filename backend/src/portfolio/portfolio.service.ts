import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateContactMessageDto } from './dto/create-contact-message.dto';

@Injectable()
export class PortfolioService {
  constructor(private readonly prisma: PrismaService) {}

  getProjects() {
    return this.prisma.project.findMany({
      orderBy: { id: 'asc' },
    });
  }

  getSkillGroups() {
    return this.prisma.skillGroup.findMany({
      orderBy: { id: 'asc' },
      include: {
        skills: {
          orderBy: { id: 'asc' },
        },
      },
    });
  }

  getAboutCards() {
    return this.prisma.aboutCard.findMany({
      orderBy: { id: 'asc' },
    });
  }

  getTimelineEntries() {
    return this.prisma.timelineEntry.findMany({
      orderBy: { order: 'asc' },
    });
  }

  async getAbout() {
    return {
      cards: await this.getAboutCards(),
      timeline: await this.getTimelineEntries(),
    };
  }

  createContactMessage(data: CreateContactMessageDto) {
    return this.prisma.contactMessage.create({
      data,
    });
  }
}
