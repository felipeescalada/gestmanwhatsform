import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WebhookController } from './webhook.controller';
import { WhatsformSubmission } from './whatsform-submission.entity';
import { WebhookApiKeyGuard } from './webhook-api-key.guard';

@Module({
  imports: [TypeOrmModule.forFeature([WhatsformSubmission])],
  controllers: [WebhookController],
  providers: [WebhookApiKeyGuard],
})
export class WebhookModule {}
