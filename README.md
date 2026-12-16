# Leet the Interview

Leet the Interview is a static website for preparing for software engineering coding interviews. Choose from 34 companies, including ARM, Roku, Qualcomm, Dropbox and Reddit, to explore company-tagged LeetCode questions and generate a practice set.

## What you can do

- Search the LeetCode predictions table by problem or topic, filter by difficulty, and sort by relative frequency.
- Compare the highest-ranked questions in a bar chart and see the list's difficulty mix in a donut chart.
- Generate a mock test with one Easy, one Medium and one Hard problem where those difficulties are available. Each problem opens on LeetCode.
- Filter the company picker by country, select a programme for preparation tips, and save questions on your device.
- Select a target role, such as Software Engineer, AI / ML Engineer, or Quantitative Finance, to filter the question table, charts and mock tests by relevant topics. The role picker shows how many questions match for the selected company.

## Run locally

From the repository root, serve the static files over HTTP with Python 3.

```sh
python -m http.server 8000 --directory prep/dist
```

Open [localhost:8000](http://localhost:8000). The site uses HTML, CSS and vanilla JavaScript, with company data stored as JSON in `prep/dist/data/`. It runs without a build step, backend, or API key.

## How to read the data

Frequency scores rank practice priorities within each company. A score of 100% marks a top-ranked problem in that list. Interview counts are unavailable, so the scores cannot estimate the odds of seeing a question. The difficulty chart shows the mix within the practice list. Country and programme selections leave the underlying company-wide question data pooled across locations and roles.

Most lists use snapshots from the [LeetCode company-wise problems dataset](https://github.com/liquidslr/leetcode-company-wise-problems). ARM, Roku, Qualcomm, Dropbox and Reddit use starter selections from [Interview Solver's company lists](https://interviewsolver.com/interview-questions). The site's **About the data** dialog links to the source for the selected company. Some questions require LeetCode Premium.

Role matching uses existing LeetCode topic tags and a curated set of practice topics for each role. Frequency scores still come from the company-wide dataset.

## Contributors

- [Ndozer](https://github.com/Ndozer) — project owner and contributor
