import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateRiderCoordinatesDto {
  @IsNumber()
  @IsNotEmpty()
  long: number;

  @IsNumber()
  @IsNotEmpty()
  lat: number;

  @IsString()
  @IsNotEmpty()
  rider: string;
}
