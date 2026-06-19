import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Activity } from "@org/backend/entities";

import { UserActivityController } from "./user-activity.controller";

@Module({
  imports: [TypeOrmModule.forFeature([Activity])],
  controllers: [UserActivityController],
})
export class UserActivityModule {}
