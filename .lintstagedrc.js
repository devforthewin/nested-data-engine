module.exports = {
  '*.{ts,tsx,js,jsx}': ['eslint --fix', 'prettier --write'],
  '*.{json,md,yaml}': (filenames) => {
    const filtered = filenames.filter(file => !file.endsWith('pnpm-lock.yaml'));
    if (filtered.length > 0) {
      return `prettier --write ${filtered.join(' ')}`;
    }
    return [];
  },
};