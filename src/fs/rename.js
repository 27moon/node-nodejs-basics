import fsPromises from 'fs/promises';
const wrongFilePath = './src/fs/files/wrongFilename.txt';
const properFilePath = './src/fs/files/properFilename.md';

const rename = async () => {
    try {
      await fsPromises.access(wrongFilePath);
    }
    catch (error) {
    if (error.code === 'ENOENT') {
       throw new Error('FS operation failed');
      }
    }

    try {
       await fsPromises.access(properFilePath);
       throw new Error('FS operation failed');
    } catch (error) {
      if (error.code !== 'ENOENT') {
        throw new Error('FS operation failed');
      }
    }
    await fsPromises.rename(wrongFilePath, properFilePath);
};

await rename();
