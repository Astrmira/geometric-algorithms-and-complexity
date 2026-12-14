# Angular reuse without exact repeated rays, for bounded test centers

Keep the [angular reuse notation](../c1-angular-reuse/README.md), with m≥2 positive radii r₁<⋯<r_m, Δ=min(r_{i+1}−r_i)>0 and R=r_m. Fix a **center restriction** ||c||≤C measured from the center of the data shells; ball radii ρ remain arbitrary. Partition the actual sites into any columns. In each column require only that the set of unit directions u of its sites has Euclidean diameter ≤δ, where

    C δ ≤ Δ²/R.

There may be several distinct directions on a given shell of the same column. Let w_{i,a} be the total actual weight on shell i of column a (zero for missing), W the total, V=m Σ_a max_i w_{i,a}, L=1+floor(log₂m). At threshold k the same two upper bounds hold:

    O((V/k) (1+log₂(mW/V))³),      O((W/k)(L²+G)),

where the second uses a bound <G on every run of missing shells within any column, including end runs. No comparison assumes a margin between the actual ball boundary and a site.

For N distinct sites of weight one and at most one per column per shell, V=mn with n columns. If m=Θ(log N), a full logarithm c₀(N/k)log N in the **center-restricted** family forces n=Ω(N). With unrestricted within-shell multiplicity it instead forces Σ_a max_i w_{i,a}=Ω(N). These conclusions hold for every eligible partition. For example, perturbing an exact-ray roster by angular chord distances ≤Δ²/(2CR) while keeping radii fixed suffices when C>0. This does **not** rule out a larger net caused by balls with centers beyond C. At δ=0 the restriction disappears.

## Strict gain toward the angular peak

Again f_i=(r_i+Q/r_i)/2 where Q=||c||²−ρ². A site r_i u hits iff c·u>f_i. At a minimum j of f, if j<m then f_j≤f_{j+1} implies Q≤r_j r_{j+1}, so for i≥j+2

    f_i−f_{i−1} = (r_i−r_{i−1})(1−Q/(r_i r_{i−1}))/2
                ≥ Δ(1−r_j/r_i)/2 ≥ Δ²/R.

If j>1 then f_j≤f_{j−1} implies Q≥r_j r_{j−1}. At i≤j−2,

    f_i−f_{i+1} = (r_{i+1}−r_i)(Q/(r_i r_{i+1})−1)/2
                ≥ Δ(r_j/r_i−1)/2 ≥ Δ²/R.

A tie between adjacent minima causes no problem; the estimates start two positions away. Crossing such a step toward j pays for the entire possible angular loss within a column since |c·(u−v)|≤Cδ. We will require this gain for movement between sites, not for reuse of the identical site.

## Robust representative rule

Use the bands 2d≤i−j<4d and restricted indices i>d for dyadic d as in the base proof; reflect indices on the other side. Let g be the maximum occupied backward distance in [1,d] **within the same column**, zero if there is none. This time use the largest dyadic b≤max(1,g), with q=d/b. In each aligned b-block starting at p, buy weighted angular nets on the **actual source directions** in that class, not nominal column centers. Each selected source direction has some originating label in the class and block. Choose one such label (if repeated, any will do). In the final net buy:

* the very same site if g=0, which forces b=1 and i=p;
* otherwise any actual site at index i−g in that source's column.

For a block meeting this query band, p−j≥2d−(b−1)≥d+1≥2. The second rule gives j≤i−g≤p−1 because g≥b. Thus for any selected source direction with c·u>f_p, its purchased direction v satisfies

    c·v ≥ c·u−Cδ > f_p−Δ²/R ≥ f_{p−1} ≥ f_{i−g}.

The first rule is exact. A genuine band hit always has c·u>f_p. Therefore a sufficiently heavy class inside the block is hit on the actual roster, even if the selected source does not itself belong to the queried band. In reflected order the second gain above gives the identical implication. Treat the peak and its neighbours using ordinary angular cap nets on each actual shell.

The class count 4q per band and the threshold allocation in §3 of the base proof are unchanged. For d≥2G each restricted position has g≥d−G+1>d/2 so q≤2. For q≥4 one has g<2b, hence no occupied index in [i−d,i−2b]. The first occupied h after i−d satisfies i−h<2b and its preceding gap is ≥d−2b+1. Each h,d pair receives at most 2b **shell indices**; even with repeated directions per shell the charge per index in this column is at most max_i w_{i,a}. The same dyadic summation gives Σ_d q W_{d,q,±}≤8V. Section 4 of the base proof finishes both bounds unchanged.

Run python3 -B check.py for exact finite checks including reflected and tie cases, actual rational perturbations, and repeated shell occupancies.
