import {
  PutObjectCommand,
  S3Client,
  S3ServiceException,
} from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';

@Injectable()
export class StorageSerivce {
  constructor() {}

  async storeFiles(files: Express.Multer.File[]) {
    const client = new S3Client({
      region: process.env.AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });

    try {
      const storedFiles = await Promise.all(
        files.map(async (file) => {
          const key = `uploads/${crypto.randomUUID()}`;

          const command = new PutObjectCommand({
            Bucket: process.env.AWS_S3_BUCKET_NAME,
            Key: key,
            Body: file.buffer,
            ContentType: file.mimetype,
          });

          await client.send(command);

          return {
            key,
            originalName: file.originalname,
            mimetype: file.mimetype,
            size: file.size,
          };
        }),
      );

      return storedFiles;
    } catch (caught) {
      if (
        caught instanceof S3ServiceException &&
        caught.name === 'EntityTooLarge'
      ) {
        console.error('File is too large');
      } else if (caught instanceof S3ServiceException) {
        console.error(`S3 error: ${caught.name}: ${caught.message}`);
      } else {
        throw caught;
      }
      if (caught instanceof S3ServiceException) {
        console.error(`S3 error: ${caught.name}: ${caught.message}`);
        throw caught;
      }
      throw caught;
    }
  }
}
