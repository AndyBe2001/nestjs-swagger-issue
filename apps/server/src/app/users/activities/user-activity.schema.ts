import { ApiProperty, PickType } from "@nestjs/swagger";

import { Activity, ActivityContent, User } from "@org/backend/entities";

export class GetUsersActivitiesCurrentOkResponse extends PickType(Activity, [
  "id",
  "status",
]) {
  @ApiProperty({
    description: "Activity Content",
    type: PickType(ActivityContent, [
      "title",
      "description",
      "icon",
      "categories",
    ]),
  })
  content: Pick<
    ActivityContent,
    "title" | "description" | "icon" | "categories"
  >;

  @ApiProperty({
    description: "Activity Organizer",
    type: PickType(User, ["id", "name", "image"]),
  })
  organizer: Pick<User, "id" | "name" | "image">;
}
