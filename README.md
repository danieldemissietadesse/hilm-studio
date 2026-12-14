# Hilm · Speak your mind

[Open the room](https://danieldemissie.com/showcase/hilm-studio/) · [Original screens](archive/) · [Vote logic](site/room.mjs) · [Tests](test.mjs)

How can a group see its opinion change as people reconsider an idea? I worked on Hilm, a mobile discussion product. This browser edition makes one interaction from its history easy to try.

![Voting on a suggestion in the Global sphere](docs/preview.jpg)

## Try two sides of the room

1. As Mina, vote on the library idea. Change to Neutral. The total stays the same. Select Neutral a second time to withdraw.
2. Post an idea, then switch to Owen. Vote and check the distribution.
3. Visit Campus, then select a previous vote in your activity to return to the right room. Reset restores the examples.

## What I recovered

| Date | Evidence | What it establishes |
| --- | --- | --- |
| May 26, 2021 | Recovered mobile development branch | React Native screens for [idea entry](archive/userIdeaEntryScreen.jsx), [the live sphere](archive/liveSphereScreen.jsx) and [the ballot](archive/voteScreen.jsx), with a [theme provider](archive/ThemeManager.js). |
| September 4, 2021 | Separate private functions snapshot | Server work existed separately. The integration code, account configuration and historical credentials stay private. |
| October 2021 | [Historical app listing and images](https://appshunter.io/ios/app/hilm-speak-your-mind/id1578575323) | The public listing records a discussion app. The recovered May branch predates this listing and may differ from the shipped UI. |
| December 2026 | This browser edition | A working reconstruction with sample participants, free voting, activity history and two rooms. |

The archival screens preserve the original code with image references removed. They are included for inspection only. They depend on a legacy mobile environment and are separate from the executable site. The browser edition keeps the sphere, free vote, neutral option and green accent. It adds participant switching, in-memory validation and a new vote chart.

## Run and verify

Use Node.js 22 and Python 3 from the project root. There is no package installation.

```sh
node --test test.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory site
```

Open [the local page](http://127.0.0.1:8080/). The five tests cover replacement and withdrawal, duplicate posts, room separation, invalid inputs, author restrictions and all 27 combinations of three voters. Ballots belong to a participant and an idea. The chart derives its counts from the current ballots and seeded totals. A change replaces the prior selection.

All people, prompts and counts in the demo are fictional. State lives in one tab and resets on reload. There is no payment system, real identity check or live multi-user backend here. AI coding assistance was used for the reconstruction, tests and documentation.
