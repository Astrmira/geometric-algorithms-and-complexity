# 323. Pure second-moment marked-incidence thinning and hereditary rich Delaunay-face criterion

This stronger actual-range thinning theorem removes the logarithmic-in-N concentration requirement, maximum-degree regularity, and pair-codegree assumptions of packets 318–319. It is based on weighted **incidence marks**, not deletion of labels from a geometric range. The geometric consequence substantially relaxes the necessary rich physical construction target. No unrestricted C1/C2/C3 problem is closed by this sufficient condition alone: a physical rich high-degree family with the stated degree energy must still be constructed.

## 1. Setup and statement

Let V be a finite labeled ground set, F a nonempty finite indexed bank of its subsets, with positive weights w_e. Repeated edges are allowed and their weights can also be combined. Sample independently with inclusion probabilities p_v∈[0,2/3]. Write

    P = Σ_v p_v >0,
    λ_e = Σ_{v∈e} p_v >0,
    λ_min = min_e λ_e,
    π_A = ∏_{v∈A}(1−p_v),
    w'_e = w_e/π_e,
    d_v = Σ_{e∋v} w_e,
    μ = Σ_e λ_e w_e = Σ_v p_v d_v,
    d = μ/P >0.

Discard edges of λ_e=0 if necessary. Labels of p_v=0 are inactive and irrelevant to the actual sample, but may remain in the bank. Define the two exact dimensionless energies

    Ξ = (1/μ²) Σ_{e,f} (λ_e λ_f w_e w_f / π_{e∩f}),
    E = (P/μ²) Σ_{e,f} (λ_{e∩f} w_e w_f / π_{e∩f}).     (1)

All pairs (e,f) are ordered; diagonal terms are included. We shall prove 1≤Ξ≤E. The following statement involves no pair-codegree condition, not even bounded pairwise intersection, and no bound on max_v d_v.

Put A=128 E Ξ. Choose any α∈(0,1/4) with

    α ln(e/α) ≤ 1/(96 A).                                (2)

If P≥C A(1+ln Ξ) for a sufficiently large absolute C, then with probability at least c/Ξ the actual Bernoulli sample X has P/2≤|X|≤2P and every strong epsilon-net of the actual traces F|X has cardinality greater than floor(αP), for

    ε = λ_min/(4P).                                      (3)

In particular bounded E implies bounded Ξ and a positive fixed α; the sample is linearly hard at (3), using only a fixed lower threshold on P. For growing E or Ξ, (2) gives the stated explicit deterioration, with no hidden fixed regularity constant. Because every actual witness edge is an original trace and we only restrict to the sampled labels, this is equally valid for any actual geometric witness bank. Internal incidence marks never become asserted geometric subranges.

## 2. Exact surviving weights and second moments

For a random sample X, let F_0(X)={e:e∩X=∅}. Define

    Z_v = Σ_{e∈F_0(X),v∈e} w'_e,
    Y = Σ_{e∈F_0(X)} λ_e w'_e = Σ_v p_v Z_v.

By independent inclusion, E[Z_v]=d_v and E[Y]=μ. For any ordered pair e,f, the probability both are empty is π_{e∪f}. Since π_{e∪f}/(π_e π_f)=1/π_{e∩f}, direct expansion gives

    E[Y²] = Ξ μ²,
    Q := Σ_v p_v E[Z_v²]
       = Σ_{e,f} λ_{e∩f} w_e w_f/π_{e∩f}
       = E μ²/P.                                        (4)

Weighted Cauchy–Schwarz pointwise gives (Σ p_v Z_v)²≤P Σ p_v Z_v², so Ξ≤E; Jensen gives Ξ≥1. The formulas hold with inactive labels and repeated bank edges; no homogeneous sampling is assumed.

## 3. Weight trimming by incidence marks, not by removing witness ranges

Set the cap L=A d. On a sample X, keep **all** surviving original edges W=F_0(X), but mark on each e only active labels v∈e with Z_v≤L. Let M_e denote its marked subset, and set a_v=Σ_{e∈W:v∈M_e} w'_e. Then 0≤a_v≤L for all v. Define

    Y_m = Σ_v p_v a_v
        = Σ_{e∈W} w'_e Σ_{v∈M_e} p_v,
    D_loss = Y−Y_m = Σ_{v:Z_v>L} p_v Z_v.

Pointwise Z_v 1_{Z_v>L}≤Z_v²/L. Thus by (4)

    E[D_loss] ≤ Q/L = μ/(128 Ξ).

Paley–Zygmund applied to nonnegative Y gives Pr(Y≥μ/2)≥1/(4Ξ). By Markov, Pr(D_loss>μ/8)≤1/(16Ξ). Except on the latter event, if Y≥μ/2 then

    Y_m ≥3μ/8,            Y_m ≥3Y/4.                     (5)

The intersection hence has probability ≥3/(16Ξ). This step does not remove whole ranges touching a high-degree vertex; doing so would pay the entire edge weight once per offending incidence and lose the sharp energy reduction. We simply ignore those incidences for the subsequent probabilistic evidence.

Call a set S⊂V good if it has some witness W⊂F consisting of original edges all disjoint from S, with marked subsets M_e⊂e of active labels, using the fixed weights w'_e, such that the corresponding a_v≤L and (5) hold for full Y(W)=Σ_{e∈W} λ_e w'_e and marked mean Y_m(W)=Σ_v p_v a_v. Goodness is downward closed, since the same witness works for every smaller subset of S. The preceding construction shows Pr(X good)≥3/(16Ξ).

## 4. Fixed-witness lower tail and all proposed small nets

For each good S choose once a deterministic witnessing W,{M_e} independently of the random X. Let

    I = Σ_v a_v 1_{v∈X} = Σ_{e∈W} w'_e |M_e∩X|.

Its independent summands lie in [0,L] and mean m=Y_m≥3μ/8. If every FULL original witness edge in W satisfies |e∩X|<λ_min/2, then

    I ≤ (λ_min/2) Σ_{e∈W} w'_e
      ≤ Y(W)/2 ≤ (2/3)Y_m.                              (6)

Here we used |M_e∩X|≤|e∩X|, λ_e≥λ_min and (5). These full witness edges are always actual ranges; no separate realizability of M_e is required.

For an independent sum of [0,L] variables, the standard multiplicative lower-tail bound (normalize by L, use e^{-tz}≤1−(1−e^{-t})z on z∈[0,1]) gives Pr(I≤2m/3)≤exp(−m/(18L))≤exp(−P/(48A)). For example t=ln(3/2) establishes this numerical bound. The event in (6) is independent of S⊂X, since all witness edges are disjoint from S. Therefore

    Pr[S⊂X and all its full witness edges have <λ_min/2 hits]
       ≤ (∏_{v∈S} p_v) exp(−P/(48A)).

For all sizes j, Σ_{|S|=j}∏_{v∈S}p_v≤P^j/j! (expand the jth power, all terms nonnegative). Moreover for 0<α<1,

    Σ_{j≤αP} P^j/j!
      ≤ α^(−αP) Σ_{j≥0}(αP)^j/j!
      = exp(αP ln(e/α)).

This holds also if floor(αP)=0. Union over all good S of cardinality at most floor(αP), and (2), show failure probability at most exp(−P/(96A)).

Independently, the standard Bernoulli-sum bounds give P/2≤|X|≤2P except with probability ≤2 exp(−P/8); the exact constants are immaterial. On the event X good, sample size in this interval, and no union-bound failure, every S⊂X of size ≤floor(αP) is itself good by downward closure. At least one of its full witnessing edges, disjoint from S, contains ≥λ_min/2 sampled labels. This edge is heavy at (3), because |X|≤2P. Hence S cannot be an epsilon-net for the actual traces. The lower bound 3/(16Ξ) on the good-sample event, with P≥C A(1+ln Ξ), dominates the two failure probabilities by an absolute constant fraction, proving §1. The argument works with arbitrary additional actual ranges, which cannot reduce a minimum hitting set for the designated heavy edges.

## 5. Degree-energy simplification for bounded intersections

For convenience let

    K_2 = (Σ_v p_v d_v²)/(P d²) ≥1.
    W_max = max_e w'_e.

If distinct original edges intersect in at most b active labels, then π_{e∩f}≥3^{-b} off the diagonal. Therefore their contribution to Q in (4) is ≤3^b Σ_v p_v d_v² by summing all pair incidences, while the diagonal contributes Σ_e λ_e w_e w'_e≤W_max μ. Consequently

    E ≤ 3^b K_2 + W_max/d.                               (7)

This is a direct bounded-overlap corollary with no pair-codegree/Finner assumption. Even very high adjusted pair load can be allowed. We do not need a max degree bound: if the bank is max/avg K-almost-regular under sampling weights, then K_2≤K, but bounded K_2 alone is enough.

## 6. True Delaunay/exposed face banks: automatic overlap-energy control

Consider one actual 3D Euclidean point stock with distinct labels (arbitrary inactive auxiliaries permitted). Its ordinary Delaunay subdivision is the projection of the lower faces of the paraboloid convex hull. A true empty sphere whose entire boundary contact set is specified gives one face of this subdivision (possibly of dimension 0,1,2,3); contact labels are extreme vertices of its convex hull, since they lie on a real sphere. Choose a finite indexed bank of **distinct actual such faces**. Equivalently one may take distinct proper exposed faces of a true full-dimensional inscribed convex 4-polytope on S³: each has dimension ≤3 and its vertices lie on S³. Use the true label set for each selected face. Any lower-dimensional duplicate face labels can be combined; distinct faces may have identical active restrictions but are still distinct geometric faces.

Choose ANY subset U of active original labels and set p_v=0 off U. Assume each bank edge has at most K ACTIVE labels (individual positive p_v may remain nonuniform). Every three distinct vertices belonging to one actual face are noncollinear, because a line meets a genuine Euclidean sphere at most twice. Two distinct faces sharing at least three active labels therefore intersect in a common face of dimension at least two. The exact face-to-face property is essential here.

- Two distinct ≤2-dimensional faces cannot share three active labels: if both have dimension two their common 2-face would equal both.
- A 2-face can be a face of at most two full 3-cells in a 3D polyhedral subdivision, or of at most two 3-facets in a convex 4-polytope. Thus it has at most two distinct high-active-overlap neighbors in the bank.
- A 3-face C can have another 3-face neighbor across each 2D boundary facet, at most one such neighbor per boundary facet, and may also share that 2-face with itself as a selected 2-face edge. A facet of C can contribute here only if it contains at least three active vertices of C. If a=|U∩vert(C)| and conv(U∩vert(C)) is full 3D, every original facet plane with at least three active (hence noncollinear) vertices supports a distinct 2-facet of this smaller convex 3-polytope. There are at most 2a−4 such planes by Euler. Distinct original boundary facets have distinct support planes. If the active hull has dimension two, all three-active-vertex facet planes must coincide with its plane, hence at most one (a full 3-cell cannot have opposite supporting orientations of this same plane). If the active hull has dimension ≤1, no such triple exists. This bounds the number of high-overlap neighbors of C by 4a, independently of the number of inactive auxiliaries, full facet size or full surrounding complex.

Consequently each selected original edge e has at most 4K distinct other edges f with ≥3 common active labels. The diagonal is one extra term. If the underlying geometry is lower-dimensional, the same conclusion follows from the corresponding lower-dimensional face-to-face subdivision (or one can restrict the theorem to the originally stated full-dimensional case; the critical construction target is there).

For every remaining offdiagonal pair π_{e∩f}≥1/9 (at most two active labels, each p_v≤2/3; all inactive factors are one). Their total contribution to Q is ≤9 Σ_v p_v d_v². For each high-overlap/diagonal term, use

    λ_{e∩f} ≤λ_e,    w_f/π_{e∩f}≤ w_f/π_f=w'_f≤W_max.

Thus all the at most 4K+1 exceptional f per e contribute ≤(4K+1) W_max Σ_e λ_e w_e = (4K+1) W_max μ. We obtain the strong automatic bound

    E ≤ 9 K_2 + (4K+1) W_max/d.                          (8)

Crucially K is the ACTIVE face size, not the number of original vertices in any face. This also allows huge inactive geometric scaffolding. The proof does not assert that selected active sets alone are Delaunay faces after auxiliaries are removed; it needs only their original actual witness range traces, which survive exactly upon restriction.

For an original Delaunay empty sphere, the closed ball selects all its boundary contact labels. Since the full stock is finite, increasing radius squared by a sufficiently small positive amount gives a true open ball with the same trace and strict signs, including on U; radius is positive for any rich face. For inscribed-polytope faces, an actual support hyperplane strictifies to a cap on S³ containing exactly the face vertices. After Bernoulli sampling U as above, choose any one retained vertex p0 as stereographic pole and discard caps containing p0. Every other cap (pole strictly out) maps to a true ordinary 3D ball, not its complement or a halfspace. A net on the remaining actual stock for retained heavy caps, plus p0, hits all originally heavy caps; hence loss in the lower bound at the SAME ABSOLUTE threshold is at most one. This is the earlier true cap-to-ball transfer, with no new bit claim.

## 7. Consequence: simplified geometric sufficient target for critical C2

Let U have N distinct active labels. Suppose a sequence of actual geometric contact/exposed-face banks as in §6 has all active edge sizes k..K with k≥c ln N and K≤C_0 ln N, unweighted degree average d≥N^γ for some fixed positive γ, and K_2 uniformly bounded. These are hypotheses, not constructions. In particular ordinary almost-regular incidence suffices, but bounded L²-degree ratio is weaker. Choose independent uniform p on U for a sufficiently small fixed positive p<2/3 and p=0 off U. Give every selected original face weight one. Then

    W_max ≤ (1−p)^(-K) ≤ N^(γ/2)

by choosing −C_0 ln(1−p)<γ/2, so (4K+1)W_max/d→0. Equation (8) gives E uniformly bounded, hence Ξ bounded. With P=pN, λ_min≥pk and λ_min≤pK, Theorem §1 supplies a linear strong hitting lower Ω(N) at ε=λ_min/(4pN)=Theta((ln N)/N) on an actual sampled stock of Theta(N) labels. This equals the full critical Ω((1/ε) ln(1/ε)) order. The inscribed version loses at most one hit/pole as above.

No additional max pair-codegree bound, bounded pairwise intersection hypothesis, or star-dependency coloring is required. The geometry itself supplies the small exceptional overlap budget even when cells share huge rich ridges, and even if a specific pair lies in many faces. Auxiliary labels are not counted in N. If one additionally has uniform O(log N) physical bit/margin controls for the active stock and actual witnesses, the ordinary integerization/stereographic transfer in T13860 etc. would provide the corresponding C2 short-bit critical lower; such precision is not inferred solely from (8). Nor does this one-critical-scale implication give C1 same-stock all thresholds.

## 8. Relation to prior work

Hoshen–Samotij, arXiv:2608.11457v1, Theorem 1.2 and §3, established the random-thinning lower for almost-regular linear uniform hypergraphs. https://arxiv.org/html/2608.11457v1. Packets 318–319 had tilted nonuniform weights, heterogeneous p_v, overlap second moment and dependency-color/Finner star-degree tail. The key addition here is to retain every actual surviving range and mark only safe incidences, permitting pure second-moment degree-energy capping. No Finner inequality or N-wide star tail union bound remains. The resulting geometric overlap-energy estimate (8) uses actual 3D polyhedral face intersections and Euler bounds on the active-only convex hull; it is not an abstract incidence-realizability assumption or a claimed global construction. The earlier T13860-facet/fatness bridge identified the hereditary incidence issue, and the current theorem sharpens that construction target. No external open-question priority claim.

Native controls use exact rational exhaustive Bernoulli outcomes, two overlap moment identities, Cauchy bound, incidence marks at several actual caps, exact good-event mass and loss bound, witness count comparison; and actual finite Delaunay cuboid/ridge/edge/vertex contacts and inscribed product-polygon face banks with sparse active subsets. These are finite independent controls for the formulas and real geometry, not evidence of a rich asymptotic family satisfying §7.
