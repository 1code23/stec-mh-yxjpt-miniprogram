import JSEncrypt from 'jsencrypt'

/**
 * 使用 RSA 公钥加密短文本（如密码）
 */
export function encrypt(publicKey: string, plaintext: string): string {
  if (!publicKey || !plaintext) return plaintext
  const encryptor = new JSEncrypt()
  encryptor.setPublicKey(publicKey)
  return encryptor.encrypt(plaintext) || plaintext
}


