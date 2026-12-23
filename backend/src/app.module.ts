import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MoviesModule } from './movies/movies.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { GenresModule } from './genres/genres.module';
import { CollectionsModule } from './collections/collections.module';
import { PersonModule } from './person/person.module';
import { TrailersModule } from './trailers/trailers.module';
import { CountriesModule } from './countries/countries.module';
import { TmdbModule } from './tmdb/tmdb.module';
import { ScheduleModule } from '@nestjs/schedule';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({
      isGlobal:true
    }),
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'backend',
    }),
    MoviesModule,
    PrismaModule,
    GenresModule,
    CollectionsModule,
    PersonModule,
    TrailersModule,
    CountriesModule,
    TmdbModule
  ],
  
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
