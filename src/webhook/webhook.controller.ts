import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApiBody, ApiHeader, ApiOperation, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { WhatsformSubmission } from './whatsform-submission.entity';
import { WebhookApiKeyGuard } from './webhook-api-key.guard';

@ApiTags('webhook')
@Controller('webhook')
export class WebhookController {
  constructor(
    @InjectRepository(WhatsformSubmission)
    private readonly submissionRepo: Repository<WhatsformSubmission>,
  ) {}

  @Post()
  @UseGuards(WebhookApiKeyGuard)
  @ApiOperation({ summary: 'Recibir notificación de Whatsform' })
  @ApiHeader({ name: 'x-api-key', description: 'API key secreta configurada en Whatsform', required: true })
  @ApiBody({
    schema: { type: 'object' },
    description: 'Payload enviado por Whatsform',
  })
  @ApiUnauthorizedResponse({ description: 'API key inválida o ausente' })
  async handleWebhook(@Body() body: any) {
    console.log('Whatsform webhook received:', JSON.stringify(body, null, 2));

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const submission = this.submissionRepo.create({ rawPayload: body });
    await this.submissionRepo.save(submission);

    return { ok: true };
  }
}
