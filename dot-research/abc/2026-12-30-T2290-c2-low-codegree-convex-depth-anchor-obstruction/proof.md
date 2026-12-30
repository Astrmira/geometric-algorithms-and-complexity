# C2: exact convex-depth anchor obstruction under low co-degree and expensive-trace overlap laws

A coordinate-free restriction on actual Euclidean ball traces, independent of precision, ambient spread, or carrier support. First, bounded pair co-degree and high average incidence force almost all hit incidences to be vertices of their trace convex hull. Second, the exponential overlap law in main chapter 11-concentration forces very low convex deletion/Tukey depth throughout almost every expensive trace. A clearance-conditioned version also handles approximate hull containment.

All families below are families of **distinct actual stock traces**, not a multiset of geometrically different balls realizing the same subset. The finite stock consists of distinct positions; coincident positions can be merged first but we make no multiplicity claim for unmerged labels.

## 1. Fixed convex anchors

For p in a finite stock P⊆R^d and an allowed set T⊆P\{p} with p∈conv(T), choose a minimizer of

  V_p(T)=min {Σ_q λ_q||q-p||² : λ_q>=0, Σλ_q=1, Σλ_q q=p}.

The feasible convex-combination polytope is compact. An extreme minimizer has at most d+1 positive coordinates (the vectors (1,q) are linearly dependent if there are more, allowing a small nonzero signed feasibility move both ways). Fix one such support S_p(T) of at most d+1 labels for each needed T. If the problem is infeasible, the support is undefined.

For a ball's signed power f_B(x)=R²-||x-c||², any convex combination representing p has

  Σ λ_q f_B(q)=f_B(p)-Σ λ_q||q-p||².

If p∈conv(B∩T) for an actual open ball B, a hit witness gives f_B(p)>V_p(T). If B misses the whole fixed minimum support, its minimum witness gives f_B(p)<=V_p(T), contradiction. For closed balls hit inequalities become nonstrict and miss inequalities strict, giving the same result.

**Anchor property:** every such ball hits at least one label of the fixed set S_p(T). This is the elementary minimum-variance anchor principle established earlier for planar traces; here it is applied to unrestricted actual ball traces.

## 2. Low pair co-degree forces almost all hit incidences to be convex-extreme

Let F be any family of distinct actual ball traces A⊆P. Suppose every pair of distinct stock labels p,q co-occurs in at most lambda traces. A label p∈A is a nonvertex (non-extreme point) of conv(A) precisely when p∈conv(A\{p}); this includes points in relative interiors of the whole hull or of edges/faces that are not vertices, including affine-degenerate traces. A singleton trace has no such labels.

For each p set T=P\{p}. Every trace in which p is a nonvertex contains p and hits at least one label of the fixed support S_p(T) by Section 1. If this support is undefined then p is a global vertex and no such trace exists. Each fixed anchor pair co-occurs in at most lambda traces. Therefore p is a nonvertex in at most (d+1)lambda actual traces. Summing over all p produces the unconditional inequality

  Σ_{A∈F} |{p∈A : p∈conv(A\{p})}| <= (d+1)lambda N.        (1)

If F is r-uniform with average degree D=r|F|/N, the proportion of nonvertex hit incidences is <=(d+1)lambda/D. For any eta>0, at most a fraction (d+1)lambda/(eta D) of its traces contain at least eta r nonvertices. More generally the same mass-incidence statement uses D=Σ |A|/N, and the count of traces with at least h nonvertices is at most (d+1)lambda N/h.

In particular a bounded-co-degree, polynomial-average-degree family in the C2 open question would have almost every hit incidence at a true convex-hull vertex of its own trace, with no coordinate-bit assumption. This is a necessary geometric constraint, not a proof that convex-position traces have small nets.

## 3. Sparse-line consequences

If a trace A has a subset of at least m labels covered by <=s arbitrary affine lines, then all but at most 2s of those m labels lie between two other hits on one of those lines, hence are nonvertices of conv(A), even if A has additional off-line hits. Thus for any low-co-degree family with such subsets of sizes m_A,

  Σ_A max(0,m_A-2s) <= (d+1)lambda N.

For full traces covered by <=s lines, the fixed deep-line owner theorem gives another incidence bound. Take h=s+1 and eligible deep labels as in that theorem. Each stock label is eligible for at most s lines across actual valid query banks. For a fixed (p,l) pair, every inside-ball trace where it is a deep flag contains the actual nearest stock label to p on either chosen side of l, because the restriction to l is an interval. Therefore there are at most lambda such distinct traces (use any one fixed side-neighbor pair). In every full s-line trace there are at least |A|-2s(s+1) deep labels, counting each label only once even if multiple line flags are available. Consequently

  Σ_A max(0, |A|-2s(s+1)) <= s lambda N.

For fixed s and r>=4s(s+1), this yields D<=2s lambda. For an exterior sphere or affine full-line-union trace, any nonempty interval/ray components on a line include at least one of its two global stock extremes (the exterior of a bounded ball restricts to the complement of an interval; an affine halfspace to a ray or whole line). For a deep p those extreme labels are different from p. Replacing the single neighbor anchor by the two extremes gives the analogous bound with 2s lambda N for those two types. The general convex-anchor corollary above is often sharper for inside balls, especially when s is larger or the line-carried subset is not the whole trace.

## 4. Iterated anchors and the exponential overlap law

For p∈A define its convex deletion depth (equal to the discrete Tukey depth excluding p)

  d_A(p) = min{|U| : U⊆A\{p}, p not in conv(A\({p} ∪ U))}.

An empty remaining convex hull does not contain p. This is the minimum number of sites of A\{p} in a closed halfspace whose boundary passes through p: if such a closed side is removed, the remaining labels lie strictly on the opposite side; conversely if p is outside their finite convex hull there is a strict separating hyperplane, translatable to pass through p, and the deleted set contains its entire opposite closed side. Thus vertices have depth zero, and depth >=m+1 is precisely robustness of convex containment after deleting any <=m other labels.

Fix L>=1 an integer and p. Construct a deterministic sequence of stock anchor supports by S_{p,1}=S_p(P\{p}), then remove that support and take S_{p,2} on the remaining stock, and repeat for L steps. If any step is infeasible, then no actual trace A can contain p with d_A(p)>=(d+1)(L-1)+1: before that step at most (d+1)(L-1) labels have been removed, so robustness would supply a feasible witness. Otherwise all these L supports are disjoint and their union G_p has size <=(d+1)L. Every such depth-robust actual trace A hits at least one label of each support: its robustness gives a hit witness for p after the already removed labels, and Section 1 forces a hit in the next fixed anchor support. Hence |A∩G_p|>=L.

Assume now a probability law pi on distinct traces, each of size k, satisfies the exponential intersection condition appearing in main 11-concentration:

  Pr_{I~pi}(|I∩A|>=t) <= n^{-1}(ln n)^C exp(-lambda_0 t)

for every fixed trace A in the family and integer 1<=t<=k, with constants C,lambda_0>0. We do not assume pair co-degree here. Let E_p be the event that a sampled trace contains p of deletion depth >=(d+1)(L-1)+1. If pi(E_p)=m_p>0, condition on E_p and draw independent I,J. With u_x=Pr(x∈I | E_p), Cauchy-Schwarz gives

  E |I∩J∩G_p| = Σ_{x∈G_p} u_x² >= L²/|G_p|>=L/(d+1).

This overlap variable is at most (d+1)L. For L>=4(d+1) put t=floor(L/[2(d+1)])>=1. The elementary upper bound E X <= t+max(X) Pr(X>=t) gives

  Pr(|I∩J∩G_p|>=t | both E_p) >= 1/[2(d+1)^2].

Consequently some fixed actual trace A in the conditional support has at least this conditional probability of overlap >=t with J. Apply the assumed global overlap tail to that A:

  m_p <= 2(d+1)^2 n^{-1}(ln n)^C exp(-lambda_0 floor(L/[2(d+1)])).

(If t>k, robustness is already impossible; for relevant L we have L<=k.) Summing over all stock labels gives

  Pr(exists hit p with d_A(p)>=(d+1)(L-1)+1)
        <= 2(d+1)^2 (ln n)^C exp(-lambda_0 floor(L/[2(d+1)])).       (2)

The same sum bounds the expected number of such deep hits. Choosing L a sufficiently large constant multiple of ln ln(2n) makes the right side o(1), and permits any desired inverse-polylogarithmic tail by raising that constant. Thus almost every expensive-law trace has **every hit's convex deletion/Tukey depth O(ln ln n)**. If k is asymptotic to ln n and the chosen depth is a fixed positive fraction of k, the exceptional mass is polynomially small. The argument does not require a precision condition; only the stated overlap law and actual ball realizability. It can therefore be combined with the independent narrow local-direction concentration theorem whenever its own hypotheses apply. Shallow convex depth and narrow cone concentration do not, by themselves, assert a small strong net.

## 5. Clearance-conditioned approximate convex depth

There is a corresponding statement for near-nonvertices. Suppose all considered actual inside-ball queries have true Euclidean clearance >=eta>0 from their sphere to every stock label: |R-||q-c||||>=eta. Then every hit has power >=eta R and every miss <=-eta R. Fix a global approximation tolerance 0<=delta<eta/2 (for example eta/4). For p∈P and allowed T⊆P\{p}, minimize variance Σλ_q||q-p||² over convex combinations with barycenter y satisfying ||y-p||<=delta. If feasible, choose a minimum witness; its support can again be taken at most d+1, by fixing the minimizing barycenter y and selecting an extreme minimizer of that affine-constrained finite LP. If a query has p as a hit and dist(p,conv(B∩T))<=delta, choose a corresponding hit witness with variance v_1 and barycenter p+e_1. The fixed minimum witness has variance v_0<=v_1 and barycenter p+e_0, with ||e_i||<=delta. If the entire fixed support is missed, averaging powers yields

  f_B(p)+2(c-p)·e_1-v_1 >= eta R,
  f_B(p)+2(c-p)·e_0-v_0 <= -eta R.

Subtracting and using ||c-p||<=R gives 2eta R<=4R delta+(v_0-v_1)<=4R delta, impossible. Thus the fixed approximate anchor must be hit.

All consequences above now hold replacing exact convex containment by distance <=delta, including (1) for approximate nonvertices and the iteration in Section 4 for robustness of approximate containment after specified deletions. The approximate deletion depth is the least number of other labels whose removal makes the hull distance exceed delta (empty hull means infinite distance). It need not equal the ordinary Tukey depth. This variant genuinely requires a **uniform lower clearance** and a fixed tolerance small relative to it, or an equivalent per-query normalized power-margin condition. The log-bit/narrow-cone estimates in the monograph do not automatically give such a comparison of scales, and we make no near-convex conclusion without it.

## 6. Exact controls

The companion replay uses actual rational inside-ball traces and exact convex witness LPs, counts pair co-degree and actual nonvertex labels, checks fixed and iterated anchor properties, tests convex deletion depth and the conditional-overlap inequality on finite trace laws, and provides an actual clearance-positive near-vertex example distinct from exact hull membership. These controls verify the structural mechanism, not a resolution of the unrestricted C2 lower-bound or low-co-degree existence question.
