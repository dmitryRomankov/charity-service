import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { DonationData } from 'src/types';

@Injectable()
export class DonationService {
  constructor(private readonly databaseService: DatabaseService) {}

  async getDonations(): Promise<any[]> {
    try {
      return this.databaseService.query('SELECT * FROM Donations');
    } catch (error) {
      console.error('Error getting donations:', error.message);
      throw error;
    }
  }

  async createDonation(donationData: DonationData): Promise<void> {
    try {
      const query = `
        INSERT INTO Donations (Amount, Message, Date, UserId, CampaignId)
        VALUES (${donationData.amount}, '${donationData.message}', '${donationData.date}', ${donationData.userId}, ${donationData.campaignId})
      `;
      await this.databaseService.query(query);
    } catch (error) {
      console.error('Error creating donation:', error.message);
      throw error;
    }
  }

  async editDonation(id: number, donationData: DonationData): Promise<void> {
    try {
      const query = `
        UPDATE Donations
        SET Amount = ${donationData.amount}, Message = '${donationData.message}', Date = '${donationData.date}', UserId = ${donationData.userId}, CampaignId = ${donationData.campaignId}
        WHERE Id = ${id}
      `;
      await this.databaseService.query(query);
    } catch (error) {
      console.error('Error editing donation:', error.message);
      throw error;
    }
  }

  async updateCharityRating(
    campaignId: number,
    newRating: number
  ): Promise<void> {
    try {
      const query = `
        UPDATE Campaigns
        SET Rating = ${newRating}
        WHERE CampaignId = ${campaignId}
      `;
      await this.databaseService.query(query);
    } catch (error) {
      console.error('Error updating charity rating:', error.message);
      throw error;
    }
  }
}
