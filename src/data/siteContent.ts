/**
 * Single typed source of truth for verified portfolio facts, metrics, and claims.
 * Every number rendered on the homepage or case study pages comes from this file
 * (sourced strictly from the repository or the uploaded Dec 2026 resume PDF).
 */
export const VERIFIED_METRICS = {
  suApp: {
    students: "5,000+",
    annualTransactions: "₹12 Cr+",
    checkoutDropOff: "18%",
    repeatTxnLift: "+11%",
  },
  vitalize: {
    workflowsScoped: "17+",
    clientDashboards: "9",
    nlpModelsBenchmarked: "3",
  },
  lemici: {
    usersTested: "83",
    taskCompletionLift: "~25%",
    fundingRoundsAnalyzed: "1,518",
    investorsMapped: "~3,170",
    competitorsBenchmarked: "3",
  },
  kite: {
    publicSchools: "16,000+",
    policyTurnaroundReduction: "60%",
    qaWorkloadReduction: "70%",
  },
  legacy: {
    sponsorshipsRaised: "₹7 Lakhs",
    teamSize: "45",
  },
  studydeck: {
    studentsInterviewed: "38",
    activeUsersBefore: "1,350+",
    activeUsersAfter: "4,800+",
    activeUsersMultiple: "3.5x",
  },
  agrigyan: {
    farmersInterviewed: "25",
    interviewDays: "3",
    inputGuessworkShare: "76%",
    mvpFarmersTested: "17",
    pilotWillingnessShare: "82%",
  },
  customerIntel: {
    events: "42.4M",
    users: "3.02M",
    viewToCart: "2.2%",
    // Verified repository outputs (see final report for resume PDF discrepancies)
    aucLightGbm: "0.682",
    aucBaseline: "0.519",
    cupedVarianceReduction: "17.11%",
    simulatedNetLift: "$310,266",
    topTierTestRevenueShare: "47.4%",
    bannersRanked: "239",
    ndcgLift: "+2.58%",
    segmentsCount: "7",
    pytestChecks: "37",
  },
  nss: {
    studentsAbove75: "9 out of 26",
  },
} as const;
