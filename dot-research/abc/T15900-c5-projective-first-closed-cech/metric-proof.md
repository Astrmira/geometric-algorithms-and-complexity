# Real projective space at its first closed intrinsic Čech metric threshold

Status: exact theorem, internal proof audit passed. Distinct from the ABSTRACT Čech theorem in the companion packet (which has continuum 2-sphere summands). Use the unit angular metric on RP^n=S^n/{±1}, diameter π/2.

## The theorem

For n>=1 let X_≤ be the actual finite-support Wasserstein metric Čech thickening of RP^n using CLOSED intrinsic balls of radius π/4, and let X be its all-probability completion. Then the canonical inclusions
   B_2(RP^n) ↪ X_≤ ↪ X
are homotopy equivalences, where B_2(T) denotes the space of probability measures on T with at most two support points, with its measure topology. For every 0≤r<π/4 the corresponding closed metric thickening is homotopy equivalent to RP^n by the same method with B_1. In particular this is the exact first closed threshold, with the n=1 result recovering the already proved circle S³ phase (RP^1 has circumference π).

All support conditions are actual projective metric balls. This result does not identify the infinite abstract weak CW nerve.

## 1. Geometry of every witness intersection

Write RP^n as lines [p] with unit p∈R^{n+1} and metric d([p],[q])=arccos|p·q|. For a nonempty finite or compact support A⊂RP^n let
 W(A)={ [u] : |u·p|≥1/sqrt(2) for every [p]∈A }.
Suppose nonempty. Choose one witness unit u and orient each line uniquely by its unit lift p with p·u≥1/sqrt(2). Every two oriented lifts have p·q≥0, because they lie in the angular π/4 cap about u and their angular distance is at most π/2.

If some distinct oriented pair p,q is orthogonal, the inequalities on u give both coordinates u·p,u·q≥1/sqrt(2); by squared norm they are equalities and u=(p+q)/sqrt(2). Any further line r orthogonal to p would have
 |u·r|=|q·r|/sqrt(2)≥1/sqrt(2),
forcing [r]=[q], because all vectors unit. The same for q. Thus if A has at least three distinct lines, for any two lines their nonorthogonality graph has paths joining them: if they are orthogonal, every third distinct line is nonorthogonal to both. If there is no orthogonal pair the graph is complete. In all cases except the stock consisting of exactly two orthogonal lines (and the trivial singleton handled directly), this positive-dot graph is connected, even for infinite A.

Any other witness determines orientations on all lines with pairwise nonnegative lifted dot products. Along a positive-dot edge, signs relative to the chosen original lift must agree, because switching exactly one of the signs would make the dot product negative. Since graph connected, the relative sign is globally constant. Therefore all possible witnesses, modulo their overall antipodal sign, correspond exactly to the spherical intersection
 {v∈S^n: v·p≥1/sqrt(2) for every one of the original oriented lifts p}.
This lies in a strict hemisphere (fix any one p), is a nonempty spherical convex cone-cap intersection: normalized affine interpolation preserves each lower bound because numerator is at least 1/sqrt(2) and norm≤1. It is homeomorphic to W(A) via the projective projection (unique lift with positive dot on a designated p; compact-to-Hausdorff bijection). Hence W(A) is contractible and locally contractible (it has arbitrarily small spherical convex contractions, or use the projective chart in the strict hemisphere). For a singleton the same argument is just a cap.

In the exactly two orthogonal lines case, the same norm equality forces the witness set to be exactly the two projective lines [p+q],[p−q]. They are distinct and both valid. Thus EVERY nonempty W(A) is contractible (one component) or exactly two points, with the latter only for the specified pair.

Any two projective lines admit a common radius-π/4 witness: take sign lifts with p·q≥0 and their normalized sum; its dot with each is sqrt((1+p·q)/2)≥1/sqrt(2). At smaller radii r<π/4, measured by cos r>1/sqrt(2), the oriented lifts of every witnessed support have pairwise dot strictly positive (distance angle≤2r<π/2), so the same argument gives contractible W(A) for all nonempty witnesses, without the two-point exception. Every singleton still admits a witness.

## 2. Double-measure incidence

For a compact space T, B_N(T) means measures with at most N atoms. Fix N≥2 and X_N⊂B_N(RP^n) the closed π/4 admissible measures. Define
 Z_{2,N}={(μ,ν)∈B_N(RP^n)×B_2(RP^n) :
      every pair p∈supp μ,u∈supp ν has d(p,u)≤π/4}.
Then
      X_N ← Z_{2,N} → B_2(RP^n)
are both surjective: every admissible μ has a witness, and every ≤2 support admits a witness by §1. Their exact fibers are B_2(W(supp μ)) and B_N(W(supp ν)). By §1 each W is contractible or two points; in the first case a continuous contraction of W induces one on B_j(W) by pushforward (does not increase support count), and in the second j≥2 gives the full interval of weights. Thus every fiber is contractible.

The spaces and maps are compact semialgebraic in finite-moment coordinates: embed RP^n into symmetric matrices by p↦pp^T, a compact semialgebraic set of unit-trace rank-one PSD matrices. Distance condition π/4 is tr(P_p P_u)≥1/2. B_N via weights and projector points embeds by polynomial moments through degree max(2,2N−1) (a product of linear interpolating factors isolates each of at most 2N union-support points). Existence of a witness and pairwise support implications at nonzero weights are finite polynomial conditions; Tarski–Seidenberg gives compact semialgebraic images; fibers are compact semialgebraic as well, hence locally contractible, including degenerate cases. Smale's proper-map theorem for homotopy, followed by Whitehead for the finite CW type of these spaces, gives homotopy equivalences of both maps. All spaces path connected: X_N can contract each individual measure to a vertex inside its original witnessed cap by normalized lift interpolation, B_2 is path connected, and the compact incidence has connected fibers onto the connected target; local path connectedness makes it path connected. Thus Smale conditions are met directly.

For N'≥N≥2, the incidence maps commute with the corresponding inclusions and identity of B_2, so all X_N→X_N' are homotopy equivalences by two-out-of-three. At N=2, X_2=B_2(RP^n), proving in particular the **canonical inclusions** B_2→X_N are homotopy equivalences. For r<π/4 we use B_1 on the right and N≥1; all fibers are contractible by the strict variant of §1, so exactly the same statement holds with B_1(RP^n)≅RP^n.

## 3. Geometry-preserving finite-atom approximation

To pass to unbounded finite support and the completed space we need a genuinely continuous approximation that preserves every witness, not a compactness assumption on Wasserstein realization.

Choose finitely many very small projective chart balls U_j of radii <π/4, with continuous lifts p_j(x) to unit vectors oriented toward a fixed chart center, and a continuous nonnegative partition of unity φ_j with compactly supported functions in those charts. Any two such chart lifts have dot product strictly positive (angle<π/2). For μ with arbitrary support define λ_j=∫φ_j dμ and b_j=∫φ_j(x)p_j(x)dμ. If λ_j>0 then b_j≠0 because its chart-center dot product has a fixed positive lower ratio to λ_j. Replace each bin by λ_j δ_{[b_j]}, obtaining A(μ) with ≤M atoms (take M≥2). It is continuous by weak integration of the continuous supported lift functions, and terms with λ_j→0 disappear continuously.

For ANY actual witnessing [u] of μ at radiusπ/4, choose one sign of u. Among those support points having positive bin weight, all chart lifts have |u·p|≥1/sqrt(2), and their signs relative u are all the same: if one p has positive and another q negative dot, p and −q both lie inside the angular π/4 cap about u, so p·(−q)≥0, contradicting strict positive chart dot p·q. Thus each bin's normalized mean retains absolute dot≥1/sqrt(2) with u, since numerator magnitude≥λ_j/sqrt(2) and ||b_j||≤λ_j. Therefore EVERY original witness [u] remains a witness for all output atoms. The same proof at r<π/4 uses cos r instead.

The interpolation (1−t)μ+tA(μ) preserves every original cap, so gives a homotopy to bounded support on both the finite-support and completed spaces. On input with ≤M atoms it stays within ≤2M atoms. Since X_M→X_{2M} is a homotopy equivalence by §2, the restricted map A on X_M is homotopic to identity (apply the inclusion's homotopy inverse to that bounded-support interpolation). Thus inclusion X_M into the full metric version, finite or completed, is a homotopy equivalence. Combined with B_2=X_2→X_M, this gives the asserted canonical inclusions. For smaller radii use M≥1 and B_1 instead.

The all-measure space is compact closed: actual witness incidence is closed by integration of the continuous negative part of tr(P_pP_u)−1/2, and projection from compact RP^n is closed. Every supported measure is approximable by finite ones in its same witnessing cap. Hence it is the actual Wasserstein completion, and its finite-support inclusion is a homotopy equivalence by the preceding argument.

## 4. Literature boundary

Mark T. Heim, *Metric thickenings and group actions*, MSc thesis 2020, primary institutional PDF https://api.mountainscholar.org/server/api/core/bitstreams/7d984ed2-45ec-4ff2-834d-afb9b41ba9ca/content , institutional record https://mountainscholar.org/items/9aa5fd8a-3d6b-42ec-9aba-58d8695f59c4 .
- Its §5 concerns the prior **Rips** first critical radius 1/6 in the convention where sphere circumference1 (projective great circle circumference1/2). Its conjecture 5.2.3 and Question5.2.4 are Rips larger scales, not our Čech claim.
- Its Question 6.0.1, printed p35, PDF P41, explicitly asks ABSTRACT Čech RP^n types at larger scales r after known r<1/8, using true ball radius not twice. Our companion abstract proof answers the first closed endpoint r=1/8 (angular π/4); this current metric result is a separate related result, not itself an answer to that abstract question.
- Focused search located Heim's prior small-radius quotient/Cech and critical Rips work, not a prior exact closed critical metric Čech B_2(RP^n) theorem. No exhaustive priority claim. The mathematical topology of barycenter spaces B_k is classical; our claim is the actual metric thickening equivalence, not novelty of B_2 itself.

No claim about free H(16,3), larger projective radii, or full complex/quaternionic projective analogues.
