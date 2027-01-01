# A4 global effective-hidden mass barrier from weighted sampling and convex shallow-pair counts

The new result is a global structural necessity for improving the all-visible constant, not another fixed-projection obstruction. The old hidden-only convexification theorem gives M≥c(1−h), where h is literal hidden-label mass and c=1/2−1/√12. This can be vacuous if almost all original sites are hidden by tiny blockers. The theorem here replaces that binary property by the distribution of *singleton downward depth*, and remains effective even when h≈1.

## 1. Necessary finite inequality

Let a finite stock have normalized positive weights, in R³ with arbitrary projections/heights. Write

    a(p)=min downward cap mass containing p,
    M=max_{p≠q} min downward cap mass containing p,q,
    θ_m=E_{p∼w}[(1−a(p))^(m−1)].

Singleton support has M=1 by the usual repeated-pair convention and is trivial. For integers m≥3 and k≥1 define

    g_k(x)=0                              if x≤r_+(k),
          =(x²−(6k+1)x+6k(k+1))/2          if x>r_+(k),

where r_+(k)=(6k+1+√(12k²−12k+1))/2 is the larger root of the polynomial above. This function is convex and nondecreasing on x≥0.

**Theorem.** For m≥3 and 1≤k≤m−2,

    g_k(m θ_m) ≤ binom(m,2) Pr[Bin(m−2,M)≥k].           (1)

This is a necessary relation between the maximum pair depth and the entire singleton depth distribution on the original stock, without any visibility or projection assumptions.

### Proof

Fix a strict minimum containing downward cap for every original singleton and distinct pair (a small intercept adjustment realizes any closed finite trace strictly). Draw m independent original labels with replacement. For a repeated pair of labels use the chosen singleton cap; its mass≤M, since any distinct pair including that label has mass at least its singleton mass. After sampling, perturb the m copies into full projected/lifted general position, preserving simultaneously all of the finitely many original strict witness signs on these copies; this is possible for each sample, even if multiple copies coincide initially. Our bounds involve only indicated witness traces and therefore remain valid under this perturbation.

Let H count the lower-visible labels of the perturbed sample. Conditional on the original label p at a sample position, the other m−1 samples all avoid its singleton witness with probability (1−a(p))^(m−1). When that event occurs the preserved cap trace isolates the sample position strictly, hence that copy is lower-visible. Thus

    E H ≥ m θ_m.                                       (2)

Now let D be the number of unordered pairs of sample positions that admit a downward cap with at most k+1 sample labels. For a fixed pair of positions, condition on its original labels. Its chosen pair cap has probability mass≤M and includes the endpoints, so among the other m−2 draws its population count is binomial with parameter≤M. Consequently

    E D ≥ binom(m,2)(1−Pr[Bin(m−2,M)≥k]).              (3)

We also need an upper bound on D for each *individual* sample. Restrict the perturbed sample to its H lower-visible vertices. Any pair among these H which is shallow (contained in ≤k+1 labels) on the full sample is still shallow on the restricted stock. All these restricted points are in convex position in R³ and strictly lower-visible. Any strict containing downward cap can be moved to a plane through both its endpoints without adding excluded labels: move slope toward a direction exposing its currently higher-score endpoint until the two endpoint scores tie, keeping that endpoint below all outside labels by affine interpolation. Thus the pair qualifies at two-sided plane depth at most k−1 on the restricted stock.

The prior sharp-count upper bound of Ramos–Viaña (2009), used in Edelsbrunner–Garber–Saghafian–Welzl arXiv:2611.19600v1 §3 eq. (4), gives at most 3kH−3k(k+1) such pairs in convex position (for the relevant k<H/2). Whenever H>r_+(k), this hypothesis holds (r_+(1)=4; for k≥2 the root>3k≥2k). Hence at least

    binom(H,2)−3kH+3k(k+1)=g_k(H)

sample pairs among the visible subset are not shallow. If H≤r_+(k) the bound 0 is automatic. In all cases D≤binom(m,2)−g_k(H). Combine with (3), then use Jensen and monotonicity with (2):

    g_k(m θ_m) ≤ g_k(E H) ≤ E g_k(H)
          ≤ binom(m,2) Pr[Bin(m−2,M)≥k].

This proves (1). The use of a convex subset and count bound does not assume that the *whole* perturbed sample is convex.

## 2. Explicit corollaries: average and tail of singleton depth

For M≤b put

    B=Pr[Bin(m−2,b)≥k],
    Q=(6k+1+√(12k²−12k+1+4m(m−1) B))/(2m).

Solving (1) on the monotone branch gives θ_m≤min(1,Q). We will use Q<1. Jensen for the convex scalar function (1−x)^(m−1) on [0,1] gives θ_m≥(1−E a)^(m−1). Therefore

    E a ≥ 1−Q^(1/(m−1)) ≥ (1−Q)/(m−1).                (4)

The second inequality is concavity of x^(1/(m−1)) with tangent at x=1. More strongly, for any threshold t∈[0,1),

    w{p:a(p)>t} ≥ 1−Q/(1−t)^(m−1).                    (5)

Indeed points with a≤t alone contribute at least w{a≤t}(1−t)^(m−1) to θ. Taking t=(1−Q)/(2(m−1)) and Bernoulli inequality yields

    w{p:a(p)>(1−Q)/(2(m−1))} ≥ (1−Q)/(1+Q).            (6)

All of these concern true singleton cap depths including the label's own weight, not a count of labels hidden in an arbitrary fixed lift.

## 3. Global consequence at c

Let c=1/2−1/√12=(3−√3)/6. Suppose M≤b=c−ε with 0<ε<c. Take

    k=ceil[(c−ε/2)m].

Choose m large enough that k≤m−2 and

    m≥8(1+c/2)/ε,
    m−2≥(4/ε²) ln(8c/ε).

Then k/(m−2)−b≥ε/2. The binomial upper tail has the elementary Hoeffding bound B≤exp(−(m−2)ε²/2). The square-root inequality √(A+C)≤√A+√C and 12k²−12k+1≤12k² show

    Q ≤ (3+√3)k/m +1/(2m)+√B
      ≤ 1−ε/(2c)+(1/c+1/2)/m + exp(−(m−2)ε²/4)
      ≤ 1−ε/(4c).

With m=O(ε^-2 log(1/ε)), (4) gives E a≥ε/(4c(m−1))=Ω(ε³/log(1/ε)). Equation (5), or (6) using the explicit Q bound, also implies

    w{p:a(p)> ε/[8c(m−1)]} ≥ [ε/(4c)]/[2−ε/(4c)].

This is positive probability mass on sites with a fixed strictly positive singleton depth, depending only on the desired improvement ε and not on the size of the original stock. In particular for any sequence of normalized stocks with E a→0, liminf M≥c. The literal mass of non-exposed labels may still tend to one in that limit: singleton depth can go to zero because every site is only very weakly hidden. Thus the new restriction is stronger than a statement merely about the binary hidden mass.

## 4. Exact finite certificates using Chernoff

The accompanying verifier gives reproducible rational consequences for several b<c. For rational b=A/D, N=m−2, and k>bN, the standard binomial Chernoff bound is the explicit rational

    B ≤ T=(A N)^k ((D−A)N)^(N−k) /
            [(D k)^k (D(N−k))^(N−k)].

For a candidate rational q=qn/qd with mq>r_+(k), verify by exact integer comparison that g_k(mq)>binom(m,2) T. Then θ_m<q by (1), so (4) and (6) hold with q in place of Q. No numerical binomial probability evaluation or floating point square root is needed in replay.

For example b=1/5, m=38463,k=7970, q=983305/1000000 yields the certified lower E a≥16695/38462000000≈4.34×10^-7, and at least (1−q)/(1+q)≈0.8417% probability mass has a(p)>(1−q)/(2(m−1))≈2.17×10^-7. These constants are conservative but strictly independent of stock size. All eight rows have exact power comparisons in the verifier.

## Scope and sources

This new inequality combines weighted sampling with the convex-position shallow-pair bound already in Ramos–Viaña, "Depth of segments and circles through points enclosing many points: a note", Comput. Geom. 42 (2009), and Edelsbrunner et al., arXiv:2611.19600v1 §3 eq. (4). Main chapter 17-segment uses a different 16-sample three-cap count for arbitrary stocks to obtain its unconditional bound ≈.0875; that prior result is not replaced by the present necessary-structure inequality. Here arbitrary stocks are allowed, but no better unconditional global δ↓ constant is claimed. Any genuine improvement below c must involve sites of positive *individual* cap depth, not merely changing many exposed sites to very slightly hidden ones. This supplies a quantitative target for future construction and extremal analysis.
