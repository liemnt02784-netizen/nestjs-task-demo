import { Field, Int, ObjectType } from '@nestjs/graphql';

// Mô tả một công việc cho GraphQL (tách riêng, không sửa Entity của TypeORM)
@ObjectType('Task')
export class TaskModel {
  @Field(() => Int)
  id: number;

  @Field()
  title: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field()
  done: boolean;

  @Field()
  status: string;

  @Field()
  priority: string;

  @Field(() => String, { nullable: true })
  dueDate?: string;

  @Field()
  createdAt: Date;

  @Field(() => String, { nullable: true })
  createdBy?: string;
}