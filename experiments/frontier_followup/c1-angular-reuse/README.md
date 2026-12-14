# Common angular columns on concentric shells: an all-ball reuse obstruction

Let r₁<⋯<r_m be positive radii about a common origin. The sites are any subset of the products r_i u, where u ranges over n distinct unit directions. Each direction has at least one site, with no regularity in the missing entries. Give each occupied site arbitrary positive weight w, total W. At threshold k (0<k≤W), select actual sites to hit every open ball of hit weight ≥k. Put L=1+floor(log₂ m).

* For **complete columns** the cost is O((W/k)L²), even with completely dependent weights. More generally if every run of missing entries within a column has length <G, including end runs, the bound is O((W/k)(L²+G)).
* The scale-sensitive bound (2) below applies without any gap control. In particular let V=m Σ_u max_i w_{iu} (zero for missing positions). A second bound is

      O((V/k) (1+log₂(mW/V))³).                               (1)

  For N distinct sites of unit weight V=mn and mW/V=N/n is the mean column size. No restriction on where the holes occur is used. Combining with independent shell nets and VC nets, use the **minimum** with O((W/k) min{m,log(2W/k)}) and the number of sites.

Thus even m=Θ(log N) shells, which can give the entire single logarithm at a chosen polynomial threshold without reuse constraints, cannot do so with **any diverging mean angular multiplicity**. In fact for m=Θ(log N) and unit weights a lower bound c(N/k)log N forces n=Ω_c(N): writing a=N/n≥1, (1) implies a≤C(1+log₂ a)³, hence a=O(1). All upper estimates hold for the same input at **every** k. They are neither a lower construction nor an unrestricted C1 upper bound. A generic perturbation destroying exact collinearity can remove the occupancy advantage.

## 1. Common order and peak

For a fixed noncentral ball with center c and radius ρ, a site r_i u hits exactly when

    c·u > f_i,       f_i=(r_i + (||c||²−ρ²)/r_i)/2.

There exists a minimizing index j such that f_i is nonincreasing up to j and nondecreasing thereafter: the function on positive radii increases throughout for nonpositive coefficient of 1/r, otherwise it first decreases and then increases. Either of two adjacent tied minima is valid. The equivalence also works with c=0 (a constant angular score). Consequently the admitting shells of any hypothetical direction form an interval, and all these intervals are nested. In particular in a complete product the directions admitted on ≥s shells have **the same s consecutive admitted shells**: use the s smallest thresholds, breaking ties so as to expand a consecutive interval from j. This is about admission, not weight, and need not hold for actual occupied positions after thinning. The proof below does not require uniform shell masses.

We use the linear weighted angular cap net: at weight h on directions of weight Z, O(Z/h) actual directions suffice, via the [3D halfspace theorem](https://arxiv.org/pdf/1012.1240#page=2). For arbitrary real weights, if h≤Z round down to rational multiples of a common quantum losing <h/2 total, split into equal copies, and hit at h/2. Coincident copies may be perturbed separately preserving all finitely many halfspace patterns of interest after strictification, then projected back. For h>Z take nothing.

## 2. Which shell can actually be bought?

Consider the side i>j first. For every dyadic d=1,2,4,…≤m, consider the indices with 2d≤i−j<4d. The following partition of the roster restricted to i>d at scale d is computed without knowing j. For each occupied (i,u), let g be the largest a∈[1,d] such that (i−a,u) is occupied, using g=0 when none exists. Define b to be the largest power of two ≤min(d,1+g); put q=d/b. Thus 1≤q≤d is dyadic. Sort the sites of this class by fixed aligned b-blocks of shell indices [lb+1,(l+1)b], truncated at m. For the opposite side use (i+a,u) instead and reflect the entire index order. Let W_{d,q,±} be the total weight per class and side, counting each direction with its actual multiplicities. Each side separately has Σ_q W_{d,q,±}≤W.

In a b-block starting at p choose one angular representative site for each direction in this class from among the indices i−g of its class members in the block. They are all ≤p since g≥b−1. Their indices can differ between directions. Use any of them. The bands 2d≤i−j<4d partition distances ≥2, leaving distance 1 for separate treatment. Now **every** b-block meeting this band lies wholly at i−j≥d+1, since b≤d. Hence **every** candidate recovery index i−g for that block lies in [j,p], irrespective of which direction the net chooses. At most 4q blocks meet the band. If a true hit occurs in the band, its angular score exceeds f_p by monotonicity. Buy an angular cap net on all directions in the class in that block, weighted by the sum of their class-member weights in the whole block. For any selected direction with score >f_p the purchased representative is a true hit, since its threshold is ≤f_p. No virtual site is used; the representative need not itself belong to the original band. The opposite side is identical in reflected order.

## 3. Price by scale

The peak and its immediate neighbours are handled using independent shell nets at k/6, costing O(W/k) once across all shells. If there are no positive-mass classes only the near-peak step is needed. Otherwise put S=Σ_{d,q,±} sqrt(q W_{d,q,±}). Give a class fraction α=sqrt(q W_{d,q,±})/S. Set the angular net threshold for each of its blocks to αk/(8q). If all purchases miss, the class contributes <αk/2 to the relevant band; the three near-peak shells contribute <k/2. Summing the prices over disjoint blocks within each class yields

    τ(k) ≤ O((W + S²)/k).                                        (2)

For a gap bound G, scales d≥2G have g≥d−G+1 at every i>d on the first side, so q≤2. The i>d restriction in the class definition is important here. Those scales cost O(L√W) in S. At d<2G use Σ_q sqrt(q W_{d,q,±})≤sqrt(2d W) by Cauchy–Schwarz and sum geometrically for O(√(GW)). This proves the first bound. In particular a complete roster has G=1.

## 4. Sparse columns: a one-time gap budget

Fix a direction and the first side. At ratio q≥4, a member has b=d/q and g+1<2b. Thus there are no occupied indices in [i−d,i−2b+1]. Let h be the first occupied index after i−d (not earlier than 1), so h≤i and i−h<2b. Its preceding gap Δ_h=h−h_prev, with sentinel h_prev=0, is ≥d−2b+1≥d/2 since i>d. For given h and d, at most 2b indices charge h. Summed over dyadic d≤2Δ_h their count is ≤8Δ_h/q. Since Σ_h Δ_h≤m in a column, after weighting by the largest site weight per column and summing,

    Σ_d q W_{d,q,±} ≤ 8V                (q≥4)

for each side with the indicated deletions.
Put T=V/W, 1≤T≤m, and H=1+log₂(m/T)≥1. These thresholds may be real; all sums run over the dyadic indices satisfying the displayed inequalities. On scales d≤T, Cauchy–Schwarz bounds the sum at one d on one side by √(2dW), giving O(√V) by geometric summation. There are at most H larger scales. On each larger scale q≤T costs O(√V) by the same inequality with T replacing d; if q=2>T it separately costs ≤√(2W). Finally, for each q>T with q≥4 there are at most H scales and the one-time gap budget bounds their sum of square roots by √(8HV). There are at most H such ratios. Therefore S=O(√V·H^{3/2}); inserting this in (2) proves (1).

Run python3 -B check.py for finite independent checks of guard availability, group incidence, the one-time charge, and the common-shell property.
