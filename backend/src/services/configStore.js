const fs = require('fs');
const path = require('path');
const { CONFIG_PATH } = require('../config/env');

let inMemoryCache = null;

function readConfig() {
  if (inMemoryCache) {
    return inMemoryCache;
  }
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      const raw = fs.readFileSync(CONFIG_PATH, 'utf8');
      inMemoryCache = JSON.parse(raw);
      return inMemoryCache;
    }
  } catch (err) {
    console.error('Error reading shopConfig.json:', err.message);
  }
  return {};
}

function writeConfig(data) {
  try {
    inMemoryCache = data;
    const serialized = JSON.stringify(data, null, 2);
    const tempPath = `${CONFIG_PATH}.tmp.${Date.now()}`;
    // Atomic write strategy: write to temp file then rename
    fs.writeFileSync(tempPath, serialized, 'utf8');
    fs.renameSync(tempPath, CONFIG_PATH);
    return true;
  } catch (err) {
    console.error('Error writing shopConfig.json:', err.message);
    throw err;
  }
}

function updateSection(section, data) {
  const current = readConfig();
  current[section] = data;
  writeConfig(current);
  return current;
}

module.exports = {
  readConfig,
  writeConfig,
  updateSection,
};
