import crypto from 'crypto';
import { config } from '../config/index.js';

// Derive 32-byte key using Scrypt from JWT secret or custom key
const SALT = 'socialflow_token_vault_salt_2025';
const ALGORITHM = 'aes-256-gcm';

function getEncryptionKey(): Buffer {
  const secret = config.jwtSecret || 'socialflow-ai-production-super-secret-key-2025';
  return crypto.scryptSync(secret, SALT, 32);
}

/**
 * Encrypts sensitive OAuth tokens using AES-256-GCM
 * Output format: enc:<iv-hex>:<authTag-hex>:<ciphertext-hex>
 */
export function encryptToken(plainText: string): string {
  if (!plainText) return '';
  if (plainText.startsWith('enc:')) {
    return plainText; // already encrypted
  }

  try {
    const key = getEncryptionKey();
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(ALGORITHM, key, iv);

    let encrypted = cipher.update(plainText, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const authTag = cipher.getAuthTag().toString('hex');

    return `enc:${iv.toString('hex')}:${authTag}:${encrypted}`;
  } catch (err: any) {
    console.error('Failed to encrypt token:', err.message);
    throw new Error('Encryption failed');
  }
}

/**
 * Decrypts AES-256-GCM encrypted tokens for backend use
 */
export function decryptToken(cipherText: string): string {
  if (!cipherText) return '';
  if (!cipherText.startsWith('enc:')) {
    return cipherText; // legacy plain token fallback
  }

  try {
    const parts = cipherText.split(':');
    if (parts.length !== 4) {
      throw new Error('Invalid encrypted token format');
    }

    const iv = Buffer.from(parts[1], 'hex');
    const authTag = Buffer.from(parts[2], 'hex');
    const encryptedText = parts[3];

    const key = getEncryptionKey();
    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
    decipher.setAuthTag(authTag);

    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
    decrypted += decipher.final('utf8');

    return decrypted;
  } catch (err: any) {
    console.error('Failed to decrypt token:', err.message);
    return '';
  }
}

/**
 * Sanitizes a SocialAccount object before sending to frontend.
 * Strictly strips raw access and refresh tokens!
 */
export function sanitizeSocialAccount(account: any): any {
  if (!account) return account;
  const { accessToken, refreshToken, ...safe } = account;
  return {
    ...safe,
    hasAccessToken: Boolean(accessToken && accessToken.length > 5),
    hasRefreshToken: Boolean(refreshToken && refreshToken.length > 5)
  };
}

