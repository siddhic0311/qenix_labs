import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from './task.schema';
import { CreateTaskDto, UpdateTaskDto } from './task.dto';

@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  async create(dto: CreateTaskDto, userId: string) {
    const task = new this.taskModel({ ...dto, user: userId });
    return task.save();
  }

  async findAll(userId: string, query: any) {
    const filter: any = { user: userId };
    if (query.status) filter.status = query.status;
    if (query.priority) filter.priority = query.priority;
    const sortField = query.sortBy || 'createdAt';
    const sortOrder = query.order === 'asc' ? 1 : -1;
    return this.taskModel.find(filter).sort({ [sortField]: sortOrder }).exec();
  }

  async findOne(id: string, userId: string) {
    const task = await this.taskModel.findById(id);
    if (!task) throw new NotFoundException('Task not found');
    if (task.user.toString() !== userId) throw new ForbiddenException();
    return task;
  }

  async update(id: string, dto: UpdateTaskDto, userId: string) {
    const task = await this.taskModel.findById(id);
    if (!task) throw new NotFoundException('Task not found');
    if (task.user.toString() !== userId) throw new ForbiddenException();
    Object.assign(task, dto);
    return task.save();
  }

  async remove(id: string, userId: string) {
    const task = await this.taskModel.findById(id);
    if (!task) throw new NotFoundException('Task not found');
    if (task.user.toString() !== userId) throw new ForbiddenException();
    await this.taskModel.deleteOne({ _id: id });
    return { message: 'Task deleted successfully' };
  }
}
