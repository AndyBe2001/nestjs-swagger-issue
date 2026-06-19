import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "@thallesp/nestjs-better-auth";

import * as Entities from "@org/backend/entities";
import { auth } from "@org/common/auth"; // Your Better Auth instance

import { AppController } from "./app.controller";
import { UserModule } from "./users/user.module";

@Module({
  imports: [
    AuthModule.forRoot({ auth }),
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: Object.values(Entities),
      synchronize: true,
    }),
    UserModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
