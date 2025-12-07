import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { UserData } from '../../types';

@Injectable()
export class UserService {
  constructor(private readonly databaseService: DatabaseService) {}

  async getUsers(): Promise<any[]> {
    try {
      return this.databaseService.query('SELECT * FROM Users');
    } catch (error) {
      console.error('Error getting users:', error.message);
      throw error;
    }
  }

  async createUser(user: UserData): Promise<void> {
    try {
      const query = `
        INSERT INTO Users (Name, Email)
        VALUES ('${user.firstName} ${user.lastName}', '${user.email}')
      `;
      await this.databaseService.query(query);
    } catch (error) {
      console.error('Error creating user:', error.message);
      throw error;
    }
  }

  async editUser(id: number, user: UserData): Promise<void> {
    try {
      const query = `
        UPDATE Users
        SET Name = '${user.firstName} ${user.lastName}', Email = '${user.email}'
        WHERE Id = ${id}
      `;
      await this.databaseService.query(query);
    } catch (error) {
      console.error('Error editing user:', error.message);
      throw error;
    }
  }

  async deleteUser(id: number): Promise<void> {
    try {
      const query = `
        DELETE FROM Users
        WHERE Id = ${id}
      `;
      await this.databaseService.query(query);
    } catch (error) {
      console.error('Error deleting user:', error.message);
      throw error;
    }
  }
}
