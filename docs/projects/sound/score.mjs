export const CUES = ['도착 전', '문 열림', '출발 뒤'];
export const STEMS = ['지붕 비', '승강장 종', '막차 저음'];
export const SIDES = ['왼쪽', '가운데', '오른쪽'];
export const LEVELS = [0, 0.18, 0.36, 0.58, 0.82];
export const CUE_SECONDS = 4;
export const X = [-2.6, 0, 2.6];
export const Y = [2.6, 1.95, 1.05];
export const Z = [-2.5, -3.0, -3.5];
export function openingScore() {
  const levels = [[3, 0, 1], [2, 3, 2], [1, 0, 4]];
  const sides = [[0, 1, 2], [0, 1, 1], [0, 1, 0]];
  return levels.map((row, cue) =>
    row.map((level, track) => ({ level, side: sides[cue][track] })));
}

// Optional brief: the audible train follows the visible train across the stage.
// Inspect the arrangement without changing any of the three freely editable tracks.
export const TRAIN = 2;
export function trainChallenge(score, completed = false) {
  const matches = score.map((row, act) => row[TRAIN].level > 0 && row[TRAIN].side === act);
  const count = matches.filter(Boolean).length;
  const ready = count === CUES.length;
  return { matches, count, ready, won: ready && completed };
}

export function trainHint(score, cue, track, challenge) {
  if (challenge.won) return ['비와 종도 바꿔 나만의 공연을 만드세요', null];
  if (challenge.ready) return ['‘공연 재생’을 눌러 12초간 들어 보세요', 'play'];
  if (track !== TRAIN) return ['‘막차 저음’을 누르세요', 'stem-' + TRAIN];
  if (challenge.matches[cue]) {
    const next = challenge.matches.indexOf(false);
    return ['‘' + (next + 1) + '막 ' + CUES[next] + '’' + (next === 2 ? '를' : '을') + ' 누르세요', 'cue-' + next];
  }
  if (!score[cue][TRAIN].level) return ['‘세기 +’로 막차 소리를 켜세요', 'level-up'];
  return ['‘위치’를 눌러 ' + SIDES[cue] + (cue === 1 ? '로' : '으로') + ' 옮기세요', 'side'];
}

export function planScore(score, cue, track, preview) {
  const events = [];
  const sequence = preview ? [cue] : [0, 1, 2];
  sequence.forEach((q, order) => {
    score[q].forEach((cell, stem) => {
      if ((preview && stem !== track) || cell.level === 0) return;
      events.push({ cue: q, stem, offset: order * CUE_SECONDS,
        level: LEVELS[cell.level], side: cell.side });
    });
  });
  return { duration: sequence.length * CUE_SECONDS, events };
}
