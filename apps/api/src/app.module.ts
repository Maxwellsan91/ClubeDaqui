import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import { validateEnvironment } from "./config/environment.js";
import { HealthModule } from "./modules/health/health.module.js";
import { SupabaseModule } from "./infrastructure/supabase/supabase.module.js";
import { BusinessesModule } from "./modules/businesses/businesses.module.js";
import { PartnerInquiriesModule } from "./modules/partners/partner-inquiries.module.js";
import { BenefitsModule } from "./modules/benefits/benefits.module.js";
import { MembersModule } from "./modules/members/members.module.js";
import { PartnerRedemptionsModule } from "./modules/partners/partner-redemptions.module.js";
import { AdminModule } from "./modules/admin/admin.module.js";
import { PaymentsModule } from "./modules/payments/payments.module.js";
import { InvoicingModule } from "./modules/invoicing/invoicing.module.js";
import { AnnouncementsModule } from "./modules/announcements/announcements.module.js";
import { LoyaltyModule } from "./modules/loyalty/loyalty.module.js";

@Module({
  imports: [
    ConfigModule.forRoot({
      cache: true,
      isGlobal: true,
      validate: validateEnvironment,
    }),
    HealthModule,
    SupabaseModule,
    BusinessesModule,
    PartnerInquiriesModule,
    BenefitsModule,
    MembersModule,
    PartnerRedemptionsModule,
    AdminModule,
    InvoicingModule,
    PaymentsModule,
    LoyaltyModule,
    AnnouncementsModule,
  ],
})
export class AppModule {}
