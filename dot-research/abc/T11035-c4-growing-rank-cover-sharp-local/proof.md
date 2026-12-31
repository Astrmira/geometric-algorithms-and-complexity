# Growing-rank weighted covering nibble, and sharp local physical nonconic palette order

## Main results

**Growing-rank weighted covering lemma.** Fix a>0. There is c_a>0 such that for all sufficiently large M, a finite weighted r-uniform hypergraph on N<=M² vertices with

    2<=r<=c_a log M/log log M,
    weighted degree of every vertex in [1-M^-a,1+M^-a],
    weighted codegree of every distinct vertex pair <= M^-a,

admits a cover by O(N/r) of its hyperedges and singleton fallback vertices (counting these all at cost one), with absolute multiplicative constant. Weights are arbitrary finite nonnegative real weights. Hyperedge ranks may grow. If a physical problem permits each individual demand to be covered separately, the singleton fallback has that interpretation. This is a COVER theorem, not a claim of a disjoint almost-perfect matching or an invocation of Pippenger's fixed-rank theorem. The proof below is a self-contained independent-coin covering nibble with quantitative conditional degree concentration.

**Physical consequence.** In the true free-SPD pair-palette model, for any fixed C³ strictly positively curved nonelliptic oval and fixed arclength-comparable law, the separated generic rare-pair macrofamily of the earlier local log-saving theorem can be chosen to have exact order

    E K_local = O(M log log M / log M),
    K_local >= c M log log M / log M with probability ->1,

where M=ceil(n^(6/5)) and K_local is the minimum number of actual shared shapes serving all pairs of the two preselected rare active guard banks against EVERY true outsider of the complete iid stock. Thus its expected order is Theta(M loglog M/log M), and the upper holds in probability order (tightness of its normalized ratio by Markov); no fixed deterministic leading constant or upper with probability tending to one at that same fixed constant is asserted. This removes the extra loglog rounding factor in the previous O(M(loglog M)^2/log M) local theorem. It uses the previous local exact physical narrow-strip incidence and factorial moments, but a new weighted high-rank cover argument. The GLOBAL all-scale optimal logarithmic correction for arbitrary analytic ovals is still not established by this local result.

The new abstract lemma is useful separately for finite weighted covers whose growing-rank hyperedges have close-to-unit weighted degrees and polynomially small pair codegrees. It counts actual selected hyperedges, not a fractional relaxation.

## 1. Abstract weighted cover lemma: definitions and choice of time horizon

Let V be its finite vertex set, edge bank E a finite set of r-element subsets with real nonnegative weights w_e. Parallel copies may be merged by summing weights without any change in weighted vertex or pair degrees; zero weights may be removed. Define

    d_w(v)=sum_(e contains v) w_e,
    c_w(v,u)=sum_(e contains both v,u) w_e  (v!=u).

We assume the stated near-unit vertex degrees and pair codegree bound at start. If only singleton fallback vertices remain, cover them individually; no assumption that they are edges of the original hypergraph. If N=0 conclusion trivial. For r>=2 each w_e <= max pair codegree, since the edge contains two distinct vertices. All random trials in the proof are finite, even if the edge bank is extremely large; efficiency of enumerating or running the proof algorithm is not claimed.

Set theta=1/r² and scaling factor C0=exp(theta(r-1)). One covering round on the current induced r-uniform weighted hypergraph chooses each surviving hyperedge independently with probability theta w_e. Retain all chosen hyperedges in the cover, even if they intersect each other. Remove every vertex touched by any chosen hyperedge, delete every hyperedge no longer entirely within the surviving set, and multiply remaining weights by C0. This is a valid cover-producing operation. We will only run rounds while the approximate degree bounds are good, ensuring all probabilities <=1. If a rare bad degree event occurs, stop and serve all remaining vertices individually.

The horizon is

    T=ceil(3 log r / theta).

It is polylogarithmic in M over the permitted rank range. Independently of any random history, pair codegrees can increase after t rounds by at most C0^t because only induced-edge removal and common scaling occur. In particular over T rounds,

    codegree <= M^-a exp(theta(r-1)T) <= M^-a exp(3r log r+O(1)).

For sufficiently small c_a relative to a and all sufficiently large M this is <=tau_* = M^(-a/2). Indeed r log r <= 2 c_a log M for large M (including bounded r, which only improves estimates), and choose c_a<a/20 with ample later decreases. This bound also controls every surviving edge weight, so theta w_e<=theta tau_*<1/2. We now prove that except very small failure probability all surviving vertex degrees stay close to one throughout.

## 2. One-round conditional weighted degree expectation

Condition on any currently realized good weighted induced hypergraph, whose current real weighted degrees obey 1-eps<=d_w(v)<=1+eps, eps<=1/2, and all pair codegrees <=tau_*. The current weights are now deterministic. For a vertex v whose survival is conditioned, none of the edges containing v has been selected. Thus all selection coins of edges NOT containing v remain independent with the same probabilities theta w_f (conditioning fixes exactly the independent incident coin subset). This conditional independence is essential.

For any current edge e containing v, put U=e\{v}, with r-1 vertices. Conditional on v surviving, e survives precisely when no selected non-v edge f meets U. Let

    S_e = sum_(f not containing v, f meets U) w_f.

Counting incidence with multiplicity gives sum_(u in U) d_w(u), within (r-1)eps of r-1. Deleting f that contain v subtracts at most sum_(u in U) c_w(v,u)<=(r-1)tau_*. Replacing incidence multiplicity by the actual union count further subtracts at most sum_(u<u' in U)c_w(u,u')<=r² tau_*/2, since a non-v edge meeting exactly k>=1 vertices contributes k-1<=choose(k,2) overcount. Hence

    |S_e-(r-1)| <= r eps + C r² tau_*.

The conditional survival probability of e is exactly prod_(f as above)(1-theta w_f). Since max w_f<=tau_* and theta w_f<=1/2, the elementary log expansion gives

    log Pr(e survives | v survives)
      = -theta S_e + O(theta² sum_f w_f²)
      = -theta(r-1) + O(theta r eps+theta r² tau_*).

Here sum_f w_f²<=tau_* S_e<=C tau_* r simply by the incidence upper d_w sum, so the last absorbed term is <=C theta r² tau_*. In particular the exponent error is small when eps<=1/2 and tau_* tends to zero (theta=1/r²). This bound is uniform for every e containing v, independently of codegrees between different edge pairs.

Let

    Y_v = sum_(e contains v) w_e 1{ e survives }

where survival of v is conditioned. The updated degree if v remains is C0 Y_v. Summing the conditional edge probabilities just estimated shows

    | E[C0 Y_v | v survives] - 1 |
          <= (1+C theta r) eps + C theta r² tau_*                 (2)

with an absolute C, once eps<=1/2 and M sufficiently large. Explicitly C0 cancels exp(-theta(r-1)), the remaining factors lie in exp(±C[theta r eps+theta r² tau_*]), and d_w(v) lies within eps of one. The elementary exp bound at small argument yields (2). This carefully avoids asserting exact degree proportional survival independence for vertices in an edge.

## 3. One-round conditional concentration with tiny pair codegrees

Still condition on v surviving and the current graph. For a non-v edge f, flipping its single independent selection coin can change Y_v by at most

    L_f = sum_(e contains v, e meets f) w_e
          <= sum_(u in f) c_w(v,u)
          <= r tau_*.

These are deterministic sensitivity bounds under the current graph (whether other edges already destroy e can only reduce the change). Furthermore, with p_f=theta w_f,

    sum_(f not containing v) p_f L_f
          <= theta sum_(u!=v) c_w(v,u) d_w(u)
          <= theta (1+eps)(r-1)d_w(v)
          <= C theta r.

The middle identity uses sum_(u!=v)c_w(v,u)=(r-1)d_w(v) since every edge containing v has exactly r-1 other vertices. Consequently

    sum_f p_f L_f² <= C theta r² tau_*.

We give the elementary martingale estimate behind the concentration, for arbitrary finite (possibly huge) numbers of independent Bernoulli coins. Expose them in a deterministic order, and take the Doob martingale of the conditional expectation of Y_v. At the f-th exposure, the conditional two possible next means differ by at most L_f, since average over remaining independent coins preserves the deterministic single-bit sensitivity. The martingale increment is centered Bernoulli times that difference, hence has absolute value <=L_f and conditional variance <=p_f(1-p_f)L_f²<=p_f L_f². Put L=max L_f<=r tau_* and V0=sum_f p_f L_f²<=C theta r² tau_*. For centered increment Z with |Z|<=L and positive lambda L<=1, Taylor's inequality gives conditional E exp(lambda Z)<=exp(C' lambda² E[Z²|past]); the same for -Z. Iterate conditional expectations over all exposures to get mgf bound exp(C' lambda² V0). Markov with lambda=min(1/(2L),x/(4C' V0)) (easy zero-variance cases handled directly) gives the two-sided tail

    Pr(|Y_v-E Y_v|>x | v survives)
           <= 2 exp(-c x²/(V0+L x)).                            (3)

This proof only uses conditional variance and the deterministic bound, not a prior bound on the cardinality of the weighted edge bank. Since theta r²=1, V0<=C M^-a/2 and L<=r M^-a/2. Take x=M^-a/8. With r polylog, x²/(V0+Lx)>=c M^(a/4)/(1+r x)>=M^(a/8) for sufficiently large M (constants absorbed). Thus the conditional failure probability is superpolynomially small, at most 2 exp(-M^(a/8)) after reducing the exponent/prefactor harmlessly. Multiplying Y_v by C0<=e^(1/r)<=2 makes the updated degree deviation at most 2x. The unconditional probability that a GIVEN v both survives and violates this conditional degree bound is at most the same tiny probability, since its survival event is one of probability <=1. No conditioning across distinct vertices is needed for the union bound.

## 4. Inductive stability and cost of the abstract cover

Starting with eps_0=M^-a, define deterministic error envelope

    eps_(t+1)=(1+C theta r) eps_t + C theta r² tau_* + 2 M^(-a/8),

Choose the constant C from (2). Uniformly for t<=T this recurrence bounds eps_t by

    (1+C theta r)^T [M^-a + C T theta r² tau_* +2 T M^(-a/8)]
      <= exp(C theta r T) polylog(M) M^(-a/8)
      <= M^(-a/16)

for all sufficiently large M, after choosing c_a still smaller. Indeed theta r T<=3r log r+O(1)<=6 c_a log M+O(1), T polylog, and one can take c_a< a/(1000(1+C)). This bound validates eps_t<=1/2 throughout and the previously used probability ranges. Conditional on every good history, (2),(3) and a union bound over <=N<=M² vertices show that the next-round degree condition fails for some surviving vertex with superpolynomially small probability. A further union bound over T polylog rounds makes the total probability of ever aborting smaller than any fixed inverse power of M. If no vertices remain, stop successfully. Pair codegrees remain under tau_* deterministically for all these rounds.

At a good current state with V_t remaining vertices, expected number of selected new hyperedges is

    theta sum_e w_e = theta sum_v d_w(v)/r <= C theta |V_t|/r.

And for any current vertex its survival probability is prod_(e contains v)(1-theta w_e)<=exp(-theta d_w(v))<=exp(-theta/2). This is true regardless of co-survival correlations. Consequently

    E[ |V_t| 1{good history through t} ] <= N exp(-theta t/2),

by induction, conditioning on the previous good history and dropping the next-good indicator only increasing the expectation. Sum expected selected-edge counts across all good-before rounds:

    total expected chosen <= C theta N/r sum_(t>=0) exp(-theta t/2)
                            <= C' N/r.

On a bad event abort and cover all remaining vertices individually: cost <=N times its superpolynomially small probability in expectation. At horizon T on good history the expected remaining count <=N exp(-theta T/2)<=N r^-3/2<=N/r. Cover those singly. Therefore the randomized procedure gives an actual cover with expected cost O(N/r), and at least one realization has cost no greater than that bound. This completes the abstract covering lemma. It does not require selected edges to be disjoint (their conflicts cause no invalid physical coverage); the proof deletes all their touched vertices and controls induced survivor degrees so that overlap costs remain bounded by the expectation calculation. This is why no matching theorem with growing r is invoked.

## 5. Degree normalization via dummy vertices (finite weighted construction)

We will apply the preceding lemma to a possibly irregular weighted family of r-subsets of actual active demands, with only some designated real demands required. The following exact transformation is useful. Suppose weighted original hyperedges all have size r, total weight W, and a designated real vertex set V_good of size V, whose weighted degree d(v)>=2 for every designated v. Other vertices of original edges are allowed and not required to be covered by this transformed family. For each original edge e of weight w_e, form a random derived r-edge as follows, interpreting randomness only as finite weights:

* Discard all undesignated vertices.
* Independently retain each designated v in e with probability 1/d(v).
* Fill its remaining r minus retained-count slots with distinct uniformly chosen dummy vertices from a common bank of

      N_dummy = ceil(r W - V)

  vertices.

Since sum of original degrees over designated vertices >=2V and total slots rW counts all original degrees, dummy mass rW-V>=V. If V>=r, there are enough distinct dummy labels regardless of the thinning count. The case V very small will be covered individually rather than transformed. Give each possible derived edge the original weight multiplied by its finite selection probability, and combine identical derived edges. This produces a finite true r-uniform weight family on V+N_dummy vertices, total weight still W. Every real vertex has exactly unit weighted degree, since original degrees times their retention probabilities equal one. The total expected weighted count of dummy slots equals rW-V, so every dummy has degree (rW-V)/N_dummy in [1-1/N_dummy,1]. Codegree of two designated real vertices cannot increase, since derivation only deletes them. The codegree of a real and a dummy is at most r/N_dummy (condition on real retained, then chance dummy included <=r/N_dummy; real degree=1). Two distinct dummy codegree is at most

    W r(r-1)/(N_dummy(N_dummy-1)) <= C r/N_dummy,

because N_dummy>=V and rW=V+(rW-V)<=2 N_dummy. Use N_dummy>=2 as true in application. No independence between dummy sites within an edge is needed; sampling distinct uniformly yields the indicated exact marginal bound.

If each original r-edge can be served by one particular physical shape, every derived edge can likewise serve all its real vertices by that underlying shape; dummy vertices impose no real requirements. A combined positive-weight derived edge has at least one such underlying realization. The singleton fallback for a real demand may be served by its own shape, and dummy-only requirements can simply be ignored in physical output. The vertex count V+N_dummy<=rW+1. Thus under tiny raw real pair-codegrees, enough designated vertices and W not astronomically large, the growing-rank weighted cover lemma produces cost O(W+1/r) in actual shapes after this exact normalization, without requiring an upper bound on the individual original degrees. This simple regularization is a useful reason to keep total integrated weight small despite evaluating high factorial multiplicities.
