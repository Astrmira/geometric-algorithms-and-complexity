# Arbitrary one-point extension saturation of the explicit 32-label no-seven opposite-gate stock

**Theorem.** The explicit abstract uniform acyclic rank-three no-seven opposite-gate 32-label sign table χ in stock.json admits **no** uniform acyclic rank-three extension by a 33rd label retaining its entire old sign table, six hull vertices, opposite H0,H3 gates separating every interior pair, and absence of an abstract convex seven. The new label is otherwise unrestricted: it need not be a lexicographic clone, belong to an old family, have any prescribed relation to another inner point, have an extendible physical realization, or respect the earlier blowup structure. Therefore no larger table in this same six-hull opposite-gate no-seven class can contain this precise 32-label restriction. This is a saturation theorem for a particular explicit abstract stock, not a universal ES(7) upper bound or an actual whole-stock realization.

The lower stock is the preceding independently certified 32-label nonstretchable table: the original 15-label restriction has a strict-product GP nonrealizability certificate, and the nine actual whole-family deletion stocks are genuinely integer Euclidean realizations. Its full uniform rank-three/acyclic signs, six hull and opposite-gate signs, and no abstract convex seven are independently rebuilt by clone_verify.py. The present upper theorem uses none of its nine-family assumptions.

## 1. Unrestricted new signs

Use x=32 as the new label and introduce an independent Boolean sign variable σᵢⱼ for every old pair i<j (496 variables). This is χ(i,j,x), with all other argument orders determined by alternation. All old signs χ(i,j,k) are fixed literally to stock.json. No new-label sign is predefined except genuine hull and gate requirements.

Since the old hull edges must stay strict supports, impose χ(H_h,H_{h+1 mod6},x)=+ for all h. Every old inner point i must have its pair with x separating H0,H3. Hence impose σ_{0i}=−σ_{3i} for every old inner i. This forces the genuine opposite-gate requirement in both possible insertion orders; we do not fix the new H0 angular rank. No family membership or clone inequality appears anywhere in the input formula.

## 2. Actual abstract rank-three and acyclicity conditions

For every four-subset involving x, its alternating four-circuit signs must not all agree. For every five-subset involving x, and every pivot a in it, write the remaining labels b,c,d,e in increasing order. The three uniform rank-three GP term signs

    χ(a,b,c)χ(a,d,e),
    −χ(a,b,d)χ(a,c,e),
    χ(a,b,e)χ(a,c,d)

must not all agree. Conditions on old-only subsets are already satisfied by the fixed old sign table. These are necessary abstract chirotope and acyclicity conditions for any proposed extension; no metric constraints or realization assumption are added.

Represent every determinant sign by its fixed ±1 value or by a signed Boolean literal. Equality of products is a parity condition on the symmetric difference of their variable sets, with its exact sign multiplier. For each prohibited all-equal condition, normalize by canceling a common expression and remove duplicate or contradictory expressions. Then enumerate every truth assignment of its finitely many involved variables, adding a clause precisely for each assignment that makes all original expressions agree. Duplicate clauses are harmlessly deduplicated. This produces 868,000 distinct necessary Boolean clauses, all rederived by the independent generator from the original table.

## 3. Exact arbitrary convex-seven exclusion

In a uniform acyclic rank-three table, a set is convex-position iff no four of its labels have one point in the oriented triangle of the other three. This follows from the minimal signed-circuit criterion for convexity at rank three. The four-point signed test used throughout is

    d in triangle abc iff χ(a,b,c)=χ(a,b,d)=χ(b,c,d)=χ(c,a,d).

For each triple of old labels a<b<c, define one auxiliary variable N_abc saying that the four labels a,b,c,x are not convex-position. Its truth value is determined exactly by the fixed old χ(a,b,c) and the three arbitrary new signs σ_ab,σ_ac,σ_bc. All eight Boolean possibilities are explicitly evaluated by the preceding triangle test, giving the exact auxiliary definition even for syntactically invalid sign assignments.

Any convex seven introduced by x would retain six old labels in convex position (convexity is hereditary). The independent old four-subset recursion enumerates all 14,784 such old convex-six subsets. For each one, impose that at least one old triple it contains has N_abc true. This precisely forbids the proposed seven (all its old-only four-subsets are already convex). All old-only heptagons are absent by the independent input proof.

Thus every valid arbitrary 33-label opposite-gate no-seven extension satisfies the compiled formula. It contains 5,456 variables and 922,522 clauses. Its full deterministic byte length is 22,559,428 and SHA256 is e078f6772cc4bbb1d5ddfd980cc04f877da385f4995d4167a02b2282947db3ac.

## 4. Exact unsatisfiability certificate

CaDiCaL generated a complete propositional refutation of this formula. The raw proof has 77,233 records and 1,777,057 bytes. It is stored in two deterministic gzip-compressed parts totaling 379,290 bytes; all part and concatenated compressed and decompressed hashes are recorded in proof-manifest.json. The independent native checker, distinct from the SAT solver, confirms every one of the 26,341 nondeletion additions by reverse unit propagation, with zero RAT-only steps and 50,892 deletion records. It derives the empty clause. There is no solver dependency in the verification.

Run `python check.py` to independently validate the entire old abstract/actual-deletion proof, rebuild the complete byte-identical CNF from the frozen signs using standard-library Python, compile the included C++17 checker, and replay the frozen certificate. If the input was already independently verified, `python check.py --skip-input` verifies the unrestricted extension certificate. No predecessor scratch paths, external data, network access, numerical optimization, or SAT solver are required. The old stock proof is repeated here for self-containment; its earlier manifest SHA256 is c6330f680e970155c9e7e34926e64575446235aa6d7f5c14ab5e35c50fadc244. Since the direct formula is unsatisfiable, no such 33rd-point extension exists. Any larger extension would give a forbidden 33-label restriction by keeping the 32 old labels and one new label.
