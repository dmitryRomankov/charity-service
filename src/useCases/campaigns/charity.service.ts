import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CampaignData } from 'src/types';

@Injectable()
export class CharityService {
  constructor(private readonly databaseService: DatabaseService) {}

  async getCharityCampaigns(): Promise<any[]> {
    try {
      return this.databaseService.query('SELECT * FROM Campaigns');
    } catch (error) {
      console.error('Error getting charity campaigns:', error.message);
      throw error;
    }
  }

  async createCharityCampaign(campaignData: CampaignData): Promise<void> {
    try {
      const query = `
        INSERT INTO Campaigns (Title, Description, GoalAmount, StartDate, EndDate)
        VALUES ('${campaignData.title}', '${campaignData.description}', ${campaignData.goalAmount}, '${campaignData.startDate}', '${campaignData.endDate}')
      `;
      await this.databaseService.query(query);
    } catch (error) {
      console.error('Error creating charity campaign:', error.message);
      throw error;
    }
  }

  async editCharityCampaign(
    id: number,
    campaignData: CampaignData
  ): Promise<void> {
    try {
      const query = `
        UPDATE Campaigns
        SET Title = '${campaignData.title}', Description = '${campaignData.description}', GoalAmount = ${campaignData.goalAmount}, StartDate = '${campaignData.startDate}', EndDate = '${campaignData.endDate}'
        WHERE Id = ${id}
      `;
      await this.databaseService.query(query);
    } catch (error) {
      console.error('Error editing charity campaign:', error.message);
      throw error;
    }
  }

  async deleteCharityCampaign(id: number): Promise<void> {
    try {
      const query = `
        DELETE FROM Campaigns
        WHERE Id = ${id}
      `;
      await this.databaseService.query(query);
    } catch (error) {
      console.error('Error deleting charity campaign:', error.message);
      throw error;
    }
  }
}
