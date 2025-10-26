import fs from 'fs';
import { once } from 'events';

const filePath = './src/streams/files/fileToRead.txt';

const read = async () => {
  try {
    const readStream = fs.createReadStream(filePath, { encoding: 'utf-8' });

    readStream.on('error', (error) => {
    throw error;
});

    readStream.pipe(process.stdout);
    await once(readStream, 'end');

    console.log('success');
  } catch (error) {
    throw error;
  }
};

await read();
