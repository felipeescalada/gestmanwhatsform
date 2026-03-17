import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WebhookController } from './webhook.controller';
import { WhatsformSubmission } from './whatsform-submission.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WhatsformSubmission])],
  controllers: [WebhookController],
})
export class WebhookModule {}
