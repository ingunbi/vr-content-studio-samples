import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openingScore, planScore, trainChallenge, trainHint, TRAIN } from '../score.mjs';

test('the opening mix is free to play, but its train travels the other way', () => {
  const score = openingScore();
  const challenge = trainChallenge(score, true);
  assert.deepEqual(challenge.matches, [false, true, false]);
  assert.equal(challenge.won, false);
  assert.equal(trainHint(score, 0, 0, challenge)[1], 'stem-2');
  const plan = planScore(score, 0, 0, false);
  assert.equal(plan.duration, 12);
  assert.deepEqual(plan.events.filter(e => e.stem === TRAIN).map(e => e.side), [2, 1, 0]);
});

test('a matched arrangement earns the reward only after the whole show', () => {
  const score = openingScore();
  const next = cue => trainHint(score, cue, TRAIN, trainChallenge(score))[1];
  assert.equal(next(0), 'side');
  score[0][TRAIN].side = 0;
  assert.equal(next(0), 'cue-2');
  score[2][TRAIN].side = 1;
  assert.equal(next(2), 'side');
  score[2][TRAIN].side = 2;
  assert.equal(next(2), 'play');
  assert.deepEqual(trainChallenge(score), { matches:[true, true, true], count:3, ready:true, won:false });
  assert.equal(trainChallenge(score, true).won, true);
  const events = planScore(score, 2, TRAIN, false).events.filter(e => e.stem === TRAIN);
  assert.deepEqual(events.map(e => [e.offset,e.side]), [[0,0],[4,1],[8,2]]);
});

test('silent train is a miss, other tracks remain freely editable', () => {
  const score = openingScore();
  score.forEach((row, act) => {
    row[TRAIN].side = act;
    row[0].level = 0;
    row[1].side = (act + 1) % 3;
  });
  assert.equal(trainChallenge(score, true).won, true);
  score[1][TRAIN].level = 0;
  const challenge = trainChallenge(score, true);
  assert.deepEqual(challenge.matches, [true, false, true]);
  assert.equal(challenge.won, false);
  assert.equal(trainHint(score, 1, TRAIN, challenge)[1], 'level-up');
});
