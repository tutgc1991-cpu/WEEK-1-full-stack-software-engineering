
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import { CommunitiesService } from './communities.service';
import { Community } from './community.type';
import { CreateCommunityDto } from './create-community.dto';

@Controller('communities')
export class CommunitiesController {

  constructor(
    private readonly communitiesService: CommunitiesService,
  ) {}

  // GET /api/communities
  // GET /api/communities?search=technology
  @Get()
  findAll(
    @Query('search') search?: string,
  ): Community[] {

    return this.communitiesService.findAll(search);
  }

  // GET /api/communities/:id
  @Get(':id')
  findOne(
    @Param('id') id: string,
  ): Community {

    return this.communitiesService.findOne(id);
  }

  // POST /api/communities
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @Body() createCommunityDto: CreateCommunityDto,
  ): Community {

    return this.communitiesService.create(
      createCommunityDto,
    );
  }
}
