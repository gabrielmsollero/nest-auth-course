import { Injectable } from '@nestjs/common';
import { ActiveUserData } from 'src/iam/interfaces/active-user-data.interface';
import { PolicyHandler } from './interfaces/policy-handler.interface';
import { PolicyHandlerStorage } from './interfaces/policy-handlers.storage';
import { Policy } from './interfaces/policy.interface';

export class EmailSuffixPolicy implements Policy {
  name = 'EmailSuffix';

  constructor(readonly suffix: string) {}
}

@Injectable()
export class EmailSuffixPolicyHandler
  implements PolicyHandler<EmailSuffixPolicy>
{
  constructor(private readonly policyHandlerStorage: PolicyHandlerStorage) {
    this.policyHandlerStorage.add(EmailSuffixPolicy, this);
  }

  async handle(policy: EmailSuffixPolicy, user: ActiveUserData): Promise<void> {
    const isValid = user.email.endsWith(policy.suffix);
    if (!isValid) {
      throw new Error(`User email does not end with '${policy.suffix}'`);
    }
  }
}
