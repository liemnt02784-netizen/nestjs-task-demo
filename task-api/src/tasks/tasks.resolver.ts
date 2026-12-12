import { Args, Int, Query, Resolver } from '@nestjs/graphql';
import { TaskModel } from './task.model.js';
import { TasksService } from './tasks.service.js';

@Resolver(() => TaskModel)
export class TasksResolver {
  constructor(private readonly tasksService: TasksService) {}

  @Query(() => [TaskModel])
  tasks(
    @Args('done', { type: () => Boolean, nullable: true }) done?: boolean,
    @Args('q', { type: () => String, nullable: true }) q?: string,
  ) {
    return this.tasksService.findAll({ done: done ?? undefined, q: q ?? undefined });
  }

  @Query(() => TaskModel)
  task(@Args('id', { type: () => Int }) id: number) {
    return this.tasksService.findOne(id);
  }
}