import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { HistoryRecord } from 'src/types';

@Injectable()
export class HistoryService {
  constructor(private readonly databaseService: DatabaseService) {}

  async getHistory(): Promise<HistoryRecord[]> {
    try {
      return this.databaseService.query('SELECT * FROM History');
    } catch (error) {
      console.error('Error getting history:', error.message);
      throw error;
    }
  }

  async createHistory(historyData: HistoryRecord): Promise<void> {
    try {
      const query = `
        INSERT INTO History (userId, campaignId, donationId)
        VALUES (${historyData.userId}, '${historyData.campaignId}', '${historyData.donationId}')
        `;
      await this.databaseService.query(query);
    } catch (error) {
      console.error('Error creating history:', error.message);
      throw error;
    }
  }

  async editHistory(id: number, historyData: HistoryRecord): Promise<void> {
    try {
      const query = `
        UPDATE History
        SET campaignId = '${historyData.campaignId}', donationId = '${historyData.donationId}', userId = ${historyData.userId}
        WHERE Id = ${id}
      `;
      await this.databaseService.query(query);
    } catch (error) {
      console.error('Error editing history:', error.message);
      throw error;
    }
  }

  async deleteHistory(id: number): Promise<void> {
    try {
      const query = `
        DELETE FROM History
        WHERE Id = ${id}
      `;
      await this.databaseService.query(query);
    } catch (error) {
      console.error('Error deleting history:', error.message);
      throw error;
    }
  }
}
