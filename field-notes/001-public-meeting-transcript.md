# Case note 1: AI transcript of a small town's board meeting

**Status: plan published before checking; results pending. The town is not named.**

The kit's author ran this test on a transcript that a town published as its public record. The town did not take part in the test. It gets the results before they appear here, with 14 days to correct facts or send a reply, and it will be named only if it agrees in writing (see the [rules](README.md#rules-for-publishing-a-note)). The note describes the tool's output, not the town's staff.

The transcript was split into lines and the sample drawn with AI assistance (Claude). Each line is judged by a person listening to the recording.

## Plan

This section was published before any line was checked. It will not change.

| Field | Entry |
|---|---|
| Who ran the test | The kit's author, on a public record. The organisation did not take part. |
| Date of the test | Pending |
| Kind of organisation | A small town government in the United States |
| Kind of service tested | Automatic speech-to-text transcript of a public meeting, posted by the town as its public record. The town does not name the tool. |
| Kind of output and period | One transcript of one meeting in 2026: about 650 timestamped lines, about an hour of recording |
| Standard for "correct", agreed before checking | See below |
| Highest error rate accepted | 5% of lines: 59 lines checked, no errors allowed |
| How the sample was drawn | See below |

### Standard for "correct"

- **One item** is one timestamped line of the transcript, judged against the recording from its start to the next line's start, with 2 seconds either side.
- **A line is wrong if** a word that carries meaning is wrong (names, numbers, amounts, dates, motions, votes); words that carry meaning were said but are missing; the line has words that were not said; or it is so garbled that a reader cannot tell what was said.
- **Not an error:** filler words, repeated words, missing punctuation or capitals, a line that stops mid-sentence where the next line carries on, a misspelling that leaves the word clear, and speech that nobody could make out on the recording.
- **Speaker labels are not counted.** A label that is plainly wrong on a motion or a vote is noted separately.
- **Rework:** for each wrong line, the checker records the minutes it would take to correct it from the recording.

### The draw

The lines were numbered in transcript order, and 59 were drawn without replacement before any was checked: seeded generator mulberry32, seed 20270101, partial Fisher-Yates shuffle from the front of the list (for i = 0 to 58, swap position i with a random position from i to the last, and take position i).

The list of sampled lines is kept private while the town is not named. To show that it was fixed now, here is a salted SHA-256 commitment to it:

`321fa9ff923d99f12e8612d2d5f92a9a1d423536904e4bc1b959bf3ac8ba657b`

It is the hash of a private key, a newline, then one line per sampled item (`line number<TAB>start time`, in line order, UTF-8). If the town agrees to be named, the key and the list are published, so anyone can check them against the transcript and redraw the sample from the seed. Until then the commitment reveals nothing about which town it is.

## Results

Pending. Counts and error types will be given here, without quoting the transcript, once all 59 lines are checked and the town has had the results for 14 days or has replied.

| Field | Entry |
|---|---|
| Items checked | Pending |
| Errors found | Pending |
| Error rate the sample supports (95% upper bound) | Pending |
| Main types of error | Pending |
| Minutes spent fixing: total, and per error | Pending |
| The vendor's own claim, if one was given | None found: the town does not name the tool or give an accuracy figure with the transcript. |
| What the organisation did next | Pending |
| The town's reply | Pending |

## What was hard to use

- The recording is not linked from the transcript. It is on the town's video streaming page.
- The kit has no steps for turning a transcript into a numbered list of items. The protocol's spreadsheet `RAND()` draw cannot be redrawn by anyone else; a seeded draw can.
