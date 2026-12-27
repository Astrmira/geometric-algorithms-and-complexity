# Fixed actual N40320 raw-only giant paid-group core diagnostic: legal D96 actual near witness

**Scope.** Fixed independently verified exact-NO actual stock, raw SHA256 245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e. The prior exact row-retile/lattice/giant DPLL proof is exact NO, not positive gap. This is a separate explicitly approved *near upper witness* construction from the actual raw-derived giant root chart, with no source labels/target word. It does not assume arbitrary near words satisfy the exact-target lattice pins or the root affine consistency equations (they need not). Dropping necessary exact chart equations is valid for obtaining actual physical Boolean candidates, evaluated on all actual rows. No all-word lower or promise NO inferred.

## 1. Correct grouped physical cost

Use previous exact raw-derived post-lattice giant map (243 phase roots, signed physical material readouts for 11,520 giant materials, 12,672 physical giant rows). Retain independently verified 9,216 selected IDs from the 28,800 nongiant labels and all their unchanged actual row truth values. This is a mechanically produced exact choice on all 96 small components and true constants, not a hidden source witness.

Recompute every actual giant row signature as sorted tuple (root ID, offset) for every physical material; root ID0 for actual verified fixed constants, keeping real bit. Group ONLY identical physical readout signatures, owner list precisely actual original row IDs, weight #physical rows. For each group generate all forbidden assignments on distinct live roots by directly testing row sum equals one. Duplicate forbidden clauses from different owner groups retain all owner IDs; deleting a group does not remove any clause with another active owner. The group is paid once if a physical row signature fails; never charge separately for every forbidden assignment clause. Verify grouped clauses exactly equal prior actual giant 640 clauses.

Measured 131 groups: 128 genuine distinct-root ternary groups each 72 actual physical rows; three 1-root tautological groups each1152 actual rows. All actual weights sum12672. Canonical generated group signature+rows hash dba43000da2b549ce8f939c109e0ae543aa581db1737b401345911813fd71fc6. Exact root CNF UNSAT established earlier independently.

## 2. Mechanical paid-group core search, fixed cap

Predeclared max group budget b=1,2,3 in order; global cap100,000 DPLL nodes,10,000 solver calls,60s. Obtain a sound actual-owner core of previous exact DPLL root refutation without another search: replay all 133 verified nodes, each step check unit clause actually present in the current reduced clause set, and each conflict actually empty clause. Record one true active owner for each unit/conflict. Branch variable choices introduce no new clause assumptions. The union of those owners is an UNSAT core: removing only groups outside this union preserves the proof since every used clause remains under at least the recorded active owner.

If a residual CNF over all unpaid groups has SAT assignment, stop on first deterministic witness. Otherwise same exact DPLL owner-provenance union yields a new core. Any model whose violated group set has size ≤b must delete at least one group in that core. Branch on every core owner sorted by actual physical multiplicity then ID, with paid sets memoized. Duplicate clauses retain any other active owner. When complete, this is an exact minimum-paid-group test in the current root-readout model, not full physical NO/optimum because the chart may restrict physical near words. Scope caps as above. Free root values choose the bit minimizing physical giant selected weight, tie0. DPLL choice most occurring live root then smaller ID; polarity tries this deterministic default first. No retuning.

## 3. Actual successful first paid branch

Replaying the existing exact 133-node proof yields an actual owner core of size32. First deterministic group in that core is ID71, actual signature [[68,1],[102,0],[109,0]], weight72. Delete only this actual group. DPLL immediately finds a true projected hard-clause model in 173 nodes,194 actual unit steps; one solver call and two paid-set visits including root. No other paid group tried, no higher b explored, no cap. All unpaid clause constraints verified. Full root assignment and actual paid row IDs saved.

Backfill all 11,520 physical giant bits using signed root readouts, copy nongiant chosen word, evaluate all actual 40,320 rows. All 72 failed rows are exactly the paid group's actual physical rows (count2). Counts before trim:

```
W=13464, D_par=72, Q=72, L1=72
hist q0,q1,q2,q3 = [0,40248,72,0]
```

Actual physical selected-ID compact canonical JSON SHA 6fbdafd0e3c1d625f637b7115b7ff8591daf6aff19c60bd656542a63c53f5926. Since W>N/3=13440, legally trim exactly24 selected giant labels. Fixed deterministic greedy: minimize actual parity-defect delta, then actual non-onehot-defect delta, then physical material ID. Keep all earlier nongiant small components/constants unchanged. Full removed-ID list saved; all row counts recomputed after trim and checked against incremental counts.

**Final actual legal near witness**:

```
W=13440, D_par=96, Q=96, L1=96
hist [48,40224,48,0]
```

Full actual selected-ID compact JSON SHA 50f73ccfbf0f5c549f917a751a225a864f7c636f7f296c192d0b0fd6c78494aa. D=96 versus B4 frozen h2 D1210, distinct raw-derived paid-group mechanism. This is a much better actual upper near witness on same stock, not an optimum claim for arbitrary physical words.

## 4. Exact best deletion-only trim of this preword

Independent post-check on the actual pretrim word: the 72 physical count2 rows have 144 distinct selected endpoints; every selected material touches at most one of these old2 rows (degree histogram one:144, rest zero). No old0 or old3 row. For ANY set T of k initially selected material deletions, old1 rows have a unique selected endpoint. Each such row touched creates one new parity defect. Old2 rows with exactly one selected deleted become exact; old2 rows hit twice remain parity failed, now count0. By cubic incidence count, writing S1/S2 for old2 rows hit once/twice yields

```
D(T)=72 + [3k−S1−2S2] − S1
    =72+3k−2(S1+S2)
    ≥72+k,
```

because at most k distinct old2 rows are hit by k selected labels under actual verified degree-one old2 incidence. Legal deletion-only repair requires k≥24, so D≥96. Our actual trim hits exactly24 distinct old2 rows and attains96. Thus D96 is optimal among ALL legal repairs obtained purely by deleting selected labels from this specific preword (even allowing other regions' deletions). This is not a general legal optimum: arbitrary coordinated flips or a different root model can improve. No search of other models was undertaken.

## 5. Frozen replay and actual word artifacts

* `nav-fixed-N40320-giant-actual-root-paid-group-core-MaxSAT-diagnostic-replay-20261227.py` (CLI raw, prior actual giant mapping/small table JSON, raw-derived lattice chart JSON, prior exact physical-root proof JSON, nongiant selected-bitset base64 text).
* `nav-fixed-N40320-giant-actual-root-paid-group-core-MaxSAT-result-20261227.json`: full root assignment, actual signatures/owner IDs, complete owner core32, pre/final physical row failure lists, trim IDs, exact hashes.
* `nav-fixed-N40320-giant-actual-root-paid-group-core-MaxSAT-trace-20261227.json`: sole residual DPLL solve trace (hash 89c54436491542e06e3b166b7d77095173e4e8ed999bac36d8b78f5c531609cb).
* `nav-fixed-N40320-giant-actual-root-paid-group-pretrim-physical-bitset-base64-20261227.txt` and `nav-fixed-N40320-giant-actual-root-paid-group-final-legal-physical-bitset-base64-20261227.txt`: each 6,720 ASCII characters, base64 decode to 5,040 bytes, little-endian bit v is actual material selected.
* Existing nongiant selected base64 artifact and raw chart package separately frozen. All actual row count checks direct original inventory; no hidden label/target.

The prior exact NO proof remains true, and an exact NO with a small actual upper defect can be outside a stronger fixed-gap NO promise. We do not use the measured finite upper to infer an asymptotic gap or absence thereof. No generic solver claim. Stop further paid-group trial after this first successful branch.
