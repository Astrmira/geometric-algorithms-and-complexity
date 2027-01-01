# Weighted, nonuniform, codegree-tolerant random thinning for logarithmic strong-net lower bounds

This gives a new useful CONSTRUCTION TRANSFER for C1/C2. It extends the random-thinning argument of Hoshen–Samotij from uniform linear almost-regular hypergraphs to weighted, nonuniform incidence families whose edges may have substantial overlaps, provided their pair-codegrees and largest adjusted weight remain suitably small relative to the degree. A future physical ball construction can therefore tolerate genuine trace-size error and bounded-degree leakage; it need not reproduce a perfectly uniform linear equality hypergraph.

Primary provenance: Ilay Hoshen and Wojciech Samotij, Optimal lower bounds for epsilon-nets for lines in the plane, arXiv:2608.11457v1 (submitted August 11, 2026), https://arxiv.org/html/2608.11457v1 , Theorem 1.2 and section 3. Their theorem assumes an unweighted nonempty r-uniform K-almost-regular LINEAR hypergraph and a Bernoulli sample subject to a surviving-degree condition. The original two lemmas and decreasing-good-set union argument inspire the proof below. Our adjustments are the per-edge reciprocal survival weights, a weighted dependency-graph concentration bound, and a nonuniform weighted formulation of the survivor and small-net lower lemmas. We do not claim that the original authors posed this generalization as an open problem or that no other variant exists in the literature.

## 1. Definitions and theorem

Let V be a finite set of N>=2 labels and H a nonempty finite family of distinct subsets (“edges”) of V, every edge size between r and r_max, with integers 1<=r<=r_max<=N. Give each edge e a strictly positive real weight w_e. If some repeated copies of identical traces had been proposed, combine their weights or choose distinct actual edges first; the pair codegrees below are those of the resulting family (no multiplicity hiding).

Write

    d_w(v)=sum_{e contains v} w_e,
    d_w=(1/N) sum_v d_w(v)=(1/N) sum_e |e| w_e,
    Delta_w=max_v d_w(v).

Assume K-almost-regularity in this WEIGHTED sense:

    Delta_w <= K d_w,      K>=1.                                     (1)

Define the ordinary UNWEIGHTED pair codegree Delta_2=max_{u!=v} #{e:{u,v} subset e}, and let

    C_dep = 1+(r_max-1) max(Delta_2-1,0).                             (2)

For a single-edge family or r_max=1, use the same definition (C_dep>=1). Let b be any integer such that every two DISTINCT edges intersect in at most b labels, 0<=b<=r_max; if there are no distinct pairs take b=0. Unlike the linear case, b may be large, even r_max (this is a safe upper bound). Define for sampling probability 0<p<=2/3

    W' = max_e [w_e/(1-p)^|e|],
    q_b = (1-p)^b.

There is an absolute constant C_0 and, for every fixed K, constants C_K and alpha_K>0 with the following property. Suppose

    Delta_w/(C_dep W') >= C_0 [ ln(2N)+ln(1/q_b)+K ],                (3)
    pN >= C_K [1+ln(1/q_b)].                                         (4)

Let R be the random Bernoulli-p subset of V (independent label inclusion). With positive probability ALL of the following hold:

* pN/2 <= |R| <= 2pN;
* every strong epsilon-net for the actual restricted range family H(R)={e intersect R:e in H}, with
      epsilon=r/(4N),
  requires at least alpha_K pN distinct actual sample labels.

In fact the good event can be given probability at least a fixed positive multiple of q_b after increasing constants. All labels are actual original vertices. Edge weights are a proof device ONLY; the resulting net lower bound concerns ordinary unweighted label cardinalities and ordinary heavy restricted traces.

For b=1, uniform r and weights 1, with linearity Delta_2<=1, one has C_dep=1, W'=(1-p)^(-r), so (3) becomes essentially the original surviving-degree condition (1-p)^r Delta>=C ln N (plus harmless K and p bounded factors). The present theorem is intended also for nonuniform edge sizes and substantial overlaps.

## 2. An elementary dependency-graph weighted upper tail

We will use the following elementary fact. Let nonnegative random variables X_1,...,X_m be bounded above by W>0 and let their dependency structure admit a partition into C classes, the variables within each class independent (different classes need not be independent). Let mu=sum E X_i. For s>0, by generalized Holder's inequality on the C exponentials of class sums,

    E exp(s sum X_i)
          <= product_classes [E exp(s C sum_class X_i)]^(1/C).

Within one class use independence and the convexity bound, valid for 0<=x<=W,

    exp(t x) <= 1+(x/W)(exp(t W)-1).

Its mgf is at most exp((exp(t W)-1) sum_class E X_i/W). Multiplying the Holder factors gives

    E exp(s sum X_i)
          <= exp( [exp(s C W)-1] mu/(C W) ).                       (5)

For any upper mean bound mu<=mu_*, take s=ln 2/(C W) and apply Markov. Then

    Pr(sum X_i >= 2 mu_*) <=
       exp(-(2 ln 2-1) mu_* /(C W)).                               (6)

This handles weighted terms, arbitrary correlations across classes, and unequal means. It is enough to have any C-coloring of a dependency graph; no independent-color statistics are assumed.

## 3. Reweight the surviving hypergraph

Let H-R={e in H:e intersect R is empty}, viewed as spanning the original V. Give every surviving edge the ADJUSTED weight

    w'_e=w_e/(1-p)^|e|.                                              (7)

The reason is exact: each edge survives with probability (1-p)^|e|, so its expected adjusted weight equals w_e regardless of edge size.

For each original vertex v condition on v not in R. The adjusted degree Z_v of v in H-R is a sum of terms w'_e 1[e survives] over e containing v. Each such term has conditional mean w_e/(1-p), so

    E[Z_v | v not in R] = d_w(v)/(1-p) <= mu_*:=Delta_w/(1-p).
   
Every term is bounded by W'. Two such conditional survival indicators depend only on membership variables of e minus {v}; if these sets are disjoint they are functions of disjoint independent Bernoulli coordinates. A dependency graph on this star joins e,f if they share an additional vertex u!=v. Its maximum degree is at most

    (r_max-1) max(Delta_2-1,0),

because for each u of e minus {v} there are at most Delta_2-1 other edges through v,u. A greedy coloring into C_dep classes thus supplies genuine within-class independence, even if edges have large mutual overlaps in other parts of the star.

Use (6) with W=W', C=C_dep, mu_* as above. If v is sampled its surviving degree is zero, so the same upper tail bound is valid unconditionally. By the union bound and (3), with probability at least 1-q_b/16,

    max_v Z_v <= 2 Delta_w/(1-p).                                    (8)

Indeed the failure probability is at most N exp(-c Delta_w/(C_dep W')); the log(1/q_b) in (3) makes it small even when the allowed maximum intersection b grows.

Now let Y=sum_{e in H-R} |e| w'_e be the total adjusted degree (over all original V). It has exact mean

    mu_Y = sum_e |e| w_e = N d_w.                                   (9)

For two distinct edges e,f the contribution to its second moment is their coefficient product times survival probability

    (|e| w_e)(|f| w_f) (1-p)^(-|e intersect f|)
       <= q_b^(-1) (|e| w_e)(|f| w_f).

For a diagonal term e=f the expression is (|e|w_e)^2/(1-p)^|e|, at most (r_max W') |e| w_e. Thus

    E[Y²] <= q_b^(-1) mu_Y² + r_max W' mu_Y.                        (10)

Our condition ensures mu_Y>=r_max W': by (1), mu_Y>=N Delta_w/K>=r_max Delta_w/K, and (3) implies Delta_w>=K W'. Hence E[Y²]<=2 q_b^(-1)mu_Y². The Paley–Zygmund inequality gives

    Pr(Y>=mu_Y/2) >= q_b/8.                                         (11)

Intersect this event with (8), losing at most q_b/16. With probability at least q_b/16 the adjusted surviving hypergraph is nonempty, its average degree (over ALL original V) is >=d_w/2, and its maximum weighted degree is <=2Delta_w/(1-p)<=6Delta_w. Therefore it is D-almost-regular in a weighted sense with

    D=12K.                                                         (12)

The event is allowed to have probability polynomially small in N when b=O(ln N); we do not incorrectly assume a uniform positive probability independent of b.

## 4. Weighted-good sets and the small-net estimate

Call a subset S of V D-good if there exists a nonempty subfamily of original edges disjoint from S, together with some positive edge weights, whose maximum weighted degree over V is at most D times its average weighted degree. This definition permits weights chosen as in (7), but is a deterministic property of S and the original hypergraph, not a random assertion after conditioning on R. It is decreasing under taking subsets, since a witness subfamily and its weights remain valid on removing fewer labels.

By section 3, the random sample R is D-good with probability at least q_b/16. Fix any particular D-good S and choose once a deterministic witnessing weighted subfamily G consisting only of edges disjoint from S. Let its weighted degrees be d_G(v), average d_G>0, and max Delta_G<=D d_G. Its actual weighted incidence with an independent Bernoulli-p sample T of V is

    X = sum_{e in G} w_G(e) |e intersect T|
      = sum_v d_G(v) 1[v in T].                                    (13)

These summands are independent bounded random variables; each is <=Delta_G and their total mean is p N d_G. If every original edge disjoint from S has fewer than p r/2 sample labels, then (since every edge size is at least r), (13) satisfies

    X < (p r/2) sum_{e in G} w_G(e)
         <= (p/2) sum_{e in G} |e| w_G(e)
         = (1/2) E X.

The standard lower Chernoff bound for independent variables in [0,Delta_G] gives probability at most exp(-p N d_G/(8 Delta_G)) <= exp(-pN/(8D)). For completeness use e^{-t x}<=1+(x/Delta_G)(e^{-t Delta_G}-1) on [0,Delta_G] and Markov on e^{-t X}, with t Delta_G=ln 2; the exponent factor (ln 2)/2-1/2 is less than -1/8. Thus for the event

    M_S = { every e disjoint from S has |e intersect R|<p r/2 },

we have for every fixed D-good S

    Pr(M_S) <= exp(-pN/(8D)).                                        (14)

Crucially M_S depends only on the membership of labels OUTSIDE S, because its edges are all disjoint from S. Hence it is independent of the event S subset R, with

    Pr(S subset R and M_S) <= p^|S| exp(-pN/(8D)).                  (15)

This is the weighted nonuniform version of the small-net lemma of Hoshen–Samotij. The original equal r assumption was not needed here: the lower bound on edge size was sufficient in the mean comparison.

## 5. Positive-probability ordinary epsilon-net lower bound

Standard binomial tails for the sample size give

    Pr( |R| not in [pN/2,2pN]) <= 2 exp(-c pN).                     (16)

If R is D-good and |R|<=2pN, and if S subset R is an ordinary epsilon-net for H(R) with epsilon=r/(4N), then:
* S is D-good by the decreasing property;
* every original edge disjoint from S has |e intersect R|<p r/2, i.e. M_S holds. Otherwise its actual restricted size is at least p r/2>=epsilon |R|, and S would miss an epsilon-heavy actual trace.

Union-bound over all possible S of size <=alpha pN which are D-good, using (15). The number sum is bounded even if we include ALL subsets of the given sizes:

    sum_{s<=alpha pN} binom(N,s) p^s
       <= exp(2 alpha pN ln(e/alpha))                              (17)

for sufficiently large pN depending on alpha in (0,1/2). This follows from binom(N,s)<=(eN/s)^s and monotonicity of s ln(e pN/s) for s<pN, absorbing the number of summands in the second factor of the exponent. Take alpha=alpha_K sufficiently small so that 2alpha ln(e/alpha)<=1/(16D). The probability of a D-good R with typical upper size having such a small net is then at most exp(-pN/(16D)).

On the other hand, by section 3 Pr(R D-good)>=q_b/16. Condition (4) with C_K sufficiently large makes the probabilities in (16) and the preceding small-net union together less than q_b/32, while ensuring the residual large pN needed for (17). Thus with probability at least q_b/32, R is D-good, has size in [pN/2,2pN], and has no ordinary epsilon-net of size <=alpha_K pN after a harmless adjustment of alpha for integer rounding. This completes the theorem.

The output net definition is ordinary strong label hitting. Edge weighting was used only to preserve a weighted almost-regular surviving witness and the degree-based lower tail. It did not alter what is an epsilon-heavy range, which always uses ACTUAL unweighted sample counts.

## 6. Concrete asymptotic regime useful for actual geometric construction

Suppose there is a sequence of actual physical stocks P_N and a family of distinct ACTUAL ordinary-ball traces forming a hypergraph H on those labels, with edges of sizes between c_0 ln N and C_0' ln N for fixed positive constants c_0,C_0'. Suppose for some fixed K, gamma>zeta>=0 that, after assigning weights if useful,

    Delta_w <= K d_w,
    Delta_w / max_e w_e >= N^gamma,
    Delta_2 <= N^zeta.

The pair intersection bound b<=r_max=O(ln N) is automatic; no pairwise linearity is required. Choose a fixed p>0 sufficiently small (also <=2/3) so that

    C_0' ln(1/(1-p)) < (gamma-zeta)/2.

Then W'<=max w_e * N^{(gamma-zeta)/2}, C_dep=O(r_max N^zeta), and therefore Delta_w/(C_dep W') is polynomially large up to a logarithm. In particular (3) holds for large N even with b=O(ln N) and ln(1/q_b)=O(ln N). Condition (4) is automatic for fixed p and large N. The theorem yields an actual Bernoulli-thinned stock P'_N=R of nominal size Theta(N) whose ordinary strong nets for the actual ball traces are Omega(N) at integer threshold k=ceil((r/(4N))|R|)=Theta(ln N). The new ratio |R|/k is Theta(N/ln N), so Omega(N) is precisely the full logarithmic strong-net lower order Omega((|R|/k) ln(|R|/k)).

If the source physical points and actual query witnesses used O(ln N) bits, restricting to a subset of the labels and the SAME physical balls preserves all their exact signs and coordinate precision, hence this scheme would be appropriate for the critical log-bit C2 target. The theorem does NOT by itself construct that source family in dimension three.

This explicitly permits nonuniform trace sizes within fixed factors and bounded or polynomially growing pair codegree, unlike needing a perfect r-uniform linear incidence matrix. For example an original nearly regular linear desired bank may be replaced by actual traces that include or miss a constant-fraction number of labels per edge, as long as the resulting DISTINCT actual edges retain size Theta(ln N), weighted almost regularity, high degree and sufficiently small pair codegree as above. A mere symmetric-difference bound without degree/duplicate/codegree control is NOT enough: arbitrary leakage concentrated at a common label may trivialize the hitting problem, or create identical edges. We make these structural conditions explicit, rather than claiming robustness under all contamination.

This also tolerates pair intersections as large as logarithmic edge size when their per-label-pair multiplicities remain below the main degree. The success probability may then be polynomially small, but the existence result remains valid and sufficient for a hard physical stock. For uniform unit weights and linear r-uniform H the argument reduces to the original theorem's essential conditions.

## 7. Explicit robustness to arbitrary constant-fraction deletions and random leakage

Here is a purely combinatorial corollary showing a substantial class of contaminated banks still meets the new sufficient conditions. It is not an assertion about how errors are distributed in any particular physical model.

Start with an ordinary linear r-uniform K-almost-regular hypergraph H_0 on N labels, with unit weights, where c ln N<=r<=C ln N and its maximum degree Delta>=N^gamma for some fixed gamma>0 along the sequence. For each original edge e choose an ARBITRARY deterministic subset D_e of at least a_0 r of its original labels, where a_0>0 is fixed. Its retained size may vary from edge to edge. Also prescribe arbitrary integers 0<=ell_e<=C_1 r, and independently for different e choose a uniform ell_e-subset L_e of V minus e as random leakage. The actual new edge is

    A_e = D_e union L_e.

We retain ONLY these new augmented edges, not the original ones. For large N ell_e<=N-r, so this construction is well-defined. With probability tending to one over the leakage all of the following hold:
* The A_e are distinct, of sizes between a_0 r and (1+C_1)r.
* Their ordinary maximum degree is at most C_2 Delta, average at least a_0 d(H_0), hence they are almost regular with a fixed constant depending on K,a_0,C_1.
* Their pair codegree is O(ln N).

The size assertion is immediate. Linearity of H_0 gives the useful deterministic bounds

    Delta(r-1)<=N-1,
    |H_0|=N d(H_0)/r<=N Delta/r=O(N²/r²).                            (18)

Indeed other labels in distinct edges incident to one vertex are disjoint. For a particular vertex the additional leakage degree is a sum of independent Bernoulli indicators, one from each eligible original edge e, with mean at most C_1 r |H_0|/(N-r)=O(d(H_0))<=O(Delta). The original retained degree is at most Delta. Since Delta is polynomially large in N, an elementary binomial-type Chernoff upper bound for independent possibly unequal Bernoulli probabilities, followed by union over N vertices, puts every additional degree at most a fixed multiple of Delta with probability tending to one. Total added/retained incidence has at least a_0 times original incidence deterministically across the indexed edges, so once distinctness is proved their average degree is at least a_0 d(H_0).

For any fixed pair {u,v}, original retained cooccurrence contributes at most one indexed edge by linearity. Contributions where exactly one of the labels was in the original edge e have expectation at most 2 Delta C_1 r/(N-r)=O(1). We have used the upper bound of being originally present, regardless of whether retained; this only enlarges the expectation. When neither label was in the original edge, the probability they both lie in L_e is at most O(r²/N²), uniformly. Summing over O(N²/r²) edges by (18) gives expectation O(1). Across different original e all leakage indicators are independent. Thus for the random additional pair codegree the elementary upper tail for a sum of such independent indicators of bounded mean gives probability <=(C_3/t)^t of exceeding t (e.g. use its factorial moments). Choose t=C_4 ln N, making that probability o(N^-3); union over fewer than N² pairs proves the stated codegree bound. It is not necessary to force all pairwise intersections to be one point, or even constant.

Finally the augmented edges are distinct with high probability. If two different original edges e,f gave A_e=A_f, the set D_e minus f has at least a_0 r-1 labels since the original hypergraph is linear. All these specified labels would have to be present in L_f, because they are outside original f. Conditional on fixed D_e, the independent uniform L_f of size <=C_1r contains that entire specified set with probability at most (C_1r/(N-r))^(a_0 r-1) (and zero if the set exceeds ell_f). This is exp(-Omega((ln N)^2)) since r=Theta(ln N), while the total number of pairs of original edges is polynomial in N by (18). Union bounds give distinctness with probability tending to one.

Choose any realization of the leakage satisfying the preceding three properties. It is now a fixed nonuniform hypergraph to which section 6 applies: its high degree is at least its average >=a_0 Delta/K, its pair codegree O(ln N) is smaller than every fixed positive power of N, and its r_min/r_max still have the required logarithmic orders. A suitable fixed subsequent Bernoulli vertex thinning therefore yields an actual restricted contaminated hypergraph with normalized strong-net lower bound Omega(R ln R). Equivalently with probability tending to one over the preliminary random leakage the resulting family admits such a hard thinning. This is a rigorous example where constant-fraction trace deletions and additional trace size comparable to r do NOT destroy the eventual full-log lower bound.

In particular an obstruction showing that some natural geometric model has unavoidable constant-proportion symmetric error in its intended line or digital traces is not by itself a general combinatorial proof that the resulting geometric family cannot remain full-log-hard. The distribution and incidence structure of that error matter. The present corollary does not assert that real Euclidean balls produce independent random leakage of this type: that remains a geometric construction issue. It also does not establish robustness to adversarial concentrated additions, which could put a tiny universal hitting set in every actual trace.

## 8. Independent exact finite controls and provenance

The exact finite replay checks the reciprocal-survival weighted degree and total-incidence expectations by explicit enumeration of Bernoulli subsets of small irregular nonuniform hypergraphs, including overlapping edges. It checks the conditional star dependency graph coloring and genuine independence of within-color survival sets, exact second-moment terms with unequal edge sizes and intersections, and the identity reducing a weighted restricted-incidence variable to a sum over original vertices. It also replays a genuine small physical sphere trace family with nonuniform ball hits as a control of the combinatorial quantities, not as an asymptotic hard construction.

These controls verify the exact algebra underlying the stochastic proof; they do not infer concentration or large-instance hardness empirically. No literature-priority or external-open-problem resolution claim is made. The constructive relevance is a rigorous relaxation of the specific original Hoshen–Samotij linear uniform premise for potential physical C1/C2 realization work.
