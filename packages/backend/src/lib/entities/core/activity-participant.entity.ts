import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsUUID } from "class-validator";
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

import { ParticipantStatus } from "@org/common/enums";

import { DatabaseSchema } from "../../enums";
import { User } from "../auth/user.entity";
import { Activity } from "./activity.entity";

@Entity({ schema: DatabaseSchema.Core })
export class ActivityParticipant {
  @IsUUID()
  @PrimaryGeneratedColumn("uuid")
  @ApiProperty({ description: "Participant ID", format: "uuid" })
  id: string;

  @ManyToOne(() => User)
  @ApiProperty({ description: "Participant's User" })
  user: User;

  @ManyToOne(() => Activity, activity => activity.participants)
  @ApiProperty({ description: "Participant's Activity" })
  activity: Activity;

  @IsEnum(ParticipantStatus)
  @Column({
    enum: ParticipantStatus,
    type: "simple-enum",
    default: ParticipantStatus.Joined,
  })
  @ApiProperty({
    description: "Participant Status",
    enum: ParticipantStatus,
    default: ParticipantStatus.Joined,
  })
  status: EnumValue<typeof ParticipantStatus>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
