import { Injectable } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import { UploadApiErrorResponse, UploadApiResponse } from 'cloudinary';
const toStream = require('buffer-to-stream');

/**
 * Servicio para gestionar la subida de archivos a Cloudinary.
 */
@Injectable()
export class CloudinaryService {
  /**
   * Sube un archivo a Cloudinary.
   * @param file El archivo a subir (Buffer de Multer).
   * @returns Promesa con la respuesta de Cloudinary.
   */
  async uploadFile(
    file: Express.Multer.File,
  ): Promise<UploadApiResponse | UploadApiErrorResponse> {
    return new Promise((resolve, reject) => {
      const upload = cloudinary.uploader.upload_stream((error, result) => {
        if (error) return reject(error);
        if (!result) return reject(new Error('Cloudinary upload failed: No result'));
        resolve(result);
      });

      toStream(file.buffer).pipe(upload);
    });
  }
}
