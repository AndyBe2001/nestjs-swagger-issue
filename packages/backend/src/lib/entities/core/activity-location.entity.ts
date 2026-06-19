import { ApiProperty } from "@nestjs/swagger";
import { IsUUID } from "class-validator";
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

class LocationPosition {
  @ApiProperty({ description: "Position Type", default: "Point" })
  type = "Point";

  @ApiProperty({
    description: "Position Coordinates (lat, lng)",
    example: [0, 0],
  })
  coordinates: [number, number];
}

@Entity({ schema: DatabaseSchema.Core })
export class ActivityLocation {
  @IsUUID()
  @PrimaryGeneratedColumn("uuid")
  @ApiProperty({ description: "Activity Location ID", format: "uuid" })
  id: string;

  @OneToOne(() => Activity, activity => activity.location)
  @JoinColumn()
  @ApiProperty({ description: "Location Owner" })
  activity: Activity;

  @Column({ type: "geometry" })
  @ApiProperty({
    description: "Activity Location Position (Coordinates: [lat,lng])",
    type: LocationPosition,
  })
  position: LocationPosition;

  @UpdateDateColumn()
  @ApiProperty({ description: "Activity Location Updated At" })
  updatedAt: Date;
}
