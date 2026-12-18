const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SUPABASE_STORAGE_BUCKET } = require('../config/env');

let supabase = null;

function getClient() {
  if (supabase) return supabase;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return null;

  try {
    const { createClient } = require('@supabase/supabase-js');
    supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false },
    });
    return supabase;
  } catch (err) {
    console.error('[supabaseStorage] Failed to create Supabase client:', err.message);
    return null;
  }
}

/**
 * Upload a file buffer to Supabase Storage.
 * @param {Buffer} buffer        - File content
 * @param {string} filename      - Final filename in the bucket (e.g. "hero/hero-1234.jpg")
 * @param {string} mimeType      - MIME type (e.g. "image/jpeg")
 * @param {string} bucket        - Storage bucket name (defaults to env var or "shop-media")
 * @returns {{ url: string, path: string }} - Public URL and storage path
 */
async function uploadToStorage(buffer, filename, mimeType, bucket) {
  const client = getClient();
  const bucketName = bucket || SUPABASE_STORAGE_BUCKET;

  if (!client) {
    throw new Error('Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your .env file.');
  }

  const { data, error } = await client.storage
    .from(bucketName)
    .upload(filename, buffer, {
      contentType: mimeType,
      upsert: true,
    });

  if (error) {
    throw new Error(`Supabase Storage upload failed: ${error.message}`);
  }

  const { data: urlData } = client.storage.from(bucketName).getPublicUrl(data.path);

  return {
    url: urlData.publicUrl,
    path: data.path,
    bucket: bucketName,
  };
}

/**
 * Delete a file from Supabase Storage.
 * @param {string} path   - Storage path (e.g. "hero/hero-1234.jpg")
 * @param {string} bucket - Storage bucket name
 */
async function deleteFromStorage(path, bucket) {
  const client = getClient();
  const bucketName = bucket || SUPABASE_STORAGE_BUCKET;

  if (!client) {
    throw new Error('Supabase is not configured.');
  }

  const { error } = await client.storage.from(bucketName).remove([path]);
  if (error) {
    throw new Error(`Supabase Storage delete failed: ${error.message}`);
  }
  return true;
}

/**
 * List all files in a storage folder/prefix.
 * @param {string} folder - Prefix/folder name (e.g. "hero")
 * @param {string} bucket - Storage bucket name
 */
async function listFromStorage(folder, bucket) {
  const client = getClient();
  const bucketName = bucket || SUPABASE_STORAGE_BUCKET;

  if (!client) return [];

  const { data, error } = await client.storage.from(bucketName).list(folder || '', {
    limit: 200,
    sortBy: { column: 'created_at', order: 'desc' },
  });

  if (error || !data) return [];

  return data.map((item) => ({
    name: item.name,
    path: folder ? `${folder}/${item.name}` : item.name,
    size: item.metadata?.size || 0,
    createdAt: item.created_at,
    url: client.storage.from(bucketName).getPublicUrl(folder ? `${folder}/${item.name}` : item.name).data.publicUrl,
  }));
}

/**
 * Check whether Supabase Storage is configured and reachable.
 */
function isStorageConfigured() {
  return !!(SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY);
}

module.exports = {
  uploadToStorage,
  deleteFromStorage,
  listFromStorage,
  isStorageConfigured,
};
