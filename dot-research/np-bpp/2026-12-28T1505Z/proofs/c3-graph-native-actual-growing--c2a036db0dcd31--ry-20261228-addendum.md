# Nonvanishing paid sign-star ambiguity despite the full true linear target ray span

## Scope

This is a short-girth actual proper cubic growing YES family, demonstrating a method-specific limitation of the earlier real homogeneous four-sign-line / nine-material-star saturation and its paid-ambiguity circle decoder. It is NOT a solver lower bound, a fixed-gap NO family, a claim about existence-preserving nonlinear recourse, or a high-girth transfer theorem. Indeed the underlying exact problem of this family is easy. No raw instance or lift was constructed/read. Graph independently conceptually audited the actual counts, full true ray span, and exact ambiguity classifications. A fixed exact rational replay of the stated small parameter values accompanies the proof.

The earlier scalar star method uses h=(3x-1)/2 for exact binary words, with Ah=0, and compares the three owner differences w_(rv)=h_i-h_j of the other two materials at each actual owner. It saturates a verified target-containing real homogeneous kernel by the span of the four allowed difference sign lines in R^3, or the stronger nine-line material star (h_v,w1,w2,w3) in R^4, with representatives (1,0,0,0) and (1,+/-3,+/-3,+/-3). At a fixed point a GOOD material has at most one projected sign line in its nonzero owner differences, so all owner absolute differences agree for every retained h. The previous deterministic row-circle normalization decoder yields a legal physical word with D<=4P/3 if P actual material IDs remain ambiguous. This is a sufficient measured promise criterion, not a universal bound on D from any method.

## 1. Explicit actual native family

For each integer m>=1 use the logical positive row list

    (a_i,a_i,b),  i=1,...,m,

with a single shared logical b. An exact binary solution forces a_i=0 for every i and b=1. Real homogeneous logical equations are 2 h_(a_i)+h_b=0.

Apply the explicit 21-times occurrence cloud, as in the prior actual forced-one base, but describe all physical counts directly. Each a_i has six distinct clone material IDs, arranged as the edges of a connected cubic bipartite two-by-two group multigraph with multiplicity matrix ((2,1),(1,2)); thus there are four a_i groups (two per shore). It has three clones assigned to each of the two distinct a_i payload slots. For shared b use 3m distinct b-clones as the edges of a connected cubic bipartite group multigraph with m group vertices on each shore: from left index j put two parallel clone edges to right j and one edge to right j+1 modulo m. For m=1 this means the connected triple-parallel two-group graph. For m>=2 the shifted edges and the diagonal double edges connect all group vertices. Every left group has three clone edges, which can be assigned to the three payload copies of b's ith occurrence.

For each i there are three proper payload rows, each using one clone from the first a_i slot stock, one from the second, and a b-clone assigned to row i, bijectively using all three slot copies. All clone IDs in a payload row are distinct even though the logical name a_i was repeated. For EACH group vertex of any of these logical group graphs introduce its own two distinct private material IDs p_g,q_g and three rows (c,p_g,q_g), one for each incident clone edge c. Thus each actual clone appears in its payload row and one group row on each shore; private materials appear in their group's three rows. All actual degrees are exactly three, every row is proper, and there are no equal row scopes (the group private pairs are distinct and the clone IDs in each group are distinct). The incidence is connected by the connected clone group graphs and shared b logical clones connecting the payload groups.

There are 6m a-clones and 3m b-clones, hence 9m clones total. There are 4m a-groups and 2m b-groups, hence 6m groups and 12m private material IDs. There are 3m payload and 18m private rows. Thus

    N=21m

actual materials and rows. This is a genuine proper cubic physical base. Its repeated private pairs give short Berge cycles; no logarithmic-girth claim is made here.

## 2. Full real kernel and forced b-difference saturation

Consider the real homogeneous kernel Ah=0. In each private group, its three row equations h_c+h_p+h_q=0 force all incident clone values to agree. Conversely the same clone value and private pair sum suffice for those rows. Connectedness of each logical group multigraph implies all clones of a logical variable take the same real value. The payload rows force h_(a_i)=-h_b/2. Thus there is one common scale parameter h_b, and independently one private difference h_p-h_q for each of the 6m groups. The pair sum is fixed by its clone value; the pair difference is free. This exactly parameterizes the full real kernel, not just a supplied subspace, so its dimension is 1+6m.

At a b-clone material the owner difference on its payload row is zero identically (the other two clones both have value -h_b/2). The other two owner differences are the free b-group private differences. The image of the three differences lies in a coordinate plane with its first coordinate zero. It contains none of the nonzero four sign lines, whose three coordinates are all nonzero. The owner-only span saturation therefore restricts all three differences to zero for every b-clone. Across the b groups this is exactly the vanishing of their 2m private differences. The nine-line star method yields the same restriction: a projected star with its payload difference zero permits only the selected representative and hence all owner differences zero. Both retain the actual target rays.

After imposing these b-group zero differences, the remaining subspace K' has one common scale and the 4m independent a-group private differences, of dimension

    dim K'=1+4m.                                             (1)

No target-safe all-target-preserving homogeneous linear subspace restriction can legitimately shrink K' further. To prove this, describe the actual exact words: all a-clones are unselected and all b-clones selected. In each a-group choose either one of its two private materials, independently; in each b-group choose neither. These give all exact words, since clone equality and the payload conditions force precisely those values, and there are no further row equations. Thus the target set has 2^(4m) words. In the homogeneous h representation they have h_b=1, each a-clone=-1/2, both b-private values=-1/2, and in each a private pair the two values are (1,-1/2) or (-1/2,1).

Take the target whose a-groups all choose their first private material; for each of the 4m a-groups take the target differing in just that group's choice. The difference of the two h target vectors is nonzero on exactly that group's private pair (values +3/2 and -3/2 up to orientation). These 4m pair-difference directions are linearly independent. The baseline target has nonzero common scale h_b=1 and is independent of them. Their linear span therefore has dimension 1+4m and is exactly K'. This proves that the restriction found above is already the full linear span of ALL true target rays. Any other homogeneous linear restriction that contains all true target vectors must contain K', regardless of how it was acquired with valid proof. In particular neither four-line nor nine-line linear saturation, including target-forced scale ties, can make a further dimension drop there.

This argument concerns all-target preservation, not mere existence: picking one arbitrary a-group orientation per group is an immediate existence-preserving recourse and solves this easy family. We do not claim the linear-hull obstruction forbids such a selection.

## 3. Exact ambiguity on the full true target ray span

Now compute the owner-star images on the actual stabilized K'. At an a-clone, its payload owner difference is, up to the chosen orientation,

    h_(a_i)-h_b = -(3/2) h_b.

Its two other owner differences are the private differences of its left and right a_i groups. These two groups are distinct, and their differences are independent coordinates in K'. Together with the common scale payload difference they are three independent real forms. Hence the three-owner difference image is all R^3, with all four projected sign lines. At such a material the nine-line star is nevertheless forced UNSELECTED: its payload difference is a fixed nonzero scalar multiple +/-3 of h_v, so the selected star is impossible, while the unselected signs on the other two owner differences can independently take either sign. Thus its available unselected four-dimensional star representatives have one prescribed payload sign, two arbitrary signs. They are four distinct stars and project to all four owner sign lines. In particular this remains an ambiguous material even though its own binary status is mechanically forced. There are exactly 6m such a-clones.

At any group private material, its three actual owners have other two normals equal to the common group clone value and its unique private partner value, up to the chosen order. Thus all owner differences are identically equal or opposite as real forms. Such a material is GOOD. At every b-clone all three owner differences vanish after the forced b-group restriction, so it is GOOD as well. There are no other material types. The exact ambiguous count and ratio on the full true linear ray span are consequently

    P=6m,    P/N=2/7.                                        (2)

The remaining nine-line status tests force all 9m clones and 4m b-private materials, hence 13m forced material statuses. All 8m a-private materials have both selected and unselected statuses realized by true targets. The nine-line fixed-point image histogram is:
* rank3 with four allowed stars on 6m a-clones;
* rank1 with one allowed star on the 3m b-clones and 4m b-private materials, total 7m;
* rank2 with three allowed stars on the 8m a-private materials (one selected and two unselected orientations of the same projected difference line).

These are exact actual images, not generic random sign guesses. Equations (1)/(2) show even the full true linear target span can have growing dimension and nonvanishing paid ambiguity. Thus no conclusion that all-target-preserving homogeneous linear saturation always leaves only o(N) ambiguous materials is possible on general proper cubic bases. We deliberately restrict this strict carrier to its short-girth physical family; no accepted exact-repeat high-girth lift is invoked or asserted here. No obstruction for the promised high-girth subclass or all algorithms is claimed from it alone.

## 4. Fixed exact controls

The standalone exact rational replay constructs the declared actual m=1,2,4 bases (N=21,42,84), checks physical row/degree/connectedness, computes the actual real kernel by rational elimination, performs nine-line saturation with optional forced-scale equalities, and verifies the full linear span of true h rays generated by a baseline and 4m private-pair flips. The results are:

    m=1: initial d=7, final d=5, ambiguity 6, forced statuses13,
         true-span rank5.
    m=2: initial d=13, final d=9, ambiguity12, forced26,
         true-span rank9.
    m=4: initial d=25, final d=17, ambiguity24, forced52,
         true-span rank17.

The exact final star histograms match Section 3 at every m. This is a fixed finite check of the analytic formulas, no raw data or high-girth generation. The construction and proof hold for arbitrary m. Because a canonical independent choice of the private pairs gives an exact word, the family is an easy YES and the ambiguity is a limitation only of the specified linear span/pay certificate, not an assertion about the best achievable physical residual or every backend.
