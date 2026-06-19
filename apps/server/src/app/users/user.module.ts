import { Module } from "@nestjs/common";

import { UserActivityModule } from "./activities/user-activity.module";

@Module({
  imports: [UserActivityModule],
  controllers: [],
  providers: [],
})
export class UserModule {}
