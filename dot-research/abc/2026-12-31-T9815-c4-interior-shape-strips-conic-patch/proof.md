# Actual interior SPD strips and an exact conic-patch obstruction for oval palettes

## Scope

Retain the model and hypotheses of c4_positive_curvature_oval_power_final/proof.md: Γ a C³ strictly positively curved oval, arbitrary positive comparable arclength probability density, free SPD shapes, strict exact pair selectors. These results concern the physical C4 pair palette E(P), not all of C4.

A. **Actual uniformly thick parameter direction:** for any fixed two separated compact macro-arcs of Γ there are constants a>0, c>0 such that every pair p,q from them has the following entire strip segment of physically feasible SPD shapes when their four adjacent arclength gaps are specified. Work in orthonormal chord coordinates e,n, trace normalize Q, put Q11=t, Q22=1−t, Q12=(F−s(p,q)t)/2 where s is the sum of endpoint tangent ratios from the earlier base theorem and F=F_Q(p,q). For every fixed t∈[a,2a], all shapes with

    −c min{a,g_(q,+)+g_(p,−)} < F <
        c min{a,g_(p,+)+g_(q,−)}

are actual strict pair selectors (with request-specific center/radius). The shapes form a fixed-length affine strip segment **in the interior of the SPD shape disk** (away from singular shapes uniformly), not merely the previous one-dimensional near-rank-one directions. A necessary strip |F|≤C h when all four gaps≤h was proved earlier. Thus for separated narrow-gap pairs with comparable gaps ~h these are uniformly comparable sufficient and necessary *two-dimensional physical strip* descriptions.

B. **Any open conic patch forces the full n^(6/5) order:** if Γ contains a nonempty open subarc of an ellipse, for iid sample P_n under the comparable density law,

    E(P_n)≥c n^(6/5) with probability tending to one,
    E[E(P_n)^u]=Θ_(Γ,μ,u)(n^(6u/5)) for every fixed u>0.

The universal upper was already proved for all Γ; the new lower holds even if the rest of the oval is strongly nonelliptic. Therefore a universal logarithmic-factor improvement for all nonelliptic C³ ovals is false. No global "all nonellipses" log-upper claim can survive conic patches.

## 1. Uniform sufficient interior strips

Use the exact criterion of base proof §1. Let p=(−L/2,0), q=(L/2,0) in chord coordinates, with L≥L_0>0 uniformly for the separated arcs. For every physical outsider w=(x,y), y≠0, assign w as before to its closer endpoint e=(e_x,0) along its own arc side, with arclength distance ℓ. The base geometry gives

    |y|≥c_0 L ℓ,    |x−e_x|≤ℓ,
    |R(w)−R_e^0|≤C_0 ℓ/L,
    R(w)=(x²−L²/4)/y,

where R_e^0 is the common both-side endpoint limit. Uniformity in short distances and both arcs is included in that theorem. The trace-normalized exact D criterion is

    D_Q(w)=−Q22 y−2Q12 x−Q11 R(w)
          = B_e(Q)−Q22 y+error,
    B_e(Q)=−2Q12 e_x−Q11 R_e^0,

with |error|≤2|Q12|ℓ + C_0 Q11 ℓ/L. The only need for L≥L_0 is to make the following perturbation constants uniform.

The chord separation makes the tangent denominators in s(p,q) uniformly nonzero, hence |s| uniformly bounded. Choose fixed a sufficiently small and use t∈[a,2a], |F|≤a (we can later reduce the upper coefficient c≤1). Then

    Q11=t, Q22=1−t, Q12=(F−s t)/2,

so Q11≥a, Q22≥1/2 and |Q12|≤C_1 a. The determinant is at least a(1−2a)−C_1² a², bounded below by a/2 for smaller a; Q is SPD and its smallest eigenvalue is uniformly positive (trace one). The error term in D is at most C_2 a ℓ, which by L≥L_0 and |y|≥c_0 L ℓ is ≤|y|/4 for sufficiently small a. Since Q22≥1/2, upper-side points assigned to e have

    D_Q(w)≤B_e−|y|/4, 

and lower-side points have D_Q(w)≥B_e+|y|/4. Bound |y| further by c_0 L times the corresponding adjacent gap on that side; any assigned outsider has ℓ at least that gap, even when the selected point at the other endpoint is itself the next stock point on that side (then there is no such outsider constraint).

The same-endpoint upper/lower comparisons are strict. The cross-endpoint baseline difference is exactly

    B_p−B_q=L(2Q12+s Q11)=L F.

Thus when F<c'(g_(p,+)+g_(q,−)) the upper-near-p / lower-near-q comparison is strict, and the reverse cross comparison holds when −F<c'(g_(q,+)+g_(p,−)). Choosing c≤min(1,c') yields exactly the stated asymmetric interval, including cases when a side is absent (absent constraints can only help). The equal-boundary criterion guarantees request-specific affine coefficients; shifting the constant down slightly makes both selected points strictly inside. Hence this is actual physical SPD feasibility uniformly on the entire independent interval t∈[a,2a].

In the fixed global trace-one matrix coordinates, rotation into the chord frame is a uniformly invertible orthogonal coordinate change on traceless symmetric matrices, and the map (t,F)→(Q11,Q12) has uniformly bounded determinant (1/2), with bounded |s|. Therefore the described family is genuinely a parallelogram strip of length Θ(1) and transverse thickness comparable to the positive gap sums (for small gaps), at fixed distance from the PSD boundary. Pairwise variation changes its orientation/position in the 2D shape plane. We do not assert any independence of strips from a sampled stock, nor a log-saving hitting set. Closed form the pair shape family is enough to justify a geometric strip-cover approach physically.

## 2. Partial ellipse arcs yield full n^(6/5) lower

Let J be an open subarc where Γ agrees with some ellipse. Choose two short disjoint separated closed subarcs J_1,J_2 within J of positive arclength, away from endpoints. Remove all sample points outside J (or retain just those in these two arcs); pair-palette inclusion monotonicity means the cost of the full original stock is at least the retained cost. Affinely transform the ellipse to a unit circle, also transforming the retained stock. An invertible affine transform carries SPD shapes to SPD shapes by an invertible congruence, and strict pair predicates in both directions, so the palette cost is exactly preserved. The retained angular intensity density on J_1,J_2 is bounded above and below by positive constants because the original arclength density is comparable and the fixed ellipse-to-circle reparameterization is a smooth bi-Lipschitz angular map on these compact arcs.

Poissonize at total original intensity n/2. Split the unit-circle angular turns into M=ceil(n^(6/5)) cells of width h=1/M; retain only consecutive cell blocks wholly within each of the two separated arcs. Choose two equal-length blocks of m=Θ(M) cells inside them (possible by shrinking to shorter fixed subarcs). An active cell means it contains at least three actual retained stock points. The indicators on distinct cells are independent, with probabilities between c M^(-1/2) and C M^(-1/2) by the Poisson third-count formula and the density comparability. In each active cell choose the middle point of any three such actual points. Its two nearest gaps in the retained circle order have sum at most h. Two representatives from distinct cells are nonadjacent in the retained stock, including across the large empty complementary arc: the chosen guards ensure another point between them in both circular directions. Their genuine doubled-axis feasible window from the physical circular characterization has width≤h and is contained in a fixed O(h) neighborhood of (i+j)h mod1, where i,j are the cell indices. This holds for all actual SPD choices by the circular criterion, including free eccentricity; the round case cannot evade the nonadjacent restriction.

Consider the integer sums of indices from the two chosen m-cell blocks, lifted to the line (choose short enough arcs to keep their sum spread <1; reduction mod M then introduces no duplicate sums in the chosen interval). There is a central interval of Θ(M) sums with Θ(M) index-pair representations (sum of two length-m integer intervals has its standard triangular counting profile; retain sums with ≥m/2 representations). For each such sum s, the corresponding pairs (i,j) have disjoint indices within each block, since j=s−i and each representation uses one cell in each block. Hence the events both cells active are independent for the different representations of that fixed s, and

    Pr(s is hit by an active pair)≥1−(1−c²/M)^(c' M)≥c''>0.

Let U count the hit sums in the selected interval. Then EU≥c M. To lower concentrate U apply Efron–Stein to the independent Bernoulli active indicators. Replacing one indicator changes U only through pairs using that cell, hence change magnitude bounded by |B_i−B_i'| times the number K_other of active cells in the opposite block. The latter is independent of B_i,B_i' and has second moment O(M), since there are O(M) indicators of probability O(M^-1/2). Also E|B_i−B_i'|²≤C M^-1/2. Summing O(M) such terms gives Var(U)=O(M^(3/2)). Thus with probability tending to one U≥cM.

Keep greedily a constant fraction of these hit sums whose cyclic distances exceed a sufficiently large fixed integer (the fixed O(h) containing-window constant). Their actual physical pair windows are strictly pairwise disjoint. Every shared SPD shape has a single axis parameter and can hit at most one, so E(retained transformed Poisson stock)≥cM with high probability. Couple total Poisson count n/2 to fixed iid n as in the prior circle proof and use inclusion monotonicity; the Poisson count exceeds n with vanishing probability. This proves the full-oval palette lower. Its positive-moment lower follows from the high-probability bound, and the universal all-moment upper in the base theorem proves Θ(n^(6u/5)).

## Consequence and physical research direction (conjectural)

A blanket "nonellipse implies logarithmic saving" is disproved by the conic-patch theorem even if a curve is nowhere globally an ellipse. A stronger, natural unresolved phase conjecture is that analytic strictly positive-curvature ovals exhibit a dichotomy: conics have typical Θ(n^(6/5)), while real-analytic nonconics (no exact elliptic subarc) have typical Θ(n^(6/5) log log n/log n). The latter lower is already established (even for all nonelliptic C³ ovals); the upper is entirely open. This hypothesis predicts a genuine benefit of the second matrix parameter on nonconics: the rare-pair strip arrangement has many high-occupancy intersections and may admit near-efficient hypergraph hitting, unlike the one-dimensional exact conic arc constraints. The new sufficient strip segment demonstrates that generic strip intersections could correspond to actual ellipse selectors, not a relaxation artifact.

Genuine dangers to this conjecture remain: dependence of the Θ(M) rare pair strips from just Θ(sqrt M) active sites per arc, degenerate or nearly conic macropair families, variable/asymmetric gap widths, nearby chords, and the need to cover all shape scales rather than only a single rare scale. Nonanalytic ovals with exact or very flat near-conic patches may have different slowly varying factors. No generic strip-cover saving has been proved here.
