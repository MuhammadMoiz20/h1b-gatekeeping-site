// Every number on this page comes from a clean run of the notebooks in
// github.com/MuhammadMoiz20/h1b-gatekeeping. Nothing here is illustrative.

export const YEARS = [
  { fy: 2017, initial: 0.131, continuing: 0.052, petitions: 110684 },
  { fy: 2018, initial: 0.243, continuing: 0.118, petitions: 116068 },
  { fy: 2019, initial: 0.211, continuing: 0.117, petitions: 168599 },
  { fy: 2020, initial: 0.129, continuing: 0.067, petitions: 141168 },
  { fy: 2021, initial: 0.039, continuing: 0.023, petitions: 146861 },
  { fy: 2022, initial: 0.022, continuing: 0.019, petitions: 141510 },
  { fy: 2023, initial: 0.060, continuing: 0.028, petitions: 40746, partial: true },
];

export const BASELINE = [
  ["OLS", "Initial denial rate", "R²", "0.105"],
  ["LightGBM", "Initial denial rate", "R²", "0.147"],
  ["Logistic", "Any initial denial", "AUC", "0.790"],
  ["LightGBM", "Any initial denial", "AUC", "0.802"],
];

export const WAGE_MODELS = [
  ["OLS", "Baseline", "0.115", "0.824", false],
  ["OLS", "+ wage block", "0.143", "0.839", false],
  ["LightGBM", "Baseline", "0.160", "0.833", false],
  ["LightGBM", "+ wage block", "0.205", "0.850", true],
];

export const MATCH_BY_YEAR = [
  [2017, "72.9%", "82.1%"], [2018, "68.0%", "82.3%"], [2019, "68.4%", "85.9%"],
  [2020, "72.4%", "87.3%"], [2021, "74.3%", "87.4%"], [2022, "80.7%", "89.4%"],
];
