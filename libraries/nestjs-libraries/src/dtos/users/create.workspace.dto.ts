import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateWorkspaceDto {
  // The client's name, shown in the workspace switcher
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;
}
