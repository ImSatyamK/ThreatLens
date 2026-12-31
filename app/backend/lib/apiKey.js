import crypto from 'crypto';

export function hashApiKey (rawKey) {
    return crypto.createHash('sha256').update(rawKey).digest('hex');
}

export function genApiKey () {
    const rawKey = `tl_live_${crypto.randomBytes(24).toString('hex')}`;
    const apiKeyHash = hashApiKey(rawKey);
    const apiKeyPrefix = rawKey.slice(0, 14);

    return { rawKey, apiKeyHash, apiKeyPrefix };
}