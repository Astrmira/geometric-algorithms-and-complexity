# Native replay manifest

Node.js standard library only. Execution exit 0, wall 3.557 s, user 4.909 s, sys 0.451 s.

- Replay source 11637 bytes, SHA256 578e677e71c99ec617734f37651e936945a91f57fa22458012d336ae8ab1a142.
- Proof 16270 bytes, SHA256 2fd0644887c3810225ff950dd136076fc1ca404f55548da55a6763298accd7aa.
- Native JSON 653 bytes, SHA256 139789ab13191a1cbdf72f2b0355da3f0d0916b24608388af5139880a5694a9b.

The complete compressed noncrossing matching/singleton words through 12 positions are generated recursively, excluding cyclic-adjacent pairs and fewer than three colors. All have their all-singleton stock tested. Every long-run mask through seven positions is tested, and fixed-seed additional higher-size expansions are tested. The independently constructed actual abstract rotations and physical local triangles/diamonds/fans are checked by full dart walks/Euler and exterior old cyclic order. The bank projection is checked independently by literal reachability, as well as by explicit sign bank enumeration for t<=7. Ordinary long runs are zero-cost leaf expansions; split long runs use one additional proxy each. This is a constructive replay, not an unrestricted price lower test. The exact tree-subclass lower is analytic.

{
  "words": 3259,
  "stocks": 9256,
  "pathDualStocks": 8686,
  "branchDualStocks": 570,
  "noCorrection": 3275,
  "regions": 27410,
  "emptyDegreeTwo": 3145,
  "mandatoryLeaves": 48223,
  "steiner": 4767,
  "treeEdges": 59297,
  "abstractDarts": 282474,
  "rotationDarts": 673292,
  "projectionChecks": 429998,
  "bankChecks": 6180,
  "expandedStocks": 9256,
  "expandedOlds": 106978,
  "expandedPaid": 67940,
  "expandedLongRuns": 8643,
  "freeLongEnds": 11915,
  "expandedDarts": 808016,
  "expandedProjectionChecks": 719868,
  "maxExpandedN": 34,
  "maxDegree": 4,
  "maxBranchCorrection": 5,
  "splitLongProxy": 8643,
  "unsplitLongLeaf": 11915
}
