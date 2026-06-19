import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsDateString, IsUUID } from "class-validator";
import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

import { DatabaseSchema } from "../../enums";
import { Activity } from "./activity.entity";

@Entity({ schema: DatabaseSchema.Core })
export class ActivitySchedule {
  @IsUUID()
  @PrimaryGeneratedColumn("uuid")
  @ApiProperty({ description: "Activity Schedule ID", format: "uuid" })
  id: string;

  @OneToOne(() => Activity, activity => activity.schedule)
  @JoinColumn()
  @ApiProperty({ description: "Schedule Owner" })
  activity: Activity;

  @IsDateString()
  @Type(() => Date)
  @Column()
  @ApiProperty({ description: "Activity Starts At" })
  startsAt: Date;

  @IsDateString()
  @Type(() => Date)
  @Column()
  @ApiProperty({ description: "Activity Ends At" })
  endsAt: Date;

  @UpdateDateColumn()
  @ApiProperty({ description: "Activity Updated At" })
  updatedAt: Date;
}
