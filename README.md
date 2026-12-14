# Helm · Idea Bank

[Open the idea bank](https://danieldemissie.com/showcase/hilm-studio/) · [Token and credit rules](site/bank.mjs) · [Ballot rules](site/room.mjs) · [Original mobile screens](archive/) · [Tests](test.mjs)

**Do ideas have value?** Suppose I give you ten credits to spend on language. Would you back a letter, a word, a phrase or only a complete idea? If two people use the same phrase to argue for different things, what exactly did you value?

I built Helm as a browser experiment around that question. It revisits Hilm, my 2021 mobile discussion project. The idea bank and credit experiment are new to this edition.

![Helm showing two ideas that share the phrase public libraries](docs/preview.jpg)

## Try the experiment

1. As Mina, give one credit to **public libraries**. Its pooled balance rises from three to four. You have nine left.
2. Select **Used in 2 ideas** and open the Campus proposal. The same phrase appears in a proposal about evening study rooms. It still carries four credits, even though the proposal changed.
3. Compare **Letters**, **Words**, **Phrases** and **Idea**. Giving a credit to a whole idea leaves its individual words unchanged.
4. Browse the bank. Search for **tools**, change the level or select a credited entry to find its source. Switch participants to see what someone else has left to spend.
5. Post an idea using the same phrase. Its appearance count changes immediately. Its balance changes only when a participant moves a credit.
6. Cast a free vote. Try valuing the phrase while disagreeing with the full proposal. Switch to another participant to vote on your own post.

## What the bank measures

Each of the three fictional participants has ten credits shared across both spheres. Owen and Lee start with four assigned credits each. Mina starts with all ten available. The bank ranks tokens by pooled credits, and participants can reclaim only their own contributions. Credits represent choices inside the experiment. They have no cash value and establish no ownership.

| Level | Token rule | Example |
| --- | --- | --- |
| Letter | A Unicode letter and its combining marks | l |
| Word | A run of letters or numbers, retaining internal apostrophes and hyphens | libraries |
| Phrase | Two adjacent words, stopping at sentence boundaries and common punctuation | public libraries |
| Idea | The entire normalized submission, including punctuation | Should public libraries lend tools and equipment alongside books? |

The bank normalizes Unicode, case, curly apostrophes and spacing. A level and its normalized text identify each token. A separate index records how often that token appears in each idea. Repetition creates no credits. A shared phrase keeps a single balance across rooms. The bank measures the choices people make with a limited budget. It leaves the philosophical question open.

The free ballot has a separate purpose. Each participant can vote once per idea, replace that vote or select it again to withdraw. Authors cannot vote on their own posts. The original room starts at 84 votes. The activity list links posts and votes back to their spheres.

## Project history

The archived May 2021 React Native screens cover [idea entry](archive/userIdeaEntryScreen.jsx), [live spheres](archive/liveSphereScreen.jsx), [voting](archive/voteScreen.jsx) and [themes](archive/ThemeManager.js). The [historical listing](https://appshunter.io/ios/app/hilm-speak-your-mind/id1578575323) records the name Hilm. Those archival screens have image references removed and require a legacy mobile environment. The current browser edition retains the two-room interaction, green accent and neutral vote while adding tokenization, a searchable bank and a finite credit budget.

## Run and verify

Use Node.js 22 and Python 3. No package installation is needed.

```sh
node --test test.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory site
```

Open [the local bank](http://127.0.0.1:8080/). Ten tests cover token boundaries, repeated phrases, balance conservation, invalid transfers, voting independence, duplicate posts, room isolation, self-votes and ballot percentages.

All people, posts and vote totals are fictional. State lives in one tab and resets on reload. There is no payment system, identity service or live multi-user backend. AI coding assistance was used for implementation, testing and documentation.
