# Petrank three cyclic copies: all-target synchronization, exact chart dimension and selector objective elimination

Scope: actual direct tripartite Petrank truth-setting/garbage-copy source from the previously verified primary Petrank construction (ordinary proper OR3 source; actual ID0 generation previously frozen). This is stronger than existence-only symmetry: BOTH real affine and GF2 odd-parity charts synchronize copies. It is a reduction-image structural formula, not a new SAT solver. Distinguish the separately frozen cubic tripartite split/subdivision+zero-filler compiler from any other physical RAL compiler variant; the physical weight/trim statement here applies to THAT verified split compiler with its explicit p=0 pins. Other RAL physical row multiplicities require their own proof.

## 1. Exact actual source chart, row-by-row

Let q source clauses, n_occ variables having at least one occurrence, o=3q occurrence slots. Each occurrence k of variable v with literal true exactly when x_v=b_k (b∈{0,1}) has actual labels Z_{k,0},Z_{k,1}; one W/Y pair per occurrence, plus W/Y clause pair. In each cyclic copy, variable triples form its alternating W/Y cycle: phase b variable edge at occurrence k consumes Z_{k,1−b}. (For one occurrence, two parallel W/Y options distinct Z.) Each clause's three selector triples share its W/Y clause pair; selector s_{j,k}^{(copy)} uses actual used label Z_{k,b_k}. Take three cyclic copies of W,Y,Z parts, with one shared garbage triple g_{k,u} joining the three corresponding external Z_{k,u} vertices across copies. All triples/parts precisely as previously frozen actual source construction.

Work over ANY field F (incl Q, GF2) with affine row equations selected-edge sum=1; real/Boolean special cases below. No target assignment assumed.

* Each variable W/Y row has degree2. Alternating cycle equations x+y=1 force all phase0 occurrences in a copy to have one common affine readout, all phase1 complement. Write x_v^(copy) for phase1 value. The literal readout ℓ_k^(copy) is x when b_k=1 and 1−x when b_k=0 (equal indicator of phase b_k).
* For the UNUSED external label Z_{k,1−b_k}, there are exactly two incident actual triples in each copy: the variable edge of phase b_k with readout ℓ_k^(copy), and the SAME garbage triple g_{k,1−b_k}. No clause edge uses this label. Its row equation
  ℓ_k^(copy)+g_{k,1−b_k}=1
forces ℓ_k equal across all three copies, hence the variable phase x_v equal across copies for each v occurring. The unused garbage readout is exactly 1−ℓ_k.
* For USED label Z_{k,b_k}, the three incident triples are opposite-phase variable edge 1−ℓ_k, clause selector s_{j,k}^{(copy)}, and the same garbage triple g_{k,b_k} across copies. Its row equation
  (1−ℓ_k)+s_{j,k}^{(copy)}+g_{k,b_k}=1
gives s^{(copy)}+g_used=ℓ_k. Since ℓ and g shared, all copies of each selector are equal, write s_{j,k}. Also g_used=ℓ_k−s_{j,k} (GF2 minus equals plus).
* Each clause W row and Y row in each of three copies has exactly its three selector triples, yielding just Σ_{k in j} s_{j,k}=1 after synchronization. No other independent row equation.

Conversely choose arbitrary x_v∈F, arbitrary two free selector coordinates per clause and third s=1−sum other two. Assign every variable triple in all copies its corresponding phase readout, every clause triple synchronized selector, garbage values as above. This satisfies ALL actual rows by the displayed equations. Thus affine chart is injectively parameterized by n_occ+2q independent field coordinates (each occurs as actual material/selector readout). Full source incidence tangent nullity EXACTLY n_occ+2q over every field, including Q/GF2. If formula declared variables unused, count only occurrences. In ID0 actual source n_occ=50,q218, triples7194, predicted dim486; root independently computed full augmented AB+color incidence rank6708, so 7194−6708=486, exact match. Separately projected AB-only PM color variation rank873 is NOT this full kernel dimension (root independent rank calculation). No new ID0 run or other stock used.

This proves ALL-target synchronization: every true Boolean exact source cover, indeed every odd-parity word, already has identical copies, not merely existence of a symmetric representative. In Boolean exact case g_used=ℓ−s must be binary, so s≤ℓ; each clause chooses exactly one satisfied occurrence. Conversely any satisfying truth assignment with one satisfied selector per clause gives true source cover. This agrees with classical Petrank reduction, not a new hardness claim.

## 2. Mechanical local acquisition without copy labels once actual source structure recovered

Every actual degree2 row gives complement relation x+y=1, implement parity DSU over GF2 (or affine sign+offset DSU over any field). Variable W/Y cycles and unused Z rows generate exactly the above phase synchronization via shared garbage. After these merges, used degree3 rows from corresponding copies contain the same two actual affine readouts (opposite literal and shared garbage) and one selector readout each. Hash equal unordered pairs of known affine readouts/offsets in actual rows with same right-hand side, subtract equations to merge the third readouts. This mechanically enforces selector-copy synchronization; any additional identical-pair merge is genuinely necessary, so safe. Clause row remains exact sum of three selectors. The explicit dimension formula proves no missing additional equations in the constructed source chart. Full Gaussian also obtains the same affine chart without copy labels. The higher-level parser recovering this exact source from native rows/lift is a separate required verified step; no raw all-inventory parser guarantee.

## 3. Exact source odd-word objective and selector minimization

Now GF2 affine chart, so all free parameters binary and assigned phase/selector/garbage bits binary. Every physical source row odd (count1 or3 since degree≤3).
- Variable W/Y rows and unused Z degree2 rows necessarily count1.
- Used Z actual row has bits (1−ℓ,s,g=ℓ XOR s). Check four cases: count3 iff ℓ=0,s=1 (selected false literal), otherwise count1. Each selected false occurrence produces exactly three such bad rows, one per copy.
- Clause selector parity sum odd, hence one or three selected. If all three, its W and Y rows count3 in each copy, exactly six bad rows.

Therefore exact number of triple-count source rows in ANY source odd word is
B3 = 3·(#selected false literal occurrences) + 6·(#clauses with all three selectors).
For fixed truth assignment, minimizing independently per clause: if clause satisfied, choose one true literal ⇒ zero; if unsatisfied, choose any one literal ⇒ exactly3; choosing all three incurs≥6 and never improves. Thus
min over selectors B3 for fixed truth =3·(#unsatisfied clauses),
global min B3 =3 OPT_unsat(ordinary source).
The affine selector dimension 2q is eliminated analytically from this min-defect objective, leaving n_occ actual truth bits. It does not make ordinary SAT/MAXSAT polynomial; the remaining objective is exactly original clause violation count. This is honest reduction-image bottleneck.

## 4. Physical weight and LEGAL near trim for the separately verified cubic split/zero-filler compiler

For the earlier Petrank tripartite source→cubic native base compiler (each source triple subdivided into seven materials via nine binary internal rows, missing slots padded by three-port zero gadgets), true exact solutions necessarily have all filler ports p=0 and filler u=1. Restrict its GF2 odd chart to these same explicit necessary pins. Every subdivision binary row with ports0 has odd sum of two material bits, hence count1 and complements; subdivision copies x_A=x_B=x_C=t force a single source triple bit. Filler internal rows with u1,p0 exact. Every modified original source row has count precisely its original source row's selected-triple count, since split copies equal and added ports0. Conversely every source odd word extends to this pinned cubic odd chart by the verified equal/complement subdivision and u=1,p=0. Thus a bijective material source chart lift, with extra rows all exact, no arbitrary native residual assumption.

For N physical rows/materials cubic, any such odd word with B3 triple rows has selected weight W=(N+2B3)/3 by degree-sum. Hence the minimum W in THIS PINNED odd chart equals
N/3 + 2 OPT_unsat.
Do not call an odd minimizer with positive f=OPT_unsat legal: W>N/3 then. This formula alone is NOT a lower bound on arbitrary legal near-word residual, nor on other odd words outside p0 pin branch. It is the exact pinned odd-chart minimization objective.

Given any source truth assignment with f unsatisfied clauses, choose the one-selector witnesses as above, extend to pinned odd physical word weight N/3+2f. For a LEGAL near output remove any 2f selected physical materials, obtaining W=N/3. Each removal toggles exactly three actual row parities, starting from all odd, so final native complement parity residual D≤6f, checked on all physical rows. Trimming may violate filler/subdivision exactness and p pins; allowed for near legal output, do not report it as an exact pinned chart word. If f=0, no trim and exact. Under a separately verified same-type lift of factor L, repeat assignment/trim witness, physical D≤6fL, scaled N and W, repair preserving row types. This is the specific direct split/zero-filler compiler bound; other RAL construction may have e.g. C3 D=12fL and must use its own proven accounting, not conflated.

## 5. Scope

All row-by-row formulas derive from actual Petrank truth-setting/selector/garbage incidence, not assumptions on unknown target or generic source. No new source stock rerun. Known compiler exact correspondence reaffirmed; new structural content is all-target affine synchronization, exact n_occ+2q dimension, explicit selector objective elimination and pinned physical odd-weight formula with legal trim caveat. No generic small n_occ, no polynomial MAXSAT solver, no arbitrary fixedgap NO or NP inclusion.
