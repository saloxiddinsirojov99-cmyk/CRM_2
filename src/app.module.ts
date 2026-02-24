import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';;
import { UsersModule } from './modules/users/users.module';
import { TeachersModule } from './modules/teachers/teachers.module';
import { StudentsModule } from './modules/students/students.module';
import { CoursesModule } from './modules/courses/courses.module';
import { PrismaService } from './core/database/prisma.service';
import { RoomsModule } from './modules/rooms/rooms.module';
import { GroupsService } from './modules/groups/groups.service';
import { GroupsModule } from './modules/groups/groups.module';
import { SearchModule } from './modules/search/search.module';
import { StudentGroupService } from './modules/students-groups/students-groups.service';
import { StudentGroupModule } from './modules/students-groups/students-groups.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
      envFilePath: '.env',
    }),
    AuthModule,
    UsersModule,
    TeachersModule,
    StudentsModule,
    CoursesModule,
    RoomsModule,
    GroupsModule,
    SearchModule,
    StudentGroupModule,
  ],
  providers: [PrismaService, GroupsService, StudentGroupService],
  exports: [PrismaService],
})
export class AppModule {}