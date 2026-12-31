# A1: exact radius-ordered one-pass collective pruning is asymptotically suboptimal

## 1. The precise policy and result

Work in the original Euclidean all-real-external-query λ-sink model at one fixed source x=0. Write β=λ^{-1}∈(0,1), ε=1−β and α=1−β². Every candidate is an actual nonzero station p. Process candidates in nondecreasing physical radius ||p||, with no tie ambiguity in the lower construction. Start with empty selected set S. For each candidate p, retain p exactly when there exists an actual query q such that
    ||q−p||<β||q||,     ||q−u||≥||q|| for every u∈S.               (1)
This is the exact joint all-query coverage test against the entire previously selected row, NOT a pairwise heuristic. It is equivalent to the open Apollonius bad ball of p intersecting the closed sink cell of S. No prior kept label is deleted in this exact policy. Once each p has been tested, the row indeed has λ-sink quality: bad queries for an ignored p already had an improving selected label when p was ignored, and later labels only help.

The policy's worst retained degree in the plane is **Θ(ε^{-1})**, whereas the unrestricted optimum is Θ(ε^{-1/2}) (T4450/T4610). More generally in dimension d≥2 its upper is
    O_d(min{ε^{−(d−1)}, ε^{−(d+1)/2}})
and its lower is Ω_d(ε^{−d/2}). The lower stocks have strictly increasing actual radii in a narrow shell [1,1+ε/1000], true unit-sphere angular geometry before a tiny radial perturbation, and explicit actual queries strictly beating the source while no earlier actual label improves. The statements for d>2 are bounds, not a claimed matching exponent. The upper and lower concern this defined radial-order append-only policy, **not a lower bound on HNSW or every greedy graph builder**.

A useful back-deletion distinction: in each lower stock EVERY new label is forced to be admitted if coverage is required after processing it, even if arbitrary past labels may be removed or reintroduced. But this doesn't force final large degree with deletion. In fact, in the planar lower family an explicit online anchor/frontier policy maintains the sharp degree of O(ε^{-1/2}) at every prefix using at most ONE older-label deletion per arrival. Thus the bad final-degree result is genuinely append-only; the cumulative admissions/deletions distinction is stated below.

## 2. Two general upper bounds for the append-only policy

Suppose p_i was previously selected and p_j is processed later, with r_i≤r_j. Write u_i=p_i/r_i and u_j=p_j/r_j. The bad open ball for p_j has center p_j/α and radius β r_j/α. Over its closure, the minimum of q·p_i is
    r_i r_j (u_i·u_j−β)/α.
A point q strictly inside gives a strictly larger value (nonzero linear objective). If ||u_i−u_j||≤ε, then
    u_i·u_j≥1−ε²/2=β+α/2.
Therefore every bad q for p_j has q·p_i>r_i r_j/2≥r_i²/2, i.e. p_i already strictly improves it. The policy cannot retain p_j. All retained unit directions are pairwise chord-separated by >ε. Standard disjoint spherical cap packing gives O_d(ε^{−(d−1)}) retained directions in fixed d.

For an independent upper, write u_i=p_i/r_i and let K_j be the convex hull of 0 and the first j retained unit directions. If the next retained p_j has a witness q in (1), scale q by r_j to v=q/r_j=T e with T>0, ||e||=1. For every earlier retained i,
    v·u_i≤r_i/(2r_j)≤1/2.
Meanwhile the actual bad condition implies
    α T²−2v·u_j+1<0,
hence
    e·u_j−h_(K_(j−1))(e) > αT/2 > ε/2.
For the last inequality, the triangle inequality for the bad query gives 1<(1+β)T, and α/(1+β)=ε. The artificial 0 is included in K and satisfies the same upper support inequality.

The nested convex bodies K_j+B(0,1) all lie in B(0,2). At each retention, the new body contains B(u_j,1) while the preceding body lies in e·z≤h_(K_(j−1))(e)+1<e·u_j+1−ε/2. Hence the body gains at least a spherical cap of height ε/2 of this unit ball. Its d-dimensional volume is Ω_d(ε^{(d+1)/2}), because over depth s∈[0,ε/2] the tangent cross-section radius sqrt(2s−s²)≥sqrt(s). These gained parts have disjoint interiors along the nested sequence, and total volume is bounded by Vol B(0,2). This proves O_d(ε^{−(d+1)/2}). No smoothness of the actual convex hull or assumptions on physical radius ratios are used. Together with the pair packing this proves the stated min bound. For d=2 the first bound is the stronger O(ε^{-1}).

## 3. Real multi-dimensional lower stock

Fix d≥2, let m=d−2, integer L≥8, ε=L^{-2}, β=1−ε. This sequence is enough for the small-ε asymptotic, and all coordinates below are rational. For arbitrary small ε between two consecutive such values, the same grid prescription with rational spacing comparable to sqrt ε gives identical fixed-d orders; alternatively the lower for the worst-degree exponent follows directly along this sequence. Explicitly one can use L=ceil(1/sqrt ε) and longitudinal spacing 8ε with denominator if ε rational; the real-coordinate construction works for any real ε≤1/64 with transverse spacing 2sqrt ε. The finite exact controls use the rational sequence exclusively.

Let
    t_j = 8 ε j,    0≤j≤floor(1/(32ε)),
    (c_j,s_j) = ((1−t_j²)/(1+t_j²), 2t_j/(1+t_j²)).
These unit directions have longitudinal angle θ_j=2 arctan t_j in [0,2 arctan(1/4)]⊂[0,π/4), and consecutive angular gaps at least (32/17)·8ε=256ε/17, since the derivative is 2/(1+t²) on [0,1/4].

If m>0 take all transverse parameters ρ=(2k_1/L,...,2k_m/L) with integers 0≤k_l≤floor(L/(8m)), so ||ρ||≤1/4. For m=0 take the single empty vector. Stereographic projection gives unit vector
    (a_ρ,b_ρ) = ((1−||ρ||²)/(1+||ρ||²), 2ρ/(1+||ρ||²)).
Its first component a_ρ≥15/17>3/4. Define the actual unit directions in R^d
    u_(j,ρ) = (a_ρ c_j, a_ρ s_j, b_ρ);
    τ_j = (−s_j,c_j,0,...,0).
They are actual unit vectors with τ_j perpendicular to u_(j,ρ). Enumerate labels in increasing j, arbitrary fixed order within each transverse layer. Total
    N=(floor(L²/32)+1)(floor(L/(8m))+1)^m
when m≥1, and N=floor(L²/32)+1 for m=0. Hence N=Θ_d(L^d)=Θ_d(ε^{-d/2}) as L→∞.

The query for direction u=u_(j,ρ) is the actual rational vector
    q=(1/2+ε)u+(1/2)τ_j.
Its norm squared is (1/2+ε)^2+1/4≤41/64<1 for ε≤1/8. Against p=u the actual squared bad surplus is
    ||q−u||²−β²||q||² = α||q||²−2ε
                        ≤ −23ε/32 <0.                            (2)

Every direction from an earlier longitudinal layer i<j has
    τ_j·u_(i,ρ')=−a_ρ' sin(θ_j−θ_i)
                 ≤−(3/4)(θ_j−θ_i)/2.
Here angular differences≤2 arctan(1/4)<π/4 and sin x≥x/2 on this range. Therefore
    q·u_(i,ρ') ≤ 1/2+ε−(3/16)(256ε/17)
                 < 1/2−ε.                                        (3)
This holds irrespective of the transverse parameter: we used only u·u'≤1 and the strictly negative longitudinal tangent.

For an earlier DISTINCT transverse direction in the same layer, τ_j·u'=0. The exact spherical stereographic chord formula gives
    ||u−u'||= 2||ρ−ρ'||/sqrt((1+||ρ||²)(1+||ρ'||²))
             ≥ (32/17)(2/L) = (64/17)sqrt ε.
Its squared value is >14ε. Hence u·u'<1−7ε, and
    q·u' < (1/2+ε)(1−7ε) ≤ 1/2−ε.                                 (4)
Thus every earlier actual unit-radius label has squared sink clearance
    ||q−u'||²−||q||² = 1−2q·u' > 2ε.
Both mechanisms are essential: longitudinal progression gives a first-order loss, while transversal separation gives a second-order loss of the same order.

Finally introduce strictly increasing physical radii
    p_i = r_i u_i,    r_i=1+i ε/(1000N), i=0,...,N−1
in this enumeration. All radii are distinct and <1+ε/1000. With ||q||<1, replacing any unit candidate u by r u changes its squared distance to q by
    (r−1)(r+1−2q·u),
whose absolute value is <5ε/1000=ε/200. So both strict bad surplus (2) and strict sink clearances (3),(4) survive with ample slack. At every arrival i, its explicit q_i is λ-bad for p_i and has STRICTLY larger distance to every earlier actual station than to source 0. Every earlier subset thus fails to cover that q_i. This proves each new label must be appended by the defined policy, despite a globally optimal-degree graph having O_d(ε^{−(d−1)/2}) degree from T4610. In d=2 the count N=Θ(ε^{-1}) meets the packing upper, showing an exact loss of a square-root factor.

## 4. Explicit planar small row and effect of allowing limited back-deletion

For the planar family (m=0), let integer stride h=max(1,floor(L/16)); choose anchor indices which are multiples of h plus the last processed index. Every two consecutive retained angular directions have difference at most
    2·8ε h ≤ sqrt ε
when h≥2; if h=1 every original label is selected. Because inversion of r_i u_i is w_i=u_i/r_i, the inverted hull of the two endpoints a,b and 0 contains both equal-smaller-radial points u_a/(1+ε/1000),u_b/(1+ε/1000). For an intermediate angular direction u_i, their chord has a radial intersection of length at least cos((θ_b−θ_a)/2)/(1+ε/1000), because its distance to 0 is at least that value. This is at least (1−ε/8)/(1+ε/1000)≥1−ε/2. Thus
    (1−ε/2) w_i ∈ conv(0,w_a,w_b)
for every omitted actual label (all ||w_i||≤1).

To show this convex containment suffices for true λ-sinks, put b0=1−ε/2=(1+β)/2. For any q≠0 which is a sink of the retained actual labels, all q·w_selected≤1/2. The containment gives q·w_i≤1/(2 b0)=1/(1+β). If z=||p_i||/||q|| and c is cosine between p_i and q, then c≤z/(1+β), also c≤1. For 0<z≤1+β,
    ||q−p_i||²/||q||² ≥ 1 + z² − 2z²/(1+β) ≥ β².
For z≥1+β use c≤1 to get (z−1)²≥β². This proves the true all-query factor. The exact control separately checks every scaled w_i by BigInt triangle convex coefficients in the actual inverted hull.

The final small row has at most ceil((N−1)/h)+1=O(L)=O(ε^{-1/2}) labels. More importantly the rule works at EVERY prefix without looking into the future. On arrival p_j retain it and discard the previous frontier p_(j−1) if j−1 was not an anchor; never discard anchor multiples of h. There is at most ONE deletion of an old label per arrival, all intermediate gaps meet the bound, and each prefix has sharp degree. This exhibits the distinction between changing the policy and merely making its coverage test exact.

For any online rule that is required to ensure prefix λ-quality using only already arrived actual labels, every new label of the lower stock must be PRESENT immediately after its own arrival: the explicit q_i defeats all earlier labels, regardless of which were retained or later reintroduced. Thus even arbitrary back-deletion cannot avoid at least N admissions over this stream. To finish with order-optimal O_d(ε^{−(d−1)/2}) degree requires at least N−O_d(ε^{−(d−1)/2}) deletions (by label set size accounting starting from empty), which is Ω_d(N); any policy with o(N) allowed total back-deletions keeps asymptotically bad final degree on these stocks. A constant number per arrival can be enough (the planar rule uses just one here). No final-degree lower bound is claimed for a policy with unrestricted or sufficient back-deletions, or a general impossibility of constant recourse.

## 5. Independent exact controls

The standalone BigInt-rational replay constructs every actual stock from the exact longitudinal/transverse stereographic formulas, strictly perturbs actual radial lengths in order, and checks actual unit directions/tangent vectors, increasing radii, all physical bad distance inequalities, and all actual earlier-label sink comparisons (including same and earlier longitudinal layers). It separately checks the unperturbed strong margins and exact convex-hull inclusion for the contrasting planar small rows. Controls use L=8,...,128 and d=2,...,5.

19 stock banks, 2,100 labels with 2,081 consecutive strict-radius comparisons, 2,100 actual bad-query tests, and 292,228 exact strict earlier-label sink checks, 3,291 same-layer and 288,937 earlier-layer. The planar contrast checks 976 actual scaled inversion points against neighboring selected endpoints using exact rational convex coefficients, with 176 total selected anchors across six banks. At d=2,L=128 the append-only rule keeps all 513 labels, while the explicit all-query small row uses 65. At d=4,L=32 all 297 actual distinct-radius labels are retained by the policy. Total 595,932 exact assertions. These are physical query controls, not a claim of benchmarking HNSW, and the asymptotics follow from the general proof, not finite counts.
