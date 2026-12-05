import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';
import { ApiKeyGuard } from '../common/api-key/api-key.guard.js';
import { RolesGuard } from '../common/roles/roles.guard.js';

describe('TasksController', () => {
  let controller: TasksController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [
        // Service giả: test này chỉ kiểm tra controller được tạo ra
        { provide: TasksService, useValue: {} },
      ],
    })
      // Guard thật cần database người dùng nên thay bằng guard giả
      .overrideGuard(ApiKeyGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<TasksController>(TasksController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
