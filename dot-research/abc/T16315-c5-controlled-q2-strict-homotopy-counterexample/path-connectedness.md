# Strengthening the controlled-invariant Q2 counterexample: the two spaces are not homotopy equivalent at all

This is a supplement to proof.md in this packet. The preceding packet proved two finite measures in different finite-sublevel path components are joined in the full sublevel (failure of injectivity of the natural inclusion on π0). The printed question asks existence of any homotopy equivalence, so here we prove the entire all-Radon sublevel U_X is path connected, whereas its finite part has at least two path components.

Recall X⊂R is the compact space {0,4,1}∪{1+2^{−j}}, template measures μ_t and ε_t as in the main packet, and U_X is the union of all D-open balls of radius ε_t around μ_t under the common-isometric-embedding measured W∞ distance.

Take arbitrary ν∈U_X. Choose t and h<ε_t with a common embedding/coupling of μ_t to ν whose supremum transport distance is ≤h (increase h slightly above the chosen supremum). Pull the coupling support back to a compact relation R⊂X×X. For every two pairs (x,y),(x',y')∈R,

  ||x−x'|−|y−y'||≤2h.

The anchor argument of §2 of the main packet applies verbatim with the weak bound 2h<2ε_t≤1/8. It gives (0,0)∈R, so comparison to that pair yields |x−y|≤2h for every (x,y)∈R.

Enlarge the relation to R'=R∪Δ_X, where Δ_X is the entire diagonal of X. Its distortion is still at most 2h: this holds on R×R by the embedding/coupling bound; on R×Δ_X by the reverse triangle inequality

  ||x−z|−|y−z||≤|x−y|≤2h;

and on the two diagonal pairs it is zero. Choose h<h'<ε_t. Construct a common metric on two disjoint copies of X, with original same-copy metrics and cross distances

  d(a,b)=inf_{(x,y)∈R'} [ |a−x|+h'+|y−b| ].

The same triangle proof for distorted graph relations from §1 of the main packet works for this arbitrary relation: two cross edges use the distortion ≤2h<2h', and all single-cross inequalities follow from the infimum. The two copies embed isometrically, distinct cross points have distance≥h', and every pair in R' has cross distance≤h'. In particular both the original coupling of μ_t to ν and the diagonal coupling of μ_t to itself are realized with supremum distance ≤h'.

For any s∈[0,1], mix these two couplings with weights (1−s),s. The first marginal stays μ_t, the second is (1−s)ν+sμ_t. The coupling support is contained in R', which is closed. Hence its W∞ distance in this common embedding is ≤h'<ε_t and consequently D((1−s)ν+sμ_t,μ_t)<ε_t. The entire linear path stays in the same template ball U_X.

This proves that every ν∈U_X is joined in U_X to some μ_t. All μ_t are mutually joined by the continuous template path t↦μ_t, which lies in U_X. Therefore U_X is path connected. In contrast, the finite subspace fails path connectivity by §3 of the main packet (ν0 and μ1 cannot be joined). Since a homotopy equivalence induces a bijection of path components, no homotopy equivalence whatsoever is possible. This completes the negative answer to the arbitrary-controlled-invariant branch of the printed Q2, not merely its natural-inclusion version.
