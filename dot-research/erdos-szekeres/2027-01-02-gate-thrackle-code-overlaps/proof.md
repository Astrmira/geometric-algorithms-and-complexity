# Exact overlap structure of singleton-phase gate code families

Status: proved combinatorial overlap formulas and geometric disjoint-family consequence (using the exact local singleton phase theorem). General multi-gate Hall with crossing chords remains open.

Let H be h cyclic hull labels of a general-position planar set, h=K. A singleton three-phase partition is specified by a hull vertex p and an opposite hull edge e not incident to p; its other two phase classes are the two arcs of vertices from the cut at e to p. Temporarily describe the whole possible virtual code family F(e,p), ignoring individual m grade caps: an odd subset S⊂H of size 2r+1≥3 is permitted exactly when it contains p and has r selected labels on either side of p in the linear hull order cut at e. In other words p is its median relative to e. The exact graded subfamily for a particular root is the truncation by s≤m_x.

## 1. The chords of one code form a convex thrackle

Represent each pair (e,p) by a segment joining the relative interior midpoint of edge e to vertex p in the actual convex polygon. For a given odd set S and any gate e, its median label p is unique, and e lies in the gap of the selected polygon opposite p. Distinct p,q compatible with the same S have their opposite gaps offset by their cyclic displacement. The two corresponding segments must have interleaved endpoints along H. To verify: index the 2r+1 selected vertices cyclically with p=0, so its opposite gap lies between labels r and r+1. If q=k with 1≤k≤r, its opposite gap lies between k+r and k+r+1 (cyclically), and the endpoints occur in order p,q,e,f. If r+1≤k≤2r, reverse roles or cyclic orientation, obtaining the other alternating order. The exact locations of e and f inside their selected gaps do not change this alternation. Two different median vertices cannot have the same gate or belong to the same opposite selected gap. Thus the chords have a proper interior crossing, by convexity and distinct boundary endpoints. For different gates but the same p, compatibility means both gates lie in a single opposite selected gap, so the chords share p.

It follows that if one has several distinct phase partitions whose singleton labels are all distinct, and the gate-to-singleton chords have no pairwise interior crossing, then their entire code families are disjoint (even after arbitrary grade truncations). Apply the proved local graded Hall theorem within each such partition. The resulting assignments are automatically pairwise distinct across the partitions. This is a physically meaningful multi-gate extension, independent of any common-edge hypothesis. Chords with a shared gate midpoint, but different singleton vertices, also have disjoint code sets by uniqueness of the median. The previous common-gate theorem is included. No claim is made about configurations with genuinely crossing chords or multiple groups sharing a singleton.

## 2. Exact grade-by-grade overlap for different singleton anchors

Consider two groups (e,p),(f,q) with p≠q. If their chords do not cross internally, their intersection is empty. Otherwise orient the cyclic hull order so the four boundary positions occur as p,q,e,f. Let the numbers of hull labels in the four open arcs (p,q), (q,e), (e,f), (f,p) be a,b,c,d respectively (p,q themselves not counted; gate midpoints are not labels). For a joint code, write its selected arc counts as α,β,γ,δ; the code must include p,q. Balance of median p relative to e and q relative to f gives
  1+α+β = γ+δ,
  β+γ = 1+δ+α.
Equivalently γ=α+1 and δ=β. These are sufficient as well as necessary. Thus a shared code of odd degree s=2r+1 has α+β=r−1, and the exact degree intersection count is
  I_(2r+1) = Σ_(α,β≥0; α+β=r−1)
      binom(a,α) binom(c,α+1) binom(b,β) binom(d,β).
Here binomial coefficients outside their ranges are zero. Summing over all degrees gives, by the two independent Vandermonde convolutions,
  |F(e,p) ∩ F(f,q)| = binom(a+c,a+1) binom(b+d,b).
For distinct actual gate edges in this strict interleaving, c≥1 because some hull label lies between the two midpoints and neither p nor q is in that arc. Thus the crossing case always has some joint untruncated code; the binomial formula would also give zero in an abstract c=0 degeneracy. For individual root grade caps m_x,m_y, retain the degrees s≤min(m_x,m_y).

## 3. Exact overlap for one singleton anchor and two gates

If the singleton anchor is the same p but e,f differ, cut the order at p and assume e precedes f. The two gates can both be opposite p exactly when no selected label is in their intervening arc. Let a be the number of hull labels after p and before e, and d the number after f and before returning to p. The shared codes of degree 2r+1 have r selections from each of those two outer arcs, none from between the gates. Their number is binom(a,r)binom(d,r), and the total over r≥1 is binom(a+d,a)−1. This includes empty and adjacent-gap cases and remains valid under grade truncation.

These closed formulas give exact overlaps in the discrete Hall code space, not themselves a geometric upper bound on the number of roots across crossing/shared-anchor partitions. In particular one cannot simply sum the separate local group capacities and subtract code overlap without proving a corresponding actual coupled root bound.

## 4. Exact finite control
Run `node check.js`; all hull orders h=3..10, every possible group (e,p), every pair of distinct groups and every odd code are directly enumerated. The checker independently compares median-based membership, cyclic interleaving, and all grade formulas including zero intersections. Expected exact counts are in control.json. No numerical geometry is used: the geometric crossing statement for a convex polygon is precisely the cyclic endpoint interleaving criterion.

