import fsPromises from 'fs/promises';

const filePath = './src/fs/files/fresh.txt';
const message = 'I am fresh and young';

const create = async () => {
  try {
    await fsPromises.access(filePath);
    throw new Error('FS operation failed')
  }
  catch (error) {
  if (error.code === 'ENOENT') { 
    await fsPromises.writeFile(filePath, message);
    } else {
      throw error;
    }
  }
};

await create();
