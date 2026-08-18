import {
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/common/services/prisma.service';

import { OAuth2Client } from 'google-auth-library';
import jwt from 'jsonwebtoken';
import { editUserDto } from './dto/edit-user.dto';

@Injectable()
export class UserService {
  private googleClient: OAuth2Client;
  constructor(private prisma: PrismaService) {
    this.googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
  }

  async googleAuth(googleToken: string) {
    const ticket = await this.googleClient.verifyIdToken({
      idToken: googleToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload || !payload.sub || !payload.email) {
      throw new UnauthorizedException('Invalid Google token');
    }

    const googleId = payload.sub;

    let user = await this.prisma.user.findUnique({
      where: { googleId },
    });

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          googleId,
          email: payload.email,
          fullName: payload.name ?? ' ',
          profileImg: payload.picture,
        },
      });

      if (!process.env.JWT_SECRET) {
        throw new Error('No jwt secret found');
      }
      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
      );

      return {
        message: 'User successfully signed up',
        token,
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          profileImg: user.profileImg,
          fullName: user.fullName,
          title: user.title,
          role: user.role,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
      };
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('No jwt secret found');
    }
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
    );
    return {
      message: 'User successfully logged in',
      token,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        profileImg: user.profileImg,
        fullName: user.fullName,
        title: user.title,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };
  }

  async editUser(userId: string, userDetails: editUserDto) {
    try {
      const editUser = await this.prisma.user.update({
        where: { id: userId },
        data: {
          username: userDetails.username,
          title: userDetails.title,
          fullName: userDetails.fullName,
        },
      });
      return { message: 'User successfully edited', editUser };
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        'Something went wrong while editing the user',
      );
    }
  }

  async getMe(userId: string) {
    const findUser = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!findUser) {
      throw new UnauthorizedException('You are not authorized');
    }

    return {
      user: {
        id: findUser.id,
        email: findUser.email,
        username: findUser.username,
        profileImg: findUser.profileImg,
        fullName: findUser.fullName,
        title: findUser.title,
        role: findUser.role,
        createdAt: findUser.createdAt,
        updatedAt: findUser.updatedAt,
      },
    };
  }
}
