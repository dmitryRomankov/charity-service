import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseService } from './useCases/database/database.service';
import { UserService } from './useCases/users/user.service';
import { DonationService } from './useCases/donations/donation.service';
import { CharityService } from './useCases/campaigns/charity.service';
import { HistoryService } from './useCases/history/history.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    DatabaseService,
    UserService,
    DonationService,
    CharityService,
    HistoryService,
  ],
})
export class AppModule {}
