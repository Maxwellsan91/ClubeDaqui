import { Controller, Get, InternalServerErrorException } from "@nestjs/common";
import { SupabaseService } from "../../infrastructure/supabase/supabase.service.js";
import { announcementFields, toAnnouncement } from "./announcement.js";

// The same news for everyone, so it needs no session.
@Controller("announcements")
export class AnnouncementsController {
  constructor(private readonly supabase: SupabaseService) {}

  @Get()
  async list() {
    const { data, error } = await this.supabase
      .createPublicClient()
      .from("announcements")
      .select(announcementFields)
      .eq("is_active", true)
      .order("published_at", { ascending: false })
      .limit(50);
    if (error)
      throw new InternalServerErrorException("Announcements unavailable");
    return { data: data.map(toAnnouncement) };
  }
}
