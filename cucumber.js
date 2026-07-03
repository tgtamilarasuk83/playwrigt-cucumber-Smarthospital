module.exports = {
  default: {
    requireModule: [
      "ts-node/register"
    ],

     require: [
      "src/tests/stepdefinitions/**/*.ts",
      "src/hooks/**/*.ts"
    ],
    paths: [
      "src/tests/features/**/*.feature"
    ],

    formatOptions: {
      snippetInterface: "async-await"
    },

    

    publishQuiet: true,

    dryRun: false,

    format: [
  "progress",
  "json:reports/cucumber.json",
  "@cucumber/pretty-formatter",
  "allure-cucumberjs/reporter"
]


  }
};