import fs from 'fs';
import zlib from 'zlib';
import { once } from 'events';
import path from 'path';
import { fileURLToPath } from 'url';

const fileName = fileURLToPath(import.meta.url);
const dirName = path.dirname(fileName);

const filePath = path.join(dirName, 'files', 'fileToCompress.txt');
const archivePath =  path.join(dirName, 'files', 'archive.gz');

const decompress = async () => {
  try {
    const readStream = fs.createReadStream(archivePath);
    const writeStream = fs.createWriteStream(filePath);
    const gunzip = zlib.createGunzip();

    readStream.pipe(gunzip);
    gunzip.pipe(writeStream);

    await once(writeStream, 'finish');
  } catch (error) {
    console.error(error);
  }
};

await decompress();
