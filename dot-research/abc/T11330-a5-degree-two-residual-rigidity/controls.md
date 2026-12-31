# Arbitrary degree-two residual graph controls

Run `node degree-two-residual-graph-rigidity-verify.mjs`.

{
  "treeBanks": 660,
  "perturbedBanks": 660,
  "cycleBanks": 90,
  "largeStarBanks": 40,
  "uniformStars": 166,
  "insideEdges": 6008,
  "sinkEdges": 9752,
  "checks": 178038
}

Exact BigInt rational controls construct 660 true residual tree stocks of sizes m+1 with uniform original margins (arbitrary tree shapes and stars, including exact half ties), 660 independently perturbed unequal-margin tree stocks retaining the needed margin bounds, 90 genuine mixed smaller trees plus actual directed/half-tie cycle stocks at exact total a=m/(m+1), and40 very large degree actual star stocks for the quantitative sink-tail inequality. Orientation is constructed on the actual rows, tied max-degree-two components directed, and one outgoing per column verified. All actual row/column margins, edge mass identities, exact weighted global energy-loss identity with nonfair W term, local sink Cauchy inequality, interior per-fragment positive quadratic identity, and large-degree loss are independently checked. There are6008 actual edges ending at outgoing internal columns and9752 actual sink edges; 166 uniform equality stocks. Total178,038 exact assertions. The finite nonuniform stocks are not claimed fair; the analytic type-average W→0 theorem supplies the global limiting bound. This verifier also independently controls the earlier star-only theorem's structural subclass.