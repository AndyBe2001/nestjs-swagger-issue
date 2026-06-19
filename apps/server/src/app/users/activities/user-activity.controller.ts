import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiParam, ApiTags } from "@nestjs/swagger";

import { GetUsersActivitiesCurrentOkResponse } from "./user-activity.schema";
import { ActivityCategory, ActivityStatus } from "@org/common/enums";

@ApiTags("Users Activities")
@ApiParam({ description: "User ID", name: "id" })
@Controller("users/:id/activities")
export class UserActivityController {
  @ApiOkResponse({
    type: GetUsersActivitiesCurrentOkResponse,
  })
  @Get("current")
  async getUsersActivitiesActive(): Promise<GetUsersActivitiesCurrentOkResponse> {
    return {
      id: "",
      status: ActivityStatus.Confirmed,
      content: {
        title: "",
        description: "",
        icon: "",
        categories: [ActivityCategory.Indoor],
      },
      organizer: { id: "", name: "", image: "" },
    };
  }
}
