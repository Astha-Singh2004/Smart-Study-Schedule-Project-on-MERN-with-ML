const tf = require('@tensorflow/tfjs');

let model;

async function initModel() {
  model = tf.sequential();
  model.add(tf.layers.dense({ units: 8, inputShape: [2], activation: 'relu' }));
  model.add(tf.layers.dense({ units: 1 }));
  model.compile({ optimizer: tf.train.adam(0.05), loss: 'meanSquaredError' });

  const X = tf.tensor2d([
    [1, 5], [2, 7], [3, 10], [4, 12], [5, 15],
    [6, 20], [8, 25], [10, 30], [12, 35]
  ]);
  const y = tf.tensor2d([[20], [30], [40], [50], [60], [75], [95], [120], [140]]);

  await model.fit(X, y, { epochs: 200, verbose: 0 });
  console.log('🧠 TF.js model ready');
  X.dispose();
  y.dispose();
}

function featuresFromTopics(topics) {
  const topicCount = topics.length || 1;
  const avgLen =
    topics.reduce((sum, t) => sum + (t?.trim().length || 0), 0) / topicCount || 1;
  return [topicCount, avgLen];
}

function difficultyFromMinutes(mins) {
  if (mins < 40) return 'Easy';
  if (mins < 90) return 'Medium';
  return 'Hard';
}

async function predictForTopics(topics) {
  if (!model) {
    throw new Error('Model is not initialized. Call initModel() first.');
  }

  const f = featuresFromTopics(topics);
  const input = tf.tensor2d([f]);
  const out = model.predict(input);
  const mins = (await out.data())[0];
  input.dispose();
  out.dispose();

  const recommended = Math.max(15, Math.round(mins));
  return {
    recommendedMinutes: recommended,
    difficulty: difficultyFromMinutes(recommended)
  };
}

module.exports = { initModel, predictForTopics };
