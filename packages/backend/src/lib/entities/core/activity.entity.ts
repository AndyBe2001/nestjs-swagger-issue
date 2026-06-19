import { ApiProperty } from "@nestjs/swagger";
import { IsUUID } from "class-validator";
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

import { ActivityStatus } from "@org/common/enums";

import { DatabaseSchema } from "../../enums";
import { User } from "../auth/user.entity";
import { ActivityContent } from "./activity-content.entity";
import { ActivityLocation } from "./activity-location.entity";
import { ActivityParticipant } from "./activity-participant.entity";
import { ActivitySchedule } from "./activity-schedule.entity";

@Entity({ schema: DatabaseSchema.Core })
export class Activity {
  @IsUUID()
  @PrimaryGeneratedColumn("uuid")
  @ApiProperty({ description: "Activity ID", format: "uuid" })
  id: string;

  @OneToOne(() => ActivityContent, content => content.activity, {
    cascade: true,
  })
  @ApiProperty({ description: "Activity Content" })
  content: ActivityContent;

  @OneToOne(() => ActivitySchedule, schedule => schedule.activity, {
    cascade: true,
  })
  @ApiProperty({ description: "Activity Schedule" })
  schedule: ActivitySchedule;

  @OneToOne(() => ActivityLocation, location => location.activity, {
    cascade: true,
  })
  @ApiProperty({ description: "Activity Location" })
  location: ActivityLocation;

  @ManyToOne(() => User)
  @ApiProperty({ description: "Activity Organizer" })
  organizer: User;

  @OneToMany(() => ActivityParticipant, participant => participant.activity)
  @ApiProperty({ description: "Activity Participants" })
  participants: ActivityParticipant[];

  @Column({
    enum: ActivityStatus,
    type: "simple-enum",
    default: ActivityStatus.Confirmed,
  })
  @ApiProperty({ description: "Activity Status", enum: ActivityStatus })
  status: EnumValue<typeof ActivityStatus>;

  @Column({ unsigned: true })
  @ApiProperty({ description: "Activity Available Spots" })
  spots: number;

  @CreateDateColumn()
  @ApiProperty({ description: "Activity Created At" })
  createdAt: Date;

  @UpdateDateColumn()
  @ApiProperty({ description: "Activity Updated At" })
  updatedAt: Date;
}
