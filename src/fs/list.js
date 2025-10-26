import fsPromises from 'fs/promises';
const path = './src/fs/files';

const list = async () => {
  try {
     await fsPromises.access(path);

     const filesInsideFilesFolder = await fsPromises.readdir(path);
     console.log(filesInsideFilesFolder);
    } catch (error) {
       if (error.code === 'ENOENT') {
        throw new Error('FS operation failed');
      }
  }
};

await list();
