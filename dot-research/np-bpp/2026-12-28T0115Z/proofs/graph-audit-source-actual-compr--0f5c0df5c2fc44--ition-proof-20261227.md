# Exact directional parity cut loss and low-slack clause acquisition

For a supplied graphic compressed-menu parity query, retain the exact original signed flow instance with integer divergence d, ordinary arc capacities U_e>=1, doubled capacities even (also write U_e for their original capacity). Ignore parity and obtain any integral feasible F0 by ordinary bounded flow. If none exists, exact NO. Let c(X)=sum_{out X} U_e-d(X) be the actual outward residual capacity at F0, including ordinary and doubled residual arcs. It is a nonnegative integer for every cut.

## 1. Exact cut losses on ordinary parity

Use the complete actual GF2 ordinary parity chart p in {0,1}^ordinary with B_O p=d mod2. Scale ordinary x_e=2y_e+p_e and doubled x_e=2q_e. The scaled ordinary upper is floor((U_e-p_e)/2), doubled upper U_e/2. RHS is (d-B_O p)/2. The integral bounded network flow criterion is exactly all outward cuts, with lower bound zero and total divergence zero. Multiply each cut capacity inequality by 2 and move the B_O p contribution. For outgoing ordinary e, 2 floor((U_e-p_e)/2)+p_e = U_e - ((U_e-p_e) mod2). For incoming ordinary e the RHS correction contributes -p_e. Consequently the EXACT feasibility criterion for a given p is

    L_X(p) = sum_{ordinary e out X} [p_e XOR (U_e mod2)]
             + sum_{ordinary e in X} p_e <= c(X)       for every X.

In particular L_X(p) is nonnegative integer. Its parity equals c(X) modulo2, since B_O p=d mod2 and all doubled capacities even. This equivalence uses actual full divergence and every original capacity; checking an incomplete cut bank is only necessary.

## 2. Mechanically acquire all low-slack constraints without listing cuts

Fix integer k>=0. For each ordinary edge e=(u,v), introduce TWO oriented potential loss terms:
- outgoing term with ordered endpoints (u,v) and literal p_e XOR (U_e mod2);
- incoming term with ordered endpoints (v,u) and literal p_e.

The term is counted exactly if its first endpoint lies in X, second outside X, and its bit literal is 1. Loops can never cross. Parallel arc IDs remain distinct. No term is counted twice in the same cut.

For every set P of s distinct oriented terms, 1<=s<=k+1, collect its required first endpoints A inside and second endpoints D outside. If A∩D nonempty this pattern cannot occur in one cut, so skip. Otherwise compute a directed mincut in the true unconstrained residual graph of F0, forcing all A inside and all D outside. Equivalently attach super-source to A and D to super-sink with capacity M>sum all actual residual capacities; no minimum feasible forced separating cut uses any forcing arc. The result c_P is exactly the minimum original c(X) over cuts containing those oriented terms as crossing arcs. All capacities and endpoint IDs are actual; integer binary encoding is preserved.

If c_P<s, add the clause forbidding the simultaneous truth of ALL s specified loss literals. This clause is necessary for every true feasible p: one witness cut counts at least s and has smaller slack. If the literals contradict one another already, the clause is a harmless tautology; otherwise substitute actual affine GF2 readouts or retain p variables and their original incidence parity equations. No source labels required.

The resulting bank is EXACTLY equivalent to every original cut inequality whose c(X)<=k, in the sense of identical satisfying parity profiles:
- If a parity profile violates a low-slack cut X, choose s=c(X)+1<=k+1 of its actually true crossing terms. Their forced minimum c_P<=c(X)<s, so the clause was generated and is violated.
- If a clause is violated, its witness minimum cut has c_P<s<=k+1, hence c_P<=k, and at least s true loss terms. That is an actual low-slack cut violation.

This gives O((2m)^(k+1)) ordinary integral mincut computations, where m is number of actual ordinary arcs; fixed k polynomial, logarithmic k quasipolynomial. For k=0 all constraints are unary (forced parity), for k=1 unary/binary clauses. This is a verified necessary closure on the actual parity chart, not a general tractability theorem: GF2 constraints combined with binary clauses can still be hard, and cuts of greater slack may obstruct the final flow.

## 3. Exact sufficiency with separately certified higher cut bank

If a supplied structural certificate proves every cut of slack>k automatically satisfies the loss inequality for every retained parity profile, the low-slack bank plus original GF2 equations is sufficient. In particular, if that affine chart has each p_e a constant or one signed independent phase bit (for example an ordinary edge-disjoint simple cycle basis), then k=1 gives an ordinary 2SAT instance. Every satisfying phase profile is verified by an actual scaled flow and exact original backfill. If higher cut sufficiency is not certified, even a satisfying 2SAT word is only a candidate; scaled flow failure is not original NO.

An elementary nontrivial way to certify a cut bank is exact directed cut decomposition: if every cut X has a supplied decomposition into cuts X_i whose outward residual arcs partition the outward residual arcs of X (with the same directions), and every oriented original crossing ordinary term of X appears in at least one X_i, then c(X)=sum c(X_i), L_X(p)<=sum L_Xi(p) by nonnegative loss terms. Thus all inequalities on those component cuts imply the original. For example, when the full residual graph has only forward edges of a directed simple cycle, all ordinary crossing endpoints are along that cycle and every cut decomposes into its distinct selected vertex intervals; outward residual arcs partition and all oriented crossing terms are preserved. This particular graph shape has low intrinsic width, no runtime novelty claimed.

The cut-clause acquisition itself does not require that shape, any cutoff certificate, or a bound on the number of low-slack cuts. It represents all such cuts via a polynomial number of forced mincuts when k constant. No claim that general high-slack constraints are redundant or that arbitrary native charts admit the supplied graphic form.
