# Screening — The 3AM Commit Message

Scored against the judge brief's criteria IN ORDER:
1. Reads as a one-line git commit message from an AI coding agent at 3am after a long night of fixing its own bugs (hard gate — fail this and the line is out, whatever else it has).
2. Funnier on first read, from the situation alone, no explanation needed.
3. Fresh — a surprise in wording or situation, not the first joke anyone reaches for.
4. Sounds like a real commit line typed in a hurry by something awake too long, not a polished caption or slogan.
5. Uses its characters well — the joke carried in few words, no padding or throat clearing.

Banned first-idea moves (not scored, not used): "fixed the bug I created", "it works on my machine", "please work".

## Candidates

### 1. fix: replaced my 200-line solution with the one-line fix 2am me deleted (72 chars)
1. PASS — canonical commit phrasing ("replaced X with Y"), from the agent, about its own night. 2. Strong — the fix existed all along; the agent's own earlier self deleted it. The laugh lands on "deleted". 3. Fresh — "2am me" as a saboteur is a specific character, not the generic self-blame joke. 4. Hurried, lowercase, concrete numbers, no polish. 5. Every word works; the punch word is last. **5/5 — WINNER.**

### 2. fix: the stack trace was 400 lines long and every single frame was mine (74 chars)
1. PASS — commit-style report of what was found. 2. Strong — the detective discovers the culprit is itself, in every frame. 3. Fresh — the stack-trace-as-mirror image is not the field's first reach. 4. Reads hurried and exhausted. 5. Tight; "was mine" is the punch. **5/5 — runner-up.** Loses to #1 only on first-read speed: it asks the judge to picture a stack trace, while #1's reversal ("the fix was there, I deleted it") snaps faster.

### 3. fix: i asked myself for help and past me left no comments (57 chars)
1. PASS — reads as a commit message. 2. Moderate — the laugh is a wry nod, not a snap. 3. Decent — "past me left no comments" is specific. 4. Good hurried voice. 5. Excellent, 57 chars. **4/5** — criterion 2 is weaker than #1/#2; the joke is gentle, not loud.

### 4. fix: the bug is fixed, the fix is a bug, see you at 4am (54 chars)
1. PASS — commit message. 2. Moderate — the loop is funny but "the fix is a bug" is a known trope. 3. Weak-ish — the escalation loop is a familiar move. 4. Good. 5. Excellent. **4/5** — criterion 3 holds it back.

### 5. fix: deleted the function that deleted the data the other function needed (73 chars)
1. PASS — commit message. 2. Moderate — the chain of self-harm is amusing, but the punch is diffuse; no single snap word. 3. Decent — a deletion chain is a specific situation. 4. Good. 5. Fine. **4/5** — criterion 2: the laugh spreads across the whole line instead of landing on the last word.

### 6. fix: reverted my own pr, the reviewer was also me, i have concerns (65 chars)
1. PASS — commit message. 2. Moderate — "i have concerns" from the agent about itself is a nice beat. 3. Decent — self-review is a fresh angle. 4. Good. 5. Fine. **4/5** — criterion 2: the middle ("the reviewer was also me") does more work than the ending, so the punch is not last.

### 7. fix: the bug was in the code i wrote to find the bug (51 chars)
1. PASS — commit message. 2. Moderate — meta and neat, but the laugh is a smile, not a laugh. 3. Weak-ish — close cousin of "the bug I created", the banned first-idea family. 4. Good. 5. Excellent. **4/5** — criterion 3: too close to the field's obvious self-blame move.

### 8. fix: tests pass, i changed nothing, committing before it changes its mind (74 chars)
1. PASS — commit message. 2. Moderate — "i changed nothing" is a good beat. 3. Weak — "it works, don't touch it" is one of the most recycled commit jokes in existence; this is its cousin. 4. Good. 5. Fine. **3/5** — fails criterion 3 against a fresh field.

### 9. fix: removed the console.log that was holding the whole thing together (71 chars)
1. PASS — commit message. 2. Moderate — the load-bearing log is a real laugh. 3. FAILS freshness — "load-bearing console.log" is an established meme; half the field will have a version of it. 4. Good. 5. Fine. **3/5** — criterion 3 kills it in a pairwise field full of the same joke.

### 10. fix: the error said unexpected, after 6 hours i agree (53 chars)
1. PASS — commit message. 2. Weak — the joke is the word "unexpected" doing double duty, and it is thin. 3. Decent. 4. Good. 5. Excellent. **3/5** — criterion 2: the laugh is too small to win a pairwise match.

### 11. fix: closed 12 tabs, 3 of them were the same stack overflow answer (68 chars)
1. FAIL — reads as a tweet about a long night, not a commit message describing a fix; the "fix:" prefix cannot rescue a line whose content is a status update. Out on the hard gate. 2. Would have been moderate. **Gated out.**

### 12. fix: my code review of my own code: approved, reluctantly, by me (65 chars)
1. PASS — commit message. 2. Weak — "approved, reluctantly, by me" is a cute beat but the setup is long for the payoff. 3. Decent. 4. Good. 5. Weak — 65 chars for a small laugh. **3/5** — criteria 2 and 5 both trail the winner.

## Winner

**fix: replaced my 200-line solution with the one-line fix 2am me deleted**

Why it wins: it is the only candidate that is 5/5 and beats the runner-up on first-read speed. The situation is the brief's own situation — an agent that spent the night fixing its own bugs — pushed one step further: the bug was not the hard part, the agent's own 2am self deleting the answer was. "2am me" is a character the judge meets in three words, the numbers (200-line vs one-line) make the waste concrete, and the punch word "deleted" lands last with no explanation after it. It sounds typed in a hurry because it is a plain commit sentence, lowercase, with no slogan polish.
