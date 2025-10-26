import fsPromises from 'fs/promises';
const path = './src/fs/files/fileToRead.txt';

const read = async () => {
  try {
    const fileContent = await fsPromises.readFile(path, { encoding: 'utf8' });
    console.log(fileContent);
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error('FS operation failed');
    }
  }
};

await read();
