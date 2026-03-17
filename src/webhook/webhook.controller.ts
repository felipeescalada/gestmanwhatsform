import { Controller, Post, Body } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { WhatsformSubmission } from './whatsform-submission.entity';

@ApiTags('webhook')
@Controller('webhook')
export class WebhookController {
  constructor(
    @InjectRepository(WhatsformSubmission)
    private readonly submissionRepo: Repository<WhatsformSubmission>,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Recibir notificación de Whatsform' })
  @ApiBody({ schema: { type: 'object' }, description: 'Payload enviado por Whatsform' })
  async handleWebhook(@Body() body: any) {
    console.log('Whatsform webhook received:', JSON.stringify(body, null, 2));

    const submission = this.submissionRepo.create({ rawPayload: body });
    await this.submissionRepo.save(submission);

    return { ok: true };
  }
}
