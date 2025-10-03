const markovChain = markovChainGenerator("Humanity's history began with human evolution in Africa around 7 to 8 million years ago, leading to the emergence of modern humans (Homo sapiens) about 200,000-300,000 years ago. Early humans were nomadic hunter-gatherers who migrated out of Africa and across the globe, developing complex language and tool use. Around 12,000 years ago, the Neolithic Revolution brought agriculture, leading to settled societies, food surpluses, and eventually, the rise of cities and civilizations in places like Mesopotamia and Egypt. Early Human History: Evolutionary Beginnings: The story starts with primate ancestors in Africa, followed by the evolution of the Homo genus, with species like Homo erectus developing stone tools and migrating out of Africa. Emergence of Modern Humans: Homo sapiens emerged in Africa about 200,000-300,000 years ago and were the last human species to survive. Global Migration: Using advanced language, Homo sapiens migrated out of Africa, spreading to Europe, Asia, Australia, and the Americas, becoming the dominant human species. The Rise of Agriculture and Civilization: The Neolithic Revolution: Around 12,000 years ago, humans began to domesticate plants and animals, transitioning from a nomadic hunter-gatherer lifestyle to settled farming communities. Development of Societies: Farming led to more stable food supplies, allowing for increased population density and the specialization of labor, which in turn facilitated the growth of settlements into villages, cities, and eventually, empires. Ancient Civilizations: The first civilizations arose in river valleys, such as the Tigris and Euphrates in Mesopotamia and the Nile in Egypt, laying the foundations for organized society, written records, and complex governance. Key Turning Points: Writing: The invention of writing was a pivotal moment, separating history from prehistory and enabling complex record-keeping and knowledge transmission. Scientific and Industrial Revolutions: The Scientific Revolution, beginning around the 16th century, introduced empirical observation, changing our understanding of the universe. This was followed by the Industrial Revolution, which dramatically increased productivity and transformed societies, though it also brought exploitation. This journey from early hominins to our complex global system has been driven by human ingenuity, cooperation, and constant adaptation to new environments and challenges.");
const randomChain = generateWordChain(30); 
function markovChainGenerator(text) {
  const textArr = text.split(' ');
  const markovChain = {};
  
  for (let i =0; i < textArr.length; i++) {
    let word = textArr[i].toLowerCase().replace(/[\W_]/, "");
    if (!markovChain[word]) {
      markovChain[word] = [];
    }
    if (textArr[i + 1]) {
      markovChain[word].push(textArr[i + 1].toLowerCase().replace(/[\W_]/, ""));
    }
  }
  return markovChain;
}
function getRandomKey(obj) {
  const keys = Object.keys(obj); // Get an array of all keys
  return keys[Math.floor(Math.random() * keys.length)]; // Get a random key
}
function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)]; // Get a random item
}
function generateWordChain(length, currentWord, chain = []) {
  if (chain.length >= length) {
    return chain;
  }

  if (!currentWord) {
    currentWord = getRandomKey(markovChain);
    chain.push(currentWord);
  }

  const nextWords = markovChain[currentWord];

  if (!nextWords || nextWords.length === 0) {
    return chain;
  }
  const nextWord = getRandomItem(nextWords);
  chain.push(nextWord);
  return generateWordChain(length, nextWord, chain);
}
function arrayToString(arr) {
  let string = "";
  for (i = 0; i < arr.length; i++) {
    string += arr[i] + " ";
  }
  return string;
}

console.log(markovChain);
console.log(arrayToString(randomChain));
