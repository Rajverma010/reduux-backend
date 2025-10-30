export const logger = (message: string, type: 'info' | 'error' = 'info') => {
  const prefix = type === 'error' ? '❌' : 'ℹ️';
  console.log(`${prefix} ${message}`);
};
