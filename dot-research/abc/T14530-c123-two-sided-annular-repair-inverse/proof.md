# 293. Two-sided annular obstruction to missed heavy ordinary balls

This is a partial structural inverse for C1/C2, not a resolution of the original unrestricted strong-net lower/upper problems. It combines the physical nonconvex shallow-region dictionary of 288/290, the sharp deletion-tolerant sampling theorem of 289, and ordinary bounded-VC strong nets. After a relatively small sample-and-repair net, any still-unhit heavy ordinary ball must have simultaneously many original labels near ITS INNER boundary and many sample labels just OUTSIDE its boundary. The latter is a sample-specific outer-halo obstruction, rather than the usual inward-clearance condition alone.

Let P⊂R^d be N distinct points, fixed d>=2. The ranges in this theorem are ordinary OPEN Euclidean balls. Write ell for the heavy-label threshold (ell>=4d), R=N/ell, fix 0<eta<1, and set A=O_d((1-eta)^(-(d-1)/2)). Choose a nonnegative integer b, put m=ceil(R) and assume m-1>=4(d+b) (in particular m>b). There exist a sample Q⊂P of m labels and a set H containing Q with

    |H| <= O_d(A R (d+b+1) log(2+d+b)),                           (1)

such that every open ball B=B(x,r) with |P∩B|>=ell and H∩B=empty obeys BOTH

    |P∩B(x,eta r)| < ell/2,
    |Q∩B(x,r/eta)| >= b+1.                                      (2)

Consequently at least ell/2 of its original interior labels lie in the inward annulus B(x,r) without B(x,eta r), and at least b+1 sample labels lie in the outward annulus B(x,r/eta) without B(x,r) (all those sample labels are outside the missed open ball). We give the explicit randomized construction and expected repair budget. The structural conclusion itself holds deterministically for every constructed sample and its valid local nets.

## 1. Global shallow regions from one sample

Choose Q uniformly of size m. For every p∈Q build the compressed rank-(b+1) global elementary palette of 290 from the A sampled Lorentz directions. Each retained program is one true elementary tangent ball or through-p open halfspace, physically empty of all but at most b sample labels, and its conflict list L_i consists of ORIGINAL UNSAMPLED labels P without Q strictly inside that region.

For any query center x and p having at most b strictly closer sample labels, the p-palette covers the entire open ball B(x,eta||x-p||), by 288/290. By inversion and Helly at most d of those regions cover that whole target. The individual regions can come from different deletion cells; their coverage is of the union of admissible center cells. No common query deletion set is required here.

Conditional on p∈Q, each retained optimizer is an ordinary symbolic Lorentz optimizer of some deletion subproblem of the uniform m-1 optional sample constraints. Section 1 of 286 identifies the physical unsampled conflict list with (finite case), or as a subset of (recession case), the ordinary LP-type violators outside the sample. The completely general sampling theorem of 289 therefore gives the unsampled list-length tail uniformly for EACH such sampled program:

    Pr(|L_i|>=h | p∈Q)
       <= min{1, 8^(d+b) exp(-(m-1)h/(2(N-1)))}.                 (3)

No arbitrary Delaunay-vertex replacement is used, because its larger conflict list need not satisfy this tail. No distributional assumptions on P or affine-rank assumption on Q are needed; all geometry is elementary actual tangent regions as in 290.

## 2. Local strong-net repair and the expected budget

Set t=floor(ell/(2d)), which satisfies ell/(4d)<=t<=ell/(2d) by ell>=4d. For each retained elementary region conflict list L_i of M_i original unsampled labels, if M_i<t add nothing; otherwise choose a local strong net H_i⊂L_i hitting every ordinary open ball whose trace on L_i has at least t labels. By the ordinary finite-VC epsilon-net theorem in fixed d, this is possible with

    |H_i| <= C_d (M_i/t) log(2+M_i/t).

Here we apply the theorem to the original finite subset L_i and the same actual ordinary ball ranges, not to artificial labels or to conflict-region shapes as ranges. The known VC dimension of ordinary d-dimensional balls is d+1; a finite fixed-dimensional constant suffices. The foundational reference is Haussler–Welzl, *Epsilon-nets and simplex range queries*, Discrete & Computational Geometry 2 (1987), 127–151, https://doi.org/10.1007/BF02187876. The result is existential for deterministic H_i chosen from each realized list. No claim is made here about the fastest construction/verifier of the local nets.

Let H=Q union all H_i. To bound its size define X_i=M_i/ell and s=d+b. Since m=ceil(N/ell)>=2, we have m-1>=N/(2ell). Equation (3) gives

    Pr(X_i>=u | p∈Q) <= min(1, exp(s ln 8-u/4))

for real u>=0, by rounding h=ceil(ell u). (Rounding only strengthens this upper bound.) Also M_i/t<=4d X_i, so its local-net size is bounded by C'_d X_i log(2+X_i), with zero-list interpretation. For completeness the tail implies

    E[X_i log(2+X_i) | p∈Q] <= C (s+1) log(2+s).

Indeed split the nonnegative tail integration at u_0=8(s+1)ln 8. The contribution below u_0 is at most u_0 log(2+u_0); above u_0 the probability bound is at most exp(-u/8) and the derivative of u log(2+u) is at most log(2+u)+1, whose integral against that fixed exponential tail is bounded by an absolute constant. No independence of region lists is used.

Sum over m present sites in expectation (conditioning on each p∈Q), A angular programs each, and add |Q|=m=O(R). This gives

    E |H| <= C_d A R (d+b+1) log(2+d+b).                         (4)

Repeated labels in different local nets can only reduce the union size. A realization with the bound (1) exists. One may also obtain an explicit constant-probability upper bound by Markov or use a sample acceptance check, but (1) is stated as existence and (4) as expected output size. It does not imply that building or verifying every local net takes this many operations. The stronger all-sample-index arithmetic from 290 concerns conflict list construction, not local net generation.

## 3. A local-net transfer principle

For a given sample Q and its constructed H as above, let B be any ordinary open ball with H∩B=empty, so Q∩B=empty too. Suppose a subset of at least d t unsampled labels inside B is covered by at most d retained elementary regions. Their unsampled conflict lists contain these labels in their union. Pigeonhole gives at least t such labels in one list L_i, even if lists overlap. Since B is itself an ordinary ball, its trace on L_i then has at least t labels, and H_i hits B, contradiction.

A variant applies when the covered subset lies inside a smaller ordinary open ball B_0⊂B with enough labels. Either use the actual B trace, or the B_0 trace to hit B. Strict membership and open balls are preserved throughout. The region union may contain external labels, but that is harmless because a LOCAL strong net hits the actual B trace within the corresponding list, not an arbitrary point of the larger region. This is precisely why a cover by larger empty regions alone would not have sufficed to derive a strong net.

## 4. Inner obstruction

Assume B=B(x,r) is open, H∩B=empty and has at least ell original labels. Its radius cannot be zero. Take any true nearest sample site p to x and put D_Q=||x-p||. Since Q∩B=empty, D_Q>=r>0. The p-palette covers all of B(x,eta D_Q), hence all of B(x,eta r). That ball has no sampled labels because it is inside B.

If P∩B(x,eta r) had at least ell/2 labels, it would have at least d t because d t<=ell/2. Section 3 would give a contradiction. Therefore

    |P∩B(x,eta r)| < d t <= ell/2.

This is the usual deep-interior obstruction for a missed heavy range, but obtained from the same repair net as the outer obstruction below.

## 5. Outer sample-halo obstruction

If |Q∩B(x,r/eta)|<=b, take a sample site p whose distance is the (b+1)st smallest sample distance, with any permitted cutoff tie. Then ||x-p||>=r/eta and p has at most b strictly closer sample sites. By the global compressed rank-(b+1) palette, the entire open B(x,eta||x-p||) is covered by at most d retained regions. It includes B(x,r), even when equality holds, since both targets are open.

All ell or more original labels of B are unsampled, and at least d t of them exist. Section 3 again contradicts H∩B=empty. Hence |Q∩B(x,r/eta)|>=b+1. As H contains Q, all these sample labels lie outside B(x,r). They are genuine labels in the annulus from radius r inclusive to r/eta exclusive. This statement uses a rank-wide shallow palette rather than an artificial sample query centered on a pre-specified site, and does not depend on the unselected sample labels' exact interior conflicts in individual regions. Their unsampled lists are the relevant objects.

Together these prove (2) for every missed heavy ball of the same repaired stock. There is no per-ball probability union bound and no independence assumption about a ball selected adaptively after constructing H.

## 6. Consequences and careful limitations

For every heavy ball whose OUTER added annulus contains at most b original labels, this same H is already a true strong net: if B were missed then its expansion's sample labels all come from those at most b halo labels, impossible by the outer obstruction. This includes bounded absolute outer-halo leakage even when a large fraction of the ball's labels are arbitrarily close to its own boundary. The analogous interior guarantee holds for any heavy ball having ell/2 labels in the shrunken inner ball. At fixed d,eta,b the repair budget is linear in R for either of these geometric subfamilies. In the zero-extra-halo case one may also view the expanded ball as having a deep-interior trace, consistent with prior inward-clearance theorems.

For a sequence of hypothetical or known log-hard stocks with tau_ell(P)>=c R ln R for some fixed c>0, choose fixed eta and b growing as

    b = floor(alpha ln R / ln(2+ln R)),

where alpha>0 is sufficiently small depending on c,d,eta and the constant in (4). For large R this satisfies m-1>=4(d+b). Since b log(2+b)=O(alpha ln R), the expected repair size may be made at most (c/2)R ln R. There exists a sample/repair realization of that size that cannot hit every heavy ball. Any missed heavy ball in that realization has the simultaneous inner-annular ell/2 mass and at least Omega_{c,d,eta}(ln R/ln ln R) distinct sample labels in its OUTER relative annulus, despite containing no sample label inside. By Markov the choice of sample can alternatively be made with a constant lower bound on the probability that its repair budget is smaller than tau_ell, hence the existence of such a witness on that event.

This is a structural statement about how log-hard ranges evade a small randomized spatial repair. It is not a bound of Omega(ell ln R/ln ln R) on the ORIGINAL outer-halo population: Q is selected randomly but the bad ball is chosen after seeing it, so one cannot rescale its sample count as though that ball were fixed independently of Q. Nor does the statement rule out a small strong net in general or prove any missing C1/C2 proposition. A proof that original halo population is necessarily larger, or that heavily sampled halos themselves admit further cheap repairs, would require additional geometric/empirical-process arguments. We preserve the distinction explicitly.

The finite trace of a closed ball may be strictified by a small radius enlargement when necessary, but the exact annular counts above are stated for the original OPEN physical ball only. One should not silently transfer the precise same-radius boundary statements to all closed-ball queries.

## 7. Relation to the ongoing geometry program

Prior 238-type robust relative-clearance results already exploit deep interior labels and may have stronger logarithmic dependence on the clearance parameter. This packet adds a simultaneous *outer-halo rank* inverse derived from the new compressed sampled elementary-region construction and the linear general sampling-with-removal bound. It uses no external geometry assumptions on the stock, and its key output is the two-sided annular obstruction, not an asserted improved all-clearances net-size bound. The A dependence is the square-root angular dictionary's O_d(delta^(-(d-1)/2)), which can be larger than logarithmic clearance bounds in other methods.

Native controls use fixed physical small stocks, genuine shallow tangent-region lists and exact trace repairs on finite axis-query banks, and check both deterministic transfer implications (including inner-only and outer-only forced cases). All heavy sample-empty ranges in these tiny repaired banks were hit, so they are not empirical missing-net examples. A separate actual annular configuration demonstrates both inward/outer counts and a single global shallow region missing the interior cluster; it is not asserted to survive a complete repair dictionary. The tail-integral arithmetic is checked separately. The analytic sample tail and VC-net theorem supply the general existence/expectation, not those small finite examples.
