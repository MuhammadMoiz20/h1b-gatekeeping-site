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
  ["WLS", "Initial denial rate", "R²", "0.303"],
  ["LightGBM", "Initial denial rate", "R²", "0.414"],
  ["Logistic", "Any initial denial", "AUC", "0.790"],
  ["LightGBM", "Any initial denial", "AUC", "0.798"],
];

export const WAGE_MODELS = [
  ["WLS / logistic", "Baseline", "0.335", "0.828", false],
  ["WLS / logistic", "+ wage block", "0.363", "0.844", false],
  ["LightGBM", "Baseline", "0.458", "0.837", false],
  ["LightGBM", "+ wage block", "0.512", "0.855", true],
];

export const MATCH_BY_YEAR = [
  [2017, "72.5%", "86.1%"], [2018, "67.2%", "83.3%"], [2019, "67.3%", "86.0%"],
  [2020, "71.9%", "87.8%"], [2021, "73.7%", "87.8%"], [2022, "80.3%", "90.3%"],
];
