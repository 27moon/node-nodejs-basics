import { Transform } from 'stream';

const transform = async () => {
  const streamTransform = new Transform({transform(chunk, encoding, callback) {
  const reversedText = chunk.toString().split('').reverse().join('');

  this.push(reversedText);
  callback();
}
})
console.log('Type something. Press Ctrl+D or Ctrl+C to exit.');

process.stdin.pipe(streamTransform);
streamTransform.pipe(process.stdout);
};

await transform();
