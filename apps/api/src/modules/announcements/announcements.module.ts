import { Module } from "@nestjs/common";
import { AdminAuthGuard } from "../admin/admin-auth.guard.js";
import { AdminAnnouncementsController } from "./admin-announcements.controller.js";
import { AnnouncementsController } from "./announcements.controller.js";

@Module({
  controllers: [AnnouncementsController, AdminAnnouncementsController],
  providers: [AdminAuthGuard],
})
export class AnnouncementsModule {}
