const parseEnv = () => {
  const variables = process.env;
  const filterRSS = Object.keys(variables).filter((key) => key.startsWith('RSS_'));
  const result = filterRSS.map((el) => `${el} = ${variables[el]}`);

  console.log(result);
};

parseEnv();
