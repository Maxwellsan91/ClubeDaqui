import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
  UsePipes,
} from "@nestjs/common";
import { z } from "zod";
import { ZodValidationPipe } from "../../common/pipes/zod-validation.pipe.js";
import { SupabaseService } from "../../infrastructure/supabase/supabase.service.js";
import { AdminAuthGuard } from "../admin/admin-auth.guard.js";
import { announcementFields, toAnnouncement } from "./announcement.js";

const createSchema = z
  .object({
    title: z.string().trim().min(1).max(80),
    body: z.string().trim().min(1).max(600),
    // Not z.uuid(): the first partners have ids that are not standard UUIDs.
    businessId: z.guid().nullable().optional(),
  })
  .strict();

const updateSchema = createSchema
  .partial()
  .extend({ isActive: z.boolean().optional() })
  .strict();

@Controller("admin/announcements")
@UseGuards(AdminAuthGuard)
export class AdminAnnouncementsController {
  constructor(private readonly supabase: SupabaseService) {}

  private get table() {
    return this.supabase.createAdminClient().from("announcements");
  }

  @Get()
  async list() {
    const { data, error } = await this.table
      .select(announcementFields)
      .order("published_at", { ascending: false })
      .limit(200);
    if (error) throw new BadRequestException(error.message);
    return { data: data.map(toAnnouncement) };
  }

  @Post()
  @UsePipes(new ZodValidationPipe(createSchema))
  async create(@Body() body: z.infer<typeof createSchema>) {
    const { data, error } = await this.table
      .insert({
        title: body.title,
        body: body.body,
        business_id: body.businessId ?? null,
      })
      .select(announcementFields)
      .single();
    if (error) throw new BadRequestException(error.message);
    return { data: toAnnouncement(data) };
  }

  // Keeps the first publication date, so fixing a typo does not notify again.
  @Patch(":id")
  @UsePipes(new ZodValidationPipe(updateSchema))
  async update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() body: z.infer<typeof updateSchema>,
  ) {
    const { data, error } = await this.table
      .update({
        title: body.title,
        body: body.body,
        business_id: body.businessId,
        is_active: body.isActive,
      })
      .eq("id", id)
      .select(announcementFields)
      .single();
    if (error) throw new BadRequestException(error.message);
    return { data: toAnnouncement(data) };
  }
}
