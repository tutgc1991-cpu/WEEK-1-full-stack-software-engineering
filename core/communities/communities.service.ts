
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { randomUUID } from 'crypto';

import { Community } from './community.type';
import { CreateCommunityDto } from './create-community.dto';

@Injectable()
export class CommunitiesService {

  // Store communities temporarily in an array.
  private communities: Community[] = [];

  // Get all communities or search by name.
  findAll(search?: string): Community[] {

    if (!search || search.trim() === '') {
      return this.communities;
    }

    return this.communities.filter((community) =>
      community.name
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
    );
  }

  // Find a community using its ID.
  findOne(id: string): Community {

    const community = this.communities.find(
      (item) => item.id === id,
    );

    if (!community) {
      throw new NotFoundException(
        `Community with ID ${id} not found`,
      );
    }

    return community;
  }

  // Create a new community.
  create(dto: CreateCommunityDto): Community {

    const newCommunity: Community = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      type: dto.type,
      createdAt: new Date(),
    };

    // Save the new community in the array.
    this.communities.push(newCommunity);

    // Return the newly created community.
    return newCommunity;
  }
}
