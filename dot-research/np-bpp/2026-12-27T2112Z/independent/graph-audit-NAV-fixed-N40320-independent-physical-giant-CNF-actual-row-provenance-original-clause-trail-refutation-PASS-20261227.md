# Independent exact closure audit: NAV fixed N40320 NO stock

**PASS, exact NO only.** Inputs are the raw 40320-row incidence inventory, NAV's checksummed physical giant-CNF provenance and refutation artifacts, and the root's independently reproduced post-lattice normal/offset chart. No source labels, known target words, or old solution files were accessed. This audit verifies the final physical projection and complete refutation, not a fixed positive gap.

## Input chain and independence

NAV manifest `nav-fixed-N40320-post-lattice-CNF-provenance-mapping-small-tables-manifest-20261227.json` describes the four compressed parts. Decode the concatenated base64 and zlib bytes; verify manifest lengths and hashes. The decoded artifact is 301299 bytes, SHA256 6df0298459654b98593094cddc8931561bdf34696095eedf288952b0f665b408. Proof file `nav-fixed-N40320-post-lattice-giant-actual-root-DPLL-refutation-20261227.json` has tree hash ed05d885cd9686cd8f090be1365da4d7545f68624de5ea8b9a7039096bb22ab8.

The root's separate `nav-fixed-N40320-post-chart-independent-readout-manifest-20261227.json` specifies four actual normal/offset dictionary parts and four material-map parts. Independently read all eight files, verify all SHA256 and counts, concatenate type lists and material IDs, and expand the 632 physical readout types to all 40320 material normals and offsets. This is a source-free independently reproduced post-lattice chart. The root separately verified original raw rank/completeness and that the lattice deductions are necessary for every exact physical target. This audit uses that established necessity, rather than treating an arbitrary affine restriction as valid.

## Exact giant projection

From the physical giant readout artifact verify every material ID is unique and its root ID in 1..243 with a Boolean offset. All 11520 nonconstant giant material readouts agree exactly with the independent normal/offset map, including the normal value associated with each root ID. Conversely every material of that map with a normal in the giant root dictionary appears in the readout list. Enumerating actual raw rows incident to any giant material gives exactly the listed 12672 physical giant rows.

For each such original row, there are two or three giant materials. The XOR of their actual normals is zero. If there is one other material, recover its forced constant value by the odd-parity equation: 1 XOR the offsets of the two giant readouts. Check consistency across repeated appearances, and compare to the independently computed post-lattice normal zero and affine offset. In total 3456 distinct adjacent constants occur, all zero. For rows with no constant the offset XOR is directly one.

Treat the 243 distinct giant normals as *independent* Boolean variables for this refutation. This deliberately relaxes the further true affine dependencies; every real chart word still maps to such a Boolean assignment. For each actual row, enumerate every pattern on its distinct occurring giant root IDs, evaluate its three physical bits using the verified offsets and constants, and create the clause excluding precisely any pattern whose integer count is not one. No source clauses are used. The independent implementation uses itertools Boolean tuples, not the solver's residual projection routine.

Count: 80640 actual physical truth patterns tested, 46080 bad patterns, yielding exactly 640 distinct clauses. Canonical CNF hash equals NAV's 468535e564f1ae609f0be446e6e371d0e9edb43bd293cb2d1d8528c153832657. Every one of the 640 provided representative physical row IDs and pattern codes independently checks to the same forbidden clause. This is sufficient: any exact physical word gives a satisfying assignment of this relaxed CNF.

## Independent proof verification

The independent checker does not reuse the set-based residual-clause checker in the portable NAV verifier. It retains the original independently generated CNF, and a Boolean assignment trail at each node. For every claimed unit literal, search original clauses under the current assignment, require an unsatisfied clause whose only remaining literal is the claimed one, and assign it. At a conflict leaf require an original clause with all literals false. At an internal node require a currently unfixed occurring variable, no already empty original residual clause, and recursively verify both signs of the branch, with the full inherited trail. Validate exact node tags and arities, proof hash and complete binary-tree node count.

Measured: 133 total nodes, 66 branches, 67 independently justified conflict leaves, 154 justified unit steps, depth 14 (branch count). Original-clause scans: 42240 for branches, 31059 for conflict leaves, 54413 for unit checks. All pass. The giant CNF is unsatisfiable even allowing all its root variables independent. Therefore no target in the verified necessary chart can obey all actual giant rows; no original physical exact-one target exists. The small-component tables do not need to be trusted for this direction: a giant contradiction alone suffices.

This is an exact refutation of one fixed N40320 input, independently checking actual row provenance and closure. It does not imply a fixed positive gap lower bound, a universal complexity result, or any arbitrary solver lower bound.

## Replay

`graph_nav40320_independent_closure.py` (4586 bytes, SHA256 dd99d227ee4e9ef4671c5f254a06b540cbb78c4dd5df7165a86a0d6d6c1f9816), invoked with raw JSON, decoded NAV CNF artifact, proof JSON, and independently expanded chart JSON having norm/off arrays. Inputs reconstructed from cited portable manifests. The optional chart argument was provided for this final recorded replay.

`graph_nav40320_independent_closure_result.json` (763 bytes, SHA256 4bd7dd21888f9fde9eea44a2fcbfc4371d244f721d6400760877697c7a5e9ac4).
