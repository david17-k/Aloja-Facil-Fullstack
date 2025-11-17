import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface ImageUploadResponse {
  url: string;
  filename: string;
  size: number;
  message?: string;
}

export interface ImageInfo {
  id?: string;
  url: string;
  alt?: string;
  title?: string;
  size?: number;
  uploadedAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  private baseUrl = 'api/images'; 
  private assetsBasePath = 'assets/images';

  constructor(private http: HttpClient) {}

  /**
   * Obtener URL completa de una imagen en assets
   */
  getAssetImage(path: string): string {
    return `/${this.assetsBasePath}/${path}`;
  }

  /**
   * Obtener imagen de perfil por defecto
   */
  getDefaultProfileImage(): string {
    return this.getAssetImage('users/default-profile.png');
  }

  /**
   * Obtener placeholder para imágenes
   */
  getPlaceholderImage(): string {
    return this.getAssetImage('placeholders/image-not-found.jpg');
  }

  /**
   * Obtener logo de la aplicación
   */
  getLogo(theme: 'light' | 'dark' = 'light'): string {
    return this.getAssetImage(`logos/logo-${theme}.png`);
  }

  /**
   * Subir imagen al servidor
   */
  uploadImage(file: File, folder: string = 'general'): Observable<ImageUploadResponse> {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('folder', folder);

    return this.http.post<ImageUploadResponse>(`${this.baseUrl}/upload`, formData)
      .pipe(
        catchError(error => {
          console.error('Error uploading image:', error);
          throw error;
        })
      );
  }

  /**
   * Subir múltiples imágenes
   */
  uploadMultipleImages(files: File[], folder: string = 'general'): Observable<ImageUploadResponse[]> {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('images', file);
    });
    formData.append('folder', folder);

    return this.http.post<ImageUploadResponse[]>(`${this.baseUrl}/upload-multiple`, formData);
  }

  /**
   * Eliminar imagen del servidor
   */
  deleteImage(filename: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${filename}`);
  }

  /**
   * Obtener todas las imágenes del usuario
   */
  getUserImages(userId: string): Observable<ImageInfo[]> {
    return this.http.get<ImageInfo[]>(`${this.baseUrl}/user/${userId}`);
  }

  /**
   * Validar tipo de archivo
   */
  isValidImageType(file: File): boolean {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    return allowedTypes.includes(file.type);
  }

  /**
   * Validar tamaño de archivo (max 5MB por defecto)
   */
  isValidImageSize(file: File, maxSizeMB: number = 5): boolean {
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    return file.size <= maxSizeBytes;
  }

  /**
   * Validar imagen antes de subir
   */
  validateImage(file: File): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!this.isValidImageType(file)) {
      errors.push('Tipo de archivo no permitido. Use JPEG, PNG, GIF o WebP.');
    }

    if (!this.isValidImageSize(file)) {
      errors.push(`El archivo es muy grande. Máximo 5MB permitido.`);
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Convertir File a Base64 (para previsualización)
   */
  fileToBase64(file: File): Observable<string> {
    return new Observable(observer => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        observer.next(reader.result as string);
        observer.complete();
      };
      reader.onerror = error => observer.error(error);
    });
  }

  /**
   * Optimizar imagen antes de subir (compresión básica)
   */
  compressImage(file: File, maxWidth: number = 1200, quality: number = 0.8): Observable<File> {
    return new Observable(observer => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        // Calcular nuevas dimensiones manteniendo aspect ratio
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        // Dibujar imagen redimensionada
        ctx?.drawImage(img, 0, 0, width, height);

        // Convertir a Blob y luego a File
        canvas.toBlob(
          blob => {
            if (blob) {
              const compressedFile = new File([blob], file.name, {
                type: 'image/jpeg',
                lastModified: Date.now()
              });
              observer.next(compressedFile);
              observer.complete();
            } else {
              observer.error(new Error('Error al comprimir imagen'));
            }
          },
          'image/jpeg',
          quality
        );
      };

      img.onerror = () => observer.error(new Error('Error al cargar imagen'));
      img.src = URL.createObjectURL(file);
    });
  }

  /**
   * Generar thumbnail de una imagen
   */
  createThumbnail(file: File, size: number = 150): Observable<string> {
    return new Observable(observer => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        // Calcular dimensiones para thumbnail cuadrado
        const minSize = Math.min(img.width, img.height);
        const sx = (img.width - minSize) / 2;
        const sy = (img.height - minSize) / 2;

        canvas.width = size;
        canvas.height = size;

        ctx?.drawImage(img, sx, sy, minSize, minSize, 0, 0, size, size);

        const thumbnailUrl = canvas.toDataURL('image/jpeg');
        observer.next(thumbnailUrl);
        observer.complete();
      };

      img.onerror = () => observer.error(new Error('Error al crear thumbnail'));
      img.src = URL.createObjectURL(file);
    });
  }
}
