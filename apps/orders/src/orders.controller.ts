import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto';
import { JwtAuthGuard } from '@app/common';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async createOrder(
    @Body() createOrderDto: CreateOrderDto,
    @Req() req: { user: any; cookies: { Authentication: string } },
  ) {
    return await this.ordersService.createOrder(
      createOrderDto,
      req.cookies?.Authentication,
    );
  }

  @Get()
  async getOrders() {
    return await this.ordersService.getOrders();
  }
}
