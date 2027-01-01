# Fractional-read weighted thinning with heterogeneous label probabilities

This strengthens packet 318's nonuniform weighted generalization of the Hoshen–Samotij random-thinning lower bound. The greedy coloring of an incident-edge dependency graph is unnecessary. A fractional-read generalized Holder inequality directly controls the maximum ADJUSTED WEIGHTED pair-codegree and avoids both the edge-size factor and the unweighted-codegree-times-largest-weight factor. The same argument gives an entirely heterogeneous independent sampling theorem: different physical labels may be sampled with different probabilities, including zero. Almost-regularity is then measured against the intended sampling distribution rather than uniformly over irrelevant inactive labels.

Primary context remains Hoshen–Samotij, arXiv:2608.11457v1, Theorem 1.2 and section 3, https://arxiv.org/html/2608.11457v1 , and our weighted/dependency version 318. The fractional-product inequality used here is a standard form of Finner/generalized Holder on independent product spaces (H. Finner, A Generalization of Hölder's Inequality and Some Probability Inequalities, Annals of Probability 20, 1992, pp. 1893–1901; related read-k concentration: Gavinsky, Lovett, Saks, Srinivasan, A Tail Bound for Read-k Families of Functions, arXiv:1205.1478, https://arxiv.org/abs/1205.1478). We prove the finite version needed below directly. No claim that the inequality itself is new, or that an external open problem is being solved, is made.

## 1. General heterogeneous theorem

Let V be a finite set of N labels and H a nonempty finite family of distinct edges with positive real weights w_e. Fix independent label sampling probabilities

    0 <= p_v <= 2/3,       P=sum_v p_v >0.

Let A={v:p_v>0} be the active set. Suppose every edge of H has positive expected sample count

    lambda_e = sum_{v in e} p_v,    lambda_min = min_e lambda_e >0.   (1)

The random restricted stock R consists of exactly the Bernoulli-selected labels with these probabilities. Define ordinary weighted degree and its sampling-weighted average by

    d_w(v) = sum_{e contains v} w_e,
    d_p = (1/P) sum_v p_v d_w(v) = (1/P) sum_e lambda_e w_e,
    Delta = max_{v in A} d_w(v).

Assume a fixed weighted almost-regularity parameter K>=1:

    Delta <= K d_p.                                                  (2)

Inactive vertices are not included in the degree maximum or effective average; they can never serve as actual sample-net labels. This avoids requiring a regular degree at deliberately excluded physical labels.

For each edge and each subset of labels define reciprocal-survival parameters

    pi_e = product_{v in e} (1-p_v) >0,
    w'_e = w_e/pi_e.

Put

    Lambda = max {
                max_e w'_e,
                max_{u!=v, u,v active} sum_{e contains u,v} w'_e
             }.                                                     (3)

The second maximum is zero if there are fewer than two active labels. This is the largest ADJUSTED WEIGHTED pair incidence, not an unweighted number of overlaps. The first maximum ensures all singleton-active-edge cases and Holder-exponent normalization are covered.

Write a_e=lambda_e w_e and mu=sum_e a_e=P d_p>0, and define the exact second-moment ratio parameter

    Xi = [sum_{e,f in H} a_e a_f / pi_(e intersect f)] / mu²,
    pi_T = product_{v in T}(1-p_v),                                  (4)

including all pairs e=f. Xi>=1. It depends on the weighted incidence distribution and actual heterogeneous survival probabilities, not simply the maximum cardinality of an overlap.

There is an absolute C and, for every fixed K, constants C_K and alpha_K>0 such that if

    Delta/Lambda >= C[ln(2N)+ln(2Xi)],                               (5)
    P >= C_K [1+ln Xi],                                              (6)

then with probability at least a fixed positive constant times 1/Xi the Bernoulli stock R has size between P/2 and 2P and every ordinary strong epsilon-net of the actually restricted edge family H(R)={e intersect R:e in H}, with

    epsilon=lambda_min/(4P),                                        (7)

requires at least alpha_K P actual labels (adjust constants for integer rounding). Every object counted in this conclusion is unweighted actual label cardinality. The weighting only supplies the probabilistic regularity witness. Sampling probabilities may be exactly zero; no nonexistent labels or weights are returned to the actual net.

For uniform p_v=p, d_p is the ordinary mean weighted degree, P=pN, lambda_min=p r (r the minimum edge size) and epsilon=r/(4N). Thus this recovers the output of 318, under the stronger fractional weighted pair-degree condition below.

## 2. Fractional-read product inequality, with elementary proof

Let independent random coordinates X_j have a product probability law. For each index e let f_e>=0 be a function of the coordinates in a subset S_e. Suppose weights theta_e in (0,1] satisfy the fractional-read constraints

    sum_{e:j in S_e} theta_e <=1      for every coordinate j.        (8)

Then

    E product_e f_e
       <= product_e (E f_e^(1/theta_e))^theta_e.                     (9)

For completeness, integrate one independent coordinate while holding all others fixed. Apply ordinary generalized Holder to the factors involving that coordinate, using exponents 1/theta_e and an additional constant factor 1 if their reciprocal sum is less than one. The resulting factor for each involving e is (E_j f_e^(1/theta_e))^theta_e and its dependence on that coordinate has disappeared. Keep the same theta_e and repeat on the next independent coordinate. At any later integration, raising this replaced factor to 1/theta_e gives exactly the already integrated f_e^(1/theta_e), so repeated integration commutes and yields its full expectation at the end. Factors not depending on a coordinate remain unchanged; constant factors cause no constraint. This proves (9) by iterating ordinary Holder on the product probability space. Only finite Bernoulli coordinates and strictly positive bounded functions will be used here, so integrability issues do not arise.

A useful special case for weighted read indicators I_e in {0,1}: suppose adjusted positive weights w'_e obey sum over e reading any one coordinate w'_e<=Lambda and every w'_e<=Lambda. Take theta_e=w'_e/Lambda in (9), and f_e=exp(s w'_e I_e), s>0. Since f_e^(1/theta_e)=exp(s Lambda I_e), the elementary Bernoulli mgf bound yields

    E exp(s sum_e w'_e I_e)
         <= exp( (exp(s Lambda)-1) mu_Z/Lambda ),
    mu_Z= sum_e w'_e E I_e.                                         (10)

No coloring or extra factor for the number of coordinates read by each edge occurs. With any upper mean bound mu_Z<=mu_* and s=ln 2/Lambda, Markov gives

    Pr(sum_e w'_e I_e>=2 mu_*) <=
          exp(-(2 ln 2-1) mu_*/Lambda).                              (11)

In particular this concentration depends directly on the weighted overlap load per shared independent coordinate.

## 3. Degree upper tail of the reweighted surviving hypergraph

Let H-R be the original edges disjoint from R, endowed with adjusted weights w'_e. The expected adjusted weight of each surviving edge is exactly w_e. Fix any active vertex v and condition on v not sampled. Each incident surviving-edge event depends on the remaining active Bernoulli coordinates of e minus {v}. Its adjusted conditional mean contribution is w_e/(1-p_v), so the total conditional mean degree is <=Delta/(1-p_v)<=3Delta. For each other active coordinate u, its total adjusted weight load in this star is sum_{e contains v,u} w'_e<=Lambda by (3). Edges with only one active vertex have no remaining random coordinate after conditioning, and contribute constants; their individual weights are still <=Lambda. Thus (10)–(11) give

    Pr(adjusted surviving degree at v > 6 Delta | v not sampled)
           <= exp(-c Delta/Lambda),

for an absolute c>0. If v is sampled its surviving degree is zero. Union over active vertices (at most N) and use (5), selecting its absolute constant sufficiently large, to conclude that with probability at least 1-1/(8Xi),

    max weighted surviving degree over active v <=6 Delta.          (12)

This weighted-read proof does not require any unweighted max pair-codegree or intersection-size bound. Two heavy edges sharing a coordinate create high load in Lambda; an arbitrarily large number of tiny-weight edges at that coordinate may still have small Lambda. The individual maximum in (3) handles an edge with no active pair without a fictitious dependency.

## 4. Exact intensity second moment and a weighted-good sample event

Define the total expected-sampled-incidence intensity of the surviving adjusted hypergraph by

    Y = sum_{e in H-R} lambda_e w'_e.

Its expectation is exactly mu from (4). Moreover for any ordered pair e,f, including e=f, product survival probability is pi_(e union f)=pi_e pi_f/pi_(e intersect f). Hence their contribution to E Y² is exactly a_e a_f/pi_(e intersect f). It follows that

    E Y²=Xi mu².                                                     (13)

No crude maximum-intersection bound or separate diagonal estimate is needed. By the Paley–Zygmund inequality,

    Pr(Y>=mu/2) >=1/(4Xi).                                          (14)

Intersect with (12) to get probability at least 1/(8Xi). On this event the sampling-weighted average degree of the surviving adjusted hypergraph is Y/P>=d_p/2, because lambda_e=sum over active label probabilities in e. Its maximum active degree is <=6 Delta<=6K d_p. Thus it is nonempty and D-almost-regular in the sampling-weighted sense with D=12K.

Define a subset S of active labels to be D-good if there is a nonempty weighted subfamily G of original edges, all disjoint from S, such that its maximum weighted degree over the ACTIVE labels is at most D times its sampling-weighted average degree

    d_p(G)=(1/P) sum_v p_v d_G(v).

Every edge has lambda_e>0 by (1), so this average is positive for a nonempty positive-weight witness. This is a deterministic decreasing property: any subset of a D-good S uses the same witness and weights. The random sample R itself is D-good on the event just proved, with its actual adjusted surviving edges as witness. Therefore

    Pr(R is D-good)>=1/(8Xi).                                       (15)

This remains valid if many inactive labels appear in the original edges, as their probabilities and contribution to the effective intensity are zero. The distribution-sensitive degree regularity in (2) is what makes arbitrary heterogeneous p_v possible without requiring each edge to have sample expectation proportional to its raw cardinality.

## 5. Small actual nets are exponentially unlikely on good samples

Fix any particular D-good subset S and choose one deterministic weighted witness G of edges disjoint from S. Let M_S be the event that every original edge e disjoint from S has actual sample count |R intersect e|<lambda_min/2. The weighted sampled incidence of G is

    X = sum_{e in G} w_G(e)|e intersect R|
      = sum_{v active} d_G(v) 1[v in R].

These summands are independent, with mean sum_v p_v d_G(v)=P d_p(G), and each is bounded by Delta_G<=D d_p(G). On M_S, since every edge's expected sampling count lambda_e is >=lambda_min,

    X < (lambda_min/2) sum_{e in G} w_G(e)
       <= (1/2) sum_{e in G} lambda_e w_G(e)
       = (1/2) E X.

The ordinary Chernoff lower tail for independent bounded variables (as in 318) gives

    Pr(M_S) <= exp(-P/(8D)).                                         (16)

M_S depends only on membership coordinates outside S, and is therefore independent of the event S subset R. Hence

    Pr(S subset R and M_S) <= (product_{v in S} p_v) exp(-P/(8D)).   (17)

This is valid under arbitrary heterogeneous p_v because the independence is label-wise, not equal-probability.

If |R|<=2P, any ordinary epsilon-net S subset R with epsilon from (7) must hit all restricted edges of actual size at least lambda_min/2, as this size is >=epsilon |R|. Thus if R is D-good and |R|<=2P, a small epsilon-net S would itself be D-good (by decreasingness) and M_S would hold.

The appropriate heterogeneous subset union bound is just an elementary symmetric-sum estimate:

    sum_{S subset V, |S|=s} product_{v in S} p_v <= P^s/s!.          (18)

Indeed the expansion of P^s includes s! times every distinct ordered-label product on the left and further nonnegative repeated-index terms. Consequently for sufficiently large P,

    sum_{s<=alpha P} sum_{|S|=s} product_{v in S} p_v
      <= exp(2 alpha P ln(e/alpha))

for fixed alpha in (0,1/2), by s! >= (s/e)^s and the same monotonicity/number-of-summands estimate as in 318. Choose alpha=alpha_K sufficiently small that 2alpha ln(e/alpha)<=1/(16D). Union-bound (17) over all such D-good S (even overestimating by all subsets). Thus the probability that a D-good sample of size <=2P has an ordinary epsilon-net of size <=alpha P is at most exp(-P/(16D)).

A Chernoff bound for independent Bernoulli variables with possibly unequal p_v controls the sample size:

    Pr( |R| not in [P/2,2P])<=2 exp(-c P).

By (6) these exceptional probabilities together are smaller than 1/(16Xi), increasing C_K if needed to absorb small P and rounding. Compare with (15): with probability at least 1/(16Xi) the sample is typical in size and has no such small ordinary epsilon-net. This proves the theorem.

## 6. Uniform sampling, and a sharper practical criterion for physical incidence families

With all p_v=p, active all V, (2) specializes to ordinary weighted almost-regularity. For any edge-size distribution r<=|e|<=r_max, lambda_min=p r and epsilon=r/(4N). Also

    Lambda <= max(1,Delta_2) max_e w'_e,
    Xi <= (1-p)^(-r_max),

where Delta_2 is the old unweighted pair codegree. The first bound follows from summing weights over each pair; the second from |e intersect f|<=r_max including diagonal pairs. Thus a convenient sufficient condition for r_max=O(ln N) and fixed p is just

    Delta / max{ max_e w'_e, max_{u!=v} sum_{e contains u,v} w'_e }
          >= C ln(2N),

with sufficiently large dimensionless constants and usual P=pN growth. It no longer needs the factor r_max from the coloring condition in 318. In a heavily weighted family even the product Delta_2 max w'_e may be a large overestimate of the correct weighted Lambda. Moreover (4) can be substantially smaller than a worst-intersection bound, since it averages reciprocal overlap survival against the exact edge intensity product weights.

The random-contamination regime of 318 still follows: nearly regular actual trace families with r,r_max=Theta(ln N), large degree and small pair-codegree after true physical errors satisfy these sharper conditions for a suitably small fixed p. But (3)–(4) are now the more intrinsic quantities to try verifying in a weighted geometric construction. One can also choose heterogeneous p_v to emphasize high-quality parts of a physical stock and de-emphasize artifact labels, provided the actual sampling-weighted regularity and overlap conditions still hold. Inactive labels cannot appear in the final returned net or stock, and are deliberately ignored in the maximum degree. Setting p_v=0 does NOT magically rescue an arbitrary leakage-heavy hypergraph; the remaining active traces must satisfy (1)–(6).

As in 318, a family of actual ordinary ball traces in R³ satisfying these conditions and with lambda_min=Theta(ln(N_final)), P comparable to source N, would give a thinned physical stock of size Theta(P) and full-log lower order at actual threshold Theta(lambda_min). More generally the theorem gives Omega(P) lower when the effective ratio is Theta(P/lambda_min), which is at least the full logarithmic order provided lambda_min grows at the corresponding logarithmic scale (and constants are appropriate). If actual source points and witnesses had logarithmic bits, restricting labels and using the same physical balls preserves those bits. We do not construct such a source family here.

This theorem is strictly about a geometric lower-bound transfer if actual incidence witnesses are supplied. The standard product inequality and weighted probability estimates themselves are not claims of novel algebra or external-open-problem solutions.

## 7. Independent exact controls

The native exact replay evaluates heterogeneous Bernoulli survival products and adjusted edge intensities on small nonuniform weighted hypergraphs including inactive labels, computes the exact Xi ratio via full subset enumeration and verifies its pair-overlap formula, checks the adjusted weighted active pair-load fractional-read constraints and exact weighted conditional star means, and validates the actual small-set inclusion-product inequality. The product-Holder inequality and lower-tail/union proofs above are analytical; the control does not claim to infer asymptotic probability bounds by enumeration.
