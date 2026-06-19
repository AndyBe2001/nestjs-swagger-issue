import { ApiProperty } from "@nestjs/swagger";
import {
  IsBoolean,
  IsDate,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsUrl,
} from "class-validator";
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
  UpdateDateColumn,
} from "typeorm";

import { DatabaseSchema } from "../../enums";

// Managed by better-auth
@Entity({ synchronize: false, schema: DatabaseSchema.Auth })
export class User {
  @PrimaryColumn()
  @ApiProperty({ description: "User ID" })
  id: string;

  @IsNotEmpty()
  @Column()
  @ApiProperty({ description: "User Name" })
  name: string;

  @IsEmail()
  @Column({ unique: true })
  @ApiProperty({ description: "User Email" })
  email: string;

  @IsBoolean()
  @Column({ type: "boolean", default: false })
  @ApiProperty({ description: "User Email Verified" })
  emailVerified: boolean;

  @IsUrl()
  @IsOptional()
  @Column({ nullable: true })
  @ApiProperty({ description: "User Avatar URL", required: false })
  image?: string;

  @IsNotEmpty()
  @IsOptional()
  @Column({ nullable: true })
  @ApiProperty({ description: "User Role" })
  role?: string;

  @IsBoolean()
  @IsOptional()
  @Column({ type: "boolean", nullable: true })
  @ApiProperty({ description: "User Is Banned", required: false })
  banned?: boolean;

  @IsNotEmpty()
  @IsOptional()
  @Column({ nullable: true })
  @ApiProperty({ description: "User Ban Reason", required: false })
  banReason?: string;

  @IsDate()
  @IsOptional()
  @Column({ type: "timestamp", nullable: true })
  @ApiProperty({ description: "User Ban Expiration Date", required: false })
  banExpires?: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
