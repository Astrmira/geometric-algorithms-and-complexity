# Actual signed-root grouped legal parity objective: exact count-profile paid branching and fixed N40320 chart optimum D72

## 1. Scope and exact legal cost in a signed-root model

Given an actual square cubic inventory, suppose a mechanically verified signed-root readout model assigns each physical material a Boolean affine singleton readout b xor t_i (i real root ID, or actual fixed constant). Some other disjoint exact components may have fixed true physical words, their physical rows exact. Every assignment of independent root bits produces an actual physical binary word, but the model need not describe all approximate words. It contains all relevant true exact targets under verified target-safe restrictions, and we evaluate actual physical candidate rows directly. The theorem below optimizes exactly over this chosen physical readout model, never claims a lower bound for arbitrary physical words. No hidden source.

Group original owned actual rows by identical signed readout tuple, keeping distinct actual owner row IDs and weight w_g (#physical rows). For each group and k∈{0,1,2,3}, its *actual count-k profile relation* on distinct live roots is enumerated from literal truth, requiring physical sum=k. CNF may encode forbidden profiles; all duplicate clauses retain actual group owners. Each paid actual group cost w_g counted once, never multiplied by number of forbidden tuples. Fixed exact outside rows contribute zero defect.

For any root assignment, q_k=sum_{g:count=k} w_g, plus any fixed exact rows in q1. Physical parity residual D=q0+q2, non-onehot row count Q=q0+q2+q3. Cubic identity 3W=N−q0+q2+2q3 gives legal iff q0≥q2+2q3, hence for any legal D≤B, Q≤1.5B. This is exact counts, not a surrogate objective.

## 2. Exact paid-group profile search with legal accounting

Start with all actual group count1 constraints. On an exact residual unsatisfiable proof, record an actual owner core of unpaid count1 groups used, along with fixed paid profile constraints. For example a DPLL proof can replay every true unit and empty clause, record one active owner of each such clause, union across both branch children; logical branch choices are not constraints. If the hard residual unsat with no unpaid group used, the current paid assignments are impossible; stop that branch. Otherwise every extending target that disagrees only via some additional bad groups must pay at least one owner in this core. Select each candidate unpaid group and branch on its actual count k=0,2,3, imposing that count exactly (not just dropping its constraint). Counts from earlier paid groups remain fixed. Actual row weight w_g charged once. Distinct groups that happen to yield identical clauses remain separate real physical group weights.

For target budget B, prune if current q0+q2>B or 2(q2+q3)>B, the latter follows because any future q0 at most B−q2 and legality needs q0≥q2+2q3. Also prune any branch with paid physical Q>1.5B. If hard residual SAT and current paid profile legal, its root assignment is a true model within budget, evaluate all physical rows and return it. If SAT but current paid assignment illegal, do not incorrectly stop: any legal extending target must introduce more failed groups (at least some more positive q0 weight eventually). Branch on all possible further unpaid groups and true count profiles by the same budget, rather than insisting on an UNSAT core in this case. If one wants exact total objective, test budgets in increasing attainable physical weights or use exact branch-and-bound.

Every feasible target follows a branch: initially and inductively its fixed true group outcomes obey all current paid count constraints; when hard residual unsat, at least one unpaid group in proven core is bad at target. When hard residual satisfiable but paid profile illegal, target must still violate some unpaid group. Budget prunes valid necessary inequalities. Number paid groups at most 1.5B/w_min for positive minimum group weight, depth bounded by its floor. Thus at most (3m)^{O(B/w_min)} residual decision calls with m groups, exact chart-value conditional backend. Hard residual decision may itself be difficult, no general tractability. A cap hit is UNKNOWN not lower. In special actual structured cases exact residual DPLL small and physical grouping large, this gives measured strong exact reduced optimization.

## 3. Fixed actual N40320 chart: rigorous minimum nonzero legal parity value 72

Stock raw SHA 245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e, actual 40,320 rows and labels. Use previous independently verified post-lattice giant signed-root readout map, 243 root bits, 11,520 giant materials,12,672 giant rows. Other 28,800 labels fixed to earlier mechanically exact nongiant word, 9,216 selected, all nongiant physical rows exact. This chosen model permits independent root assignments (no further arbitrary near affine constraint imposed). Exact physical root CNF prior proved UNSAT in 133-node verified tree.

Actual reconstruction (not compiler labels) finds 131 row-signature groups: 128 live ternary groups each weight72, and three tautological single-root groups weight1152 whose actual row count is always one. Total physical giant weights12672. Therefore q0,q2,q3 multiples72 for every chosen chart word; legal D is multiple72. Legal D0 would imply exact (q0=q2=0 implies q3=0), impossible by prior actual exact CNF proof. Thus legal chart optimum ≥72.

Legal D72 requires exactly q0=72,q2=q3=0 by weight multiplicity and legality. Equivalently exactly one live group has actual count0, every other group actual count1. By replaying prior exact 133-node DPLL proof with actual owner provenance, obtain 32 group core (already done in fixed paid-drop diagnostic). Any such sole bad group belongs to that actual owner core. Thus test each of just those 32 groups, force all its actual signed literal readouts false, retain all other physical group count1 constraints. No extra affine target approximation, no external source.

Predeclared separate single-zero objective diagnostic (explicit root approval), deterministic group order physical weight then actual group ID, global 100,000 DPLL node time cap60s, stop on first legal D72 witness; if all 32 proven UNSAT would yield chart lower144. Hard DPLL deterministic most-frequent remaining root then ID, polarity minimizes physical root weight default, true unit propagation, actual owner-aware proof records. Any failed branch proof independently checked by a separate recursive checker verifying unit clause with recorded physical group owner and actual empty clause in each leaf. No retune.

## 4. Actual attained optimum, verified physical word

First core group71 (from prior dropped-group near D96) forced count0 and all others exact: UNSAT with complete independently checked 59-node proof /73 units. Confirms simply making the earlier paid group all false does not work.

Second core group72, actual signature [[68,1],[141,1],[143,1]], force roots68,141,143 each1 so all three physical literal values false. SAT after162 nodes/192 units. Total221 visited nodes/265 units, only two fixed group profiles, no cap. All other actual hard clauses verified; complete 243-root assignment and all actual bad physical row IDs saved.

Backfill original actual full word and check all 40,320 physical original rows:

```
W=13416 (<13440=N/3)
D_par=72
Q=72
hist q0,q1,q2,q3 = [72,40248,0,0]
```

Every failed actual physical row exactly group72's 72 owner rows, count0. Already legal; no trim, no arbitrary near target assumptions. Compact sorted actual selected-ID JSON SHA 050b58d61b08258a6ce2946de084ad75503b6600f092e1b3a1fa2850507175c2.

Together with the proven actual reduced chart lower of §3, legal D72 is exact optimum over this fixed signed-root readout model and chosen nongiant exact backfill. This is NOT the minimum over all original legal physical words, as other words may violate exact-target chart pins/aliases. No fixed-gap or NP solution claim. Previous actual D96 (optimal deletion-only trim of its specific overfull preword) was a different upper witness; this improves to D72 by exact true legal count accounting, not neighbor tuning. Stop after this second profile success.

## 5. Frozen exact evidence

* `nav-fixed-N40320-giant-actual-root-legal-D72-single-zero-group-exact-optimum-replay-20261227.py` actual raw JSON, prior physical giant map/small table JSON, raw-derived actual chart JSON, prior actual exact proof JSON, nongiant selected physical bitset base64 text.
* `nav-fixed-N40320-giant-actual-root-legal-D72-single-zero-group-exact-optimum-result-20261227.json` full root assignment, actual group signature, actual failure owner IDs, all physical counts, exact selected ID hash.
* `nav-fixed-N40320-giant-actual-root-legal-D72-first-group71-zero-UNSAT-proof-20261227.json` full 59-node checked branch proof. Canonical JSON bank SHA db701927658d73f91fe8cddc059e56278139ed4250b3d34aa59eb820e049e2d6.
* `nav-fixed-N40320-giant-actual-root-legal-D72-final-physical-bitset-base64-20261227.txt` complete actual legal word, 6720 ASCII base64 chars decode to 5040 bytes, little-endian bit v means physical material selected. No hidden source/witness.
