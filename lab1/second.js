const fast = new Promise((resolve) =>
  setTimeout(() => resolve("Fast"), 2000)
);

const slow = new Promise((resolve) =>
  setTimeout(() => resolve("Slow"), 5000)
);

Promise.race([fast, slow])
  .then((winner) => console.log("Win:", winner))
  .catch(console.error)