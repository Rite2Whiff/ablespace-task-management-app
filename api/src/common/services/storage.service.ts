import {
  PutObjectCommand,
  S3Client,
  S3ServiceException,
} from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { readFile } from 'node:fs/promises';

@Injectable()
export class StorageSerivce {
  constructor() {}

  async storeFile(file: { filePath: string; mimetype: string }) {
    const client = new S3Client({
      region: process.env.AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });

    const key = `uploads/${crypto.randomUUID()}.mp4`;

    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: key,
      Body: await readFile(file.filePath),
      ContentType: file.mimetype,
    });

    try {
      const response = await client.send(command);
      console.log(response);
    } catch (caught) {
      if (
        caught instanceof S3ServiceException &&
        caught.name === 'EntityTooLarge'
      ) {
        console.error(
          `Error from S3 while uploading object to ${process.env.AWS_S3_BUCKET_NAME}. \
      The object was too large. To upload objects larger than 5GB, use the S3 console (160GB max) \
      or the multipart upload API (5TB max).`,
        );
      } else if (caught instanceof S3ServiceException) {
        console.error(
          `Error from S3 while uploading object to ${process.env.AWS_S3_BUCKET_NAME}.  ${caught.name}: ${caught.message}`,
        );
      } else {
        throw caught;
      }
    }
  }
}
