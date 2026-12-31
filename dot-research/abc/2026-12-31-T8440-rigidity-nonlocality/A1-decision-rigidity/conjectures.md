# A1 conjecture: intrinsic finite-scale margin-rigidity precision law

This is deliberately a **conjecture** about actual nonlinear nearest-neighbor decision geometry, not about the already-proved linear interface norm or its known L1 volume-ratio theorem. Its purpose is to connect query-relative margins, exact graph/partition rigidity, and the information size of approximate indices.

## Setting and conjecture

Let P be a labeled generic full-dimensional simplicial unit-vector stock in dimension d≥3, n vertices, with uniform full-sphere query distribution. Let l=min_{i≠j}||p_i−p_j||, R/l≤1/(32 sqrt(d)), and use the actual product-sphere tangent chart

    V = ⊕_i p_i^⊥,  m=n(d−1),
    D = {v∈V: ||v||₂ ≤ R/2},
    P(v)_i = (p_i+v_i)/||p_i+v_i||.

Every table in this chart is a true nearby normalized stock, and the base-relative displacement is at most R. Define actual decision distortion d(v,w)=Pr_q[NN_{P(v)}(q)≠NN_{P(w)}(q)]. Let B_opt(δ) be the optimal maximum code bits to represent every v∈D with actual decision error ≤δ, allowing arbitrary shared decoder/index logic and arbitrary codewords, as in the accompanying exact rigidity theorem. This is an information model on a family of unknown-to-the-decoder data stocks, not a claim about compressing a known single hard-coded stock.

Let M_R(P) be the base multiway margin probability

    M_R(P) = Pr[base top score − base third-highest score ≤64 R/l].

The finite-scale theorem already gives an L1 norm/seminorm of **exact nonlinear edge tilts** on thick exposed interfaces, with

    (1/4) L_R(P(v),P(w)) ≤ d(v,w) ≤ 2 L_R(P(v),P(w)) + M_R(P).

Its effective linear span rank r_R may be much larger than intrinsic parameter dimension m because many edge features depend nonlinearly on the same coordinates. Applying the known Ball L1 volume ratio theorem now gives an ellipsoidal code in that lifted tilt feature space with overhead O(r_R) bits at distortion a constant factor times δ when δ≥M_R. It does NOT establish overhead O(m) or one precision ellipsoid in original tangent coordinates.

**Conjecture (intrinsic finite-scale ellipsoid law).** There are universal constants A,K such that whenever δ≥M_R(P) (and 0<δ<1), there is a centered positive-definite ellipsoid E in the original m-dimensional tangent coordinate space V with:

1. Uniform safety: if v,w∈D and v−w∈E, then d(v,w)≤Aδ.
2. Near-optimal information size: the logarithm base two of the minimum number of translates of E, with representative centers in D, covering D is at most B_opt(δ)+K m.

Thus at every resolved two-way margin scale, one globally shared optimally rotated real-precision model should be within O(m) bits of the best arbitrary nonlinear ANN code, independently of active Delaunay degree, number of pair interfaces, dynamic range of thin margins, and the conditioning of the local rigidity operator. The ellipsoid can depend on P,R,δ; it is not required to be the same at all precision budgets.

For interpretation, if E has Euclidean semiaxes a_1,...,a_m, covering the tangent Euclidean ball is, up to O(m) additive bits, the spectral budget Σ_j log_+(R/a_j). (Lower bound by volume projection onto axes smaller than the domain radius; upper via maximal separated packing and Minkowski-sum containment in an ellipsoid with axes a_j+R times an absolute factor.) The conjecture says this actual nonlinear anisotropic bit budget is sufficient and essentially necessary even when some features are very soft, rather than just in the δ→0 smooth fixed-stock limit.

**Bolder separate extension.** Below the multiway margin threshold δ<M_R(P), allow an atlas of at most exp(O(m)) convex parameter regions, each with a safe local precision ellipsoid, and pay the chart ID in the bit budget. Conjecture the same O(m) additive gap and constant distortion factor remain possible at every δ. This extension would say multiway near-tie changes may require multiple precision geometries but cannot create an information-dimension premium beyond the intrinsic stock parameter count. It is stronger than and not a consequence of the first conjecture.

## Why it is deep / how it can fail

The preceding exact results divide the problem into real phenomena rather than purely computational implementation: generic normalized d≥3 stocks have no exact decision-preserving geometric modes; even cyclic planar stocks and coordinate boxes have true moduli; weak exposed margins can still make some *approximate* modes cheap. The thick-interface formula identifies the query region where pairwise edge directions genuinely determine decisions and the complementary multiway margin region where that explanation breaks.

The known convexity of the linearized L1 rigidity norm and its bounded volume ratio are insufficient to settle this new conjecture. The exact tilt feature map is nonlinear, can have very high linear span in edge space, and its condition can vary strongly over the small original-coordinate chart. Different near-degenerate interfaces may become sensitive in different parameter neighborhoods. A single uniform original-coordinate ellipsoid must accommodate all such switching directions, while an arbitrary nonlinear codebook could exploit their locality. A genuine counterexample would need an actual normalized stock family where this nonlinear switching leads to a superlinear (in m) bit advantage over every uniformly safe ellipsoid at a distortion above the stated real multiway margin mass; not merely a badly chosen coordinate frame, a soft singular value, or a synthetic comparison graph. The atlas variant would need a more profound proliferation of qualitatively incompatible precision geometries to be false.

If true, this identifies a basic finite-scale principle for index design: after separating the query's real multiway ambiguity, the maximal benefit of elaborate nonlinear geometric encodings is bounded by intrinsic dimension, and the substantive optimization is choosing an anisotropic precision ellipsoid from query-relative margins and rigidity. If false, the countermechanism would reveal an irreducible nonlinear information geometry of approximate nearest-neighbor indices not captured by ordinary covariance/bit allocation or by the number of graph edges. Both outcomes would be meaningful.

No proof or supporting empirical claim is made for either conjecture. The associated exact rigidity, local entropy and nonlinear thick-interface bracket are already proved in the neighboring proof packet, but the leap from r_R to m and from edge-tilt to original-coordinate precision is precisely the new unknown.
