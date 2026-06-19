import { Controller, Get } from "@nestjs/common";


@Controller()
export class AppController {


  @Get("health")
  getServerHealth() {
    return "Server is running";
  }
}
