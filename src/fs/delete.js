
import fsPromises from 'fs/promises';
const pathFile = './src/fs/files/fileToRemove.txt';

const remove = async () => {
 try {
    await fsPromises.access(pathFile);
    await fsPromises.unlink(pathFile);
  } catch (error) {
    if (error.code === 'ENOENT') {
       throw new Error('FS operation failed');
      }
    }
  };

await remove();
