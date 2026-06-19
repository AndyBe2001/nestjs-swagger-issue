import { ApiProperty } from "@nestjs/swagger";
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsUUID,
} from "class-validator";
import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

import { ActivityCategory } from "@org/common/enums";

import { DatabaseSchema } from "../../enums";
import { Activity } from "./activity.entity";

@Entity({ schema: DatabaseSchema.Core })
export class ActivityContent {
  @IsUUID()
  @PrimaryGeneratedColumn("uuid")
  @ApiProperty({ description: "Activity Content ID", format: "uuid" })
  id: string;

  @OneToOne(() => Activity, activity => activity.content)
  @JoinColumn()
  @ApiProperty({ description: "Content Owner" })
  activity: Activity;

  @IsNotEmpty()
  @Column()
  @ApiProperty({ description: "Activity Title" })
  title: string;

  @IsNotEmpty()
  @IsOptional()
  @Column({ nullable: true })
  @ApiProperty({ description: "Activity Description", required: false })
  description?: string;

  @IsNotEmpty()
  @Column()
  @ApiProperty({ description: "Activity Icon (Lucide Icon / Emoji)" })
  icon: string;

  @IsArray()
  @IsEnum(ActivityCategory, { each: true })
  @Column({
    enum: ActivityCategory,
    type: "simple-enum",
    array: true,
    default: [],
  })
  @ApiProperty({
    description: "Activity Categories",
    enum: ActivityCategory,
    isArray: true,
  })
  categories: EnumValue<typeof ActivityCategory>[];

  @UpdateDateColumn()
  @ApiProperty({ description: "Activity Content Updated At" })
  updatedAt: Date;
}
