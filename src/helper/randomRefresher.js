function randomRefresher(arr) {
  const random = getRandomInt(0, arr.length);
  for (let i = 0; i < arr.length; i++) {
    [arr[i], arr[random]] = [arr[random], arr[i]];
  }

  return arr;
}

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min) + min); //The maximum is exclusive and the minimum is inclusive
}

export default randomRefresher;