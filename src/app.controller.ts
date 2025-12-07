import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { UserService } from './useCases/users/user.service';
import { CharityService } from './useCases/campaigns/charity.service';
import { CampaignData, DonationData, HistoryRecord, UserData } from './types';
import { DonationService } from './useCases/donations/donation.service';
import { HistoryService } from './useCases/history/history.service';

@Controller()
export class AppController {
  constructor(
    private readonly userService: UserService,
    private readonly charityService: CharityService,
    private readonly donationService: DonationService,
    private readonly historyService: HistoryService
  ) {}

  @Get('users/health')
  async usersHealthCheck() {
    return { status: 'ok', service: 'users' };
  }

  @Get('users')
  async getUsers() {
    return this.userService.getUsers();
  }

  @Post('users/create')
  async createUser(@Body() userData: UserData) {
    return this.userService.createUser(userData);
  }

  @Put('users/edit/:id')
  async editUser(@Param('id') id: number, @Body() userData: UserData) {
    return this.userService.editUser(id, userData);
  }

  @Post('users/delete/:id')
  async deleteUser(@Param('id') id: number) {
    return this.userService.deleteUser(id);
  }

  @Get('campaigns/health')
  async campaignsHealthCheck() {
    return { status: 'ok', service: 'charity campaigns' };
  }

  @Get('campaigns')
  async getCampaigns() {
    return this.charityService.getCharityCampaigns();
  }

  @Post('campaigns/create')
  async createCampaign(@Body() campaignData: CampaignData) {
    return this.charityService.createCharityCampaign(campaignData);
  }

  @Put('campaigns/edit/:id')
  async editCampaign(
    @Param('id') id: number,
    @Body() campaignData: CampaignData
  ) {
    return this.charityService.editCharityCampaign(id, campaignData);
  }

  @Post('campaigns/delete/:id')
  async deleteCampaign(@Param('id') id: number) {
    return this.charityService.deleteCharityCampaign(id);
  }

  @Get('donations/health')
  async donationsHealthCheck() {
    return { status: 'ok', service: 'donations' };
  }

  @Get('donations')
  async getDonations() {
    return this.donationService.getDonations();
  }

  @Post('donations/create')
  async createDonation(@Body() donationData: DonationData) {
    return this.donationService.createDonation(donationData);
  }

  @Put('donations/edit/:id')
  async editDonation(
    @Param('id') id: number,
    @Body() donationData: DonationData
  ) {
    return this.donationService.editDonation(id, donationData);
  }

  @Get('history/health')
  async historyHealthCheck() {
    return { status: 'ok', service: 'history' };
  }

  @Get('history')
  async getHistory() {
    return this.historyService.getHistory();
  }

  @Post('history/create')
  async createHistory(@Body() historyData: HistoryRecord) {
    return this.historyService.createHistory(historyData);
  }

  @Put('history/edit/:id')
  async editHistory(
    @Param('id') id: number,
    @Body() historyData: HistoryRecord
  ) {
    return this.historyService.editHistory(id, historyData);
  }

  @Delete('history/delete/:id')
  async deleteHistory(@Param('id') id: number) {
    return this.historyService.deleteHistory(id);
  }
}
