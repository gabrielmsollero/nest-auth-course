import { Injectable, Type } from '@nestjs/common';
import { PolicyHandler } from './policy-handler.interface';
import { Policy } from './policy.interface';

@Injectable()
export class PolicyHandlerStorage {
  /**
   * using Type<> since keys = classes, not instances - more customization in a per-handler basis
   * e.g. we can have a MinAgePolicy but set different ages in different scenarios through constructor params
   */
  private readonly collection = new Map<Type<Policy>, PolicyHandler<any>>();

  add<T extends Policy>(policyCls: Type<T>, handler: PolicyHandler<T>) {
    this.collection.set(policyCls, handler);
  }

  get<T extends Policy>(policyCls: Type<T>): PolicyHandler<T> {
    const handler = this.collection.get(policyCls);
    if (!handler) {
      throw new Error(
        `"${policyCls.name}" does not have the associated handler.`,
      );
    }
    return handler;
  }
}
