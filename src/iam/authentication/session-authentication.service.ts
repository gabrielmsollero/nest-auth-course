import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { HashingService } from '../hashing/hashing.service';
import { SignInDto } from './dto/sign-in.dto';

@Injectable()
export class SessionAuthenticationService {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    private readonly hashingServie: HashingService,
  ) {}

  async signIn(signInDto: SignInDto) {
    const user = await this.userRepo.findOneBy({ email: signInDto.email });
    if (!user) {
      throw new UnauthorizedException('User does not exist');
    }

    const isEqual = this.hashingServie.compare(
      signInDto.password,
      user.password,
    );
    if (!isEqual) {
      throw new UnauthorizedException('Password does not match');
    }

    return user;
  }
}
