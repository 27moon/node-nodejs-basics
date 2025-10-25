import fsPromises from 'fs/promises';

const filePath = './src/fs/files';
const filesTo = './src/fs/files_copy'

const copy = async () => {
  try {
    await fsPromises.access(filePath); 

    try {
      await fsPromises.access(filesTo);
      throw new Error('FS operation failed')
    } catch (error) {
      if (error.code && error.code !== 'ENOENT') { 
        throw new Error('FS operation failed')
      }
    }
    const filesInsideFilesFolder = await fsPromises.readdir(filePath);
    await fsPromises.mkdir(filesTo);

    for (let file of filesInsideFilesFolder) {
      const from = `${filePath}/${file}`;
      const to = `${filesTo}/${file}`

      await fsPromises.copyFile(from, to);
    }
  } catch {
    throw new Error('FS operation failed')
  }
};

await copy();
