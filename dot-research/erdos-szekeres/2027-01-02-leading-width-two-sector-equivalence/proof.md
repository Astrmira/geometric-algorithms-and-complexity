# Exact equivalence of leading boundary width two and zero-surplus sector d=1

This links the original heterogeneous stretch problem to the existing sector.md extremal question, not a solution of either remaining general problem. Full leading boundary width two for arbitrary D is equivalent to the zero-surplus subfamily

    T(a+b;a,b,1) = binom(a+b,a)       (a,b≥1)

of the main sector question. For D=2 alone, the equivalent uniform sector question has the additional entire ordinary cap bound b+1. This makes the latter a potentially simpler, but still open, route. All coordinates are actual planar GP stocks with distinct projections where needed.

## 1. Original leading target and uniformization

The actual stretch table consists of nonnegative integers D,E_i,F_i, t_i=E_i+F_i−D≥0, satisfying

    E_i≥u_i, F_i≥v_i,
    F_i+E_j≥D+H_ij−1 (i<j).

Here U_ij,C_ij count edges of longest cups/caps with fixed x-extremes i,j; H=U+C, u_j=max_i U_ij, v_i=max_j C_ij. Let the first zero-cost label z have E_z=2,F_z=D−2. Restrict to all labels strictly before z plus z; every legality inequality remains true there. Empty leading stock is harmless. The open leading-width-two coefficient statement is for all N≥max old fees and all integer A:

    Σ_(i<z) binom(N−t_i,A−E_i) ≤ binom(N,A)+binom(N,A−1)
                                      = binom(N+1,A).            (L2)

For D=2 and sole rightmost zero label, its own level binom(N,A−2) completes the full stretch RHS. For arbitrary D, (L2) is a localized leading-boundary assertion, not simply the full global stretch inequality. The already proved leading width≤1 packet is separate.

Uniformize the old leading stock at the chosen N,A by the actual thin-cluster construction in main stretch.md. Put

    a=A, b=N+1−A, E*=A, F*=D+N−A=D+b−1.
    α_i=A−E_i, β_i=D+N−A−F_i.

Discard any old center with a negative α or β. Otherwise replace it by a sufficiently small GP cluster with exactly binom(α_i+β_i,α_i)=binom(N−t_i,A−E_i) points, all within-cluster slopes positive, all local cups of at most α_i edges and local caps at most β_i edges. The ordinary sharp cup-cap cluster exists for each nonnegative integer pair: use singleton if either index zero, and recurse by joining a left (α,β−1) cluster and a right (α−1,β) cluster with all cross slopes strictly smaller positive slopes than child internals. The left outgoing cap and right incoming cup ranks increase by one; Pascal's identity gives the count. Translate/shear the centers beforehand so all center-center slopes are negative, without changing x order, chain orientation or ranks. Keep z as one singleton witness irrespective of its grade; the task counts only old labels.

For sufficiently small clusters, between-cluster slopes are all negative and every triple with three distinct parent centers has the original strict orientation. Mixed triples with two labels in one cluster are noncollinear by slope separation, so genuine GP is preserved. An increasing cup crossing clusters may use additional labels only in its last cluster: a positive internal edge cannot precede a later negative cross edge. A decreasing cap may use additional labels only in its first cluster. Projecting each chain to center labels preserves its cup/cap type, because triples with distinct centers keep orientation. Thus for different old parent clusters i,j, the longest endpoint ranks in the new stock satisfy

    U'≤U_ij+α_j, C'≤C_ij+β_i;
    H'≤H_ij+β_i+α_j≤N+1.

Within one cluster, H'≤α_i+β_i=N−t_i≤N. Similarly all old endpoint u'≤u_i+α_i≤A and v'≤v_i+β_i≤D+N−A. Since z is a singleton, every cup ending at z uses at most one label per old cluster, so u'_z≤u_z≤2. For old endpoints in cluster i,

    H'_(old,z) ≤ H_iz+β_i ≤ (F_i−D+3)+β_i = N−A+3=b+2,

using F_i+E_z≥D+H_iz−1. These inequalities also verify directly the actual legal enlarged table with every new old point having E=E*,F=F*,t=N and unchanged zero z. Consequently the original left side of (L2) is the size of this actual uniform stock. No fractional or abstract clone is used.

The largest convex subset of the *old* uniform stock has size at most N+1. Indeed in GP x order the maximum size with x-extremes i,j is exactly U_ij+C_ij: the interior of a cup lies strictly below the common chord, the interior of a cap above, and concatenating the two yields a convex polygon. Singletons have size one. This identifies every H above with the claimed geometric size.

Degenerate grades: A<0 gives no terms; if A>N+1, legality with z gives F_i≥D−1 (H_iz≥2), and maximal supported grade E_i+N−t_i=N+D−F_i≤N+1, so also no terms. For a=A=0 any nonempty uniformized stock has at most one old point because no point may have an incoming cup edge. For b=N+1−A=0, H'_(old,z)≤2 forces at most one old point (two old plus z already give a triangle with some endpoints), again target one. Empty uniform stocks are trivial. It therefore remains to treat a,b≥1.

## 2. Projective chart and exact sector conditions

Move the retained zero anchor z to (0,0); every old point has x<0. Define

    X = −1/x > 0,       Y = −y/x.

Horizontal order is unchanged (X is strictly increasing in x). For old triples the homogeneous matrix determinant is −1, and the product of the three negative denominators is negative; orientation is therefore preserved. On this common half-plane the projective map preserves convex combinations up to positive normalized barycentric weights (use denominator −x>0 in equivalent homogeneous representation), so convex independence is unchanged. All pair H of old labels are unchanged, as the x-extremes of every subset have the same identities. GP ensures the Y coordinates are distinct: equality of ratios y/x for two old points would make them collinear with z.

Write r_i=y_i/x_i (slope iz). The B edges of main sector.md are Y increasing in X order, equivalently r_i>r_j (the old R edges); C edges are r_i<r_j (old M). For i<j, r_i is the weighted average of old secant slope ij and r_j. A cup ending at z necessarily has every old edge of type C: the first edge of any suffix of the cup is strictly below its subsequent average slope to z. Conversely any C-only cup starting at i may append z at its last vertex, because its last edge is below the final radial slope. The analogous statement for cap and B is exact. Thus the genuine fixed-endpoint lengths satisfy, for every old i,

    U_iz = 1 + longest outgoing C-only cup from i,
    C_iz = 1 + longest outgoing B-only cap from i.

Singleton old segments correspond to zero old edges. In particular u_z≤2 is equivalent to a global C-only cup bound d=1, and H_iz−2 is exactly the sum of those two outgoing ranks at i. This sum is the original sector second-direction cap/cup expression, not an incoming-rank surrogate.

For clarity the second expression equals the *complete* cup rank after rotating by (X',Y')=(-Y,X). A cup in that order first uses negative slopes and then positive slopes (all projections distinct). The negative segment decreases both old X,Y; reverse it and it is an old B-cap. The positive segment increases old X while decreases old Y, hence an old C-cup. Both old pieces start at the junction. Conversely the reversed B-cap followed by the C-cup always concatenates into a cup in the rotated coordinates, since its negative slopes precede its positive slopes. Orientation of triples is preserved by this rotation and reversed by reversing vertex order. Taking maxima therefore gives exactly the same outgoing sum, with no additional missing chains.

Apply this chart to the uniformized stock of Section 1. Its ordinary cup bound is a=A; the outgoing B-cap+C-cup bound is b=N+1−A by H'_(old,z)≤b+2; the C-cup bound is one by u_z≤2. Its convex bound K=N+1=a+b is unchanged. These are precisely the constraints defining T(a+b;a,b,1) in main sector.md. The resulting count is the left side of (L2). When D=2 we have in addition the genuine whole ordinary cap bound v'≤F*=b+1 (not just a B-cap bound). Thus the stated sector count upper bound, with or without this extra cap bound according to D, would prove every corresponding heterogeneous (L2).

## 3. Converse genuine sector-to-boundary realization

Take any actual sector stock for K=a+b, ordinary cup bound a, outgoing B-cap+C-cup bound b, C-only cup bound one. Translate X strictly positive; this changes none of the constraints. Invert by

    x = −1/X,      y = Y/X,

and add z=(0,0). All old x<0 and their order is preserved; the inverse verifies orientation and H exactly as above. No collinear triple with z exists because old Y distinct. Thus this is genuine planar GP. The original old u_i≤a; global old cap ranks before appending z are at most a+b−1 by χ bound. For cap ending z, its length is 1+B-only cap≤b+1. Therefore full v_i on the augmented stock is at most max(a+b−1,b+1). The latter detail is important for small a: choose D≥max(2,a), giving F*=D+b−1≥both. Also u_i for old i unchanged, u_z≤2, v_z=0, all H_iz≤b+2, all H_ij≤a+b among old.

Assign old E=a,F=D+b−1,t=a+b−1=N; assign z E_z=2,F_z=D−2,t_z=0. Endpoint legality and nonnegative fees follow above. Every old pair satisfies F+E=D+N≥D+H−1; every pair to z satisfies F+2=D+b+1≥D+H_iz−1. Thus this is a legal boundary-width-two table with z its sole zero anchor. At N=a+b−1,A=a, each old contribution to (L2) is exactly one; RHS is binom(a+b,a). Therefore (L2) for arbitrary D implies the desired uniform sector upper.

For D=2, the same inverse construction is legal if the sector stock additionally has entire ordinary cap bound b+1: the old cap ranks meet F=b+1, and caps to z are also at most b+1. Conversely Section 2 showed this extra bound for every uniform stock derived from D2. This proves the exact equivalence to the extra-cap sector subfamily.

The lower bound binom(a+b,a) in main sector.md's zero-surplus case is realized already by an ordinary sharp cup-cap stock with all slopes positive: B-cap≤b, ordinary cup≤a, C-cup=0, χ≤a+b by fixed-endpoint chain bound. It also satisfies the extra ordinary cap bound b+1. Thus both equivalences are exact extremal equality targets, without relying on any conjectural lower construction.

## 4. A direct fixed B-phase prefix Hall obstruction even in the extra-cap subclass

One tempting proof would use just the descending slope scan on B (positive) edges to give words with outgoing B-cup count of H and incoming B-cap count of V, then complete each such word to length K=a+b and grade a. Hall for these primary prefix cylinders need not hold. Actual sector points with x=0,...,4 and

    y=(69729,58166,36146,9848,71602)

have a=b=2,d=1,χ=4 and entire cap bound3. The B-only descending scan words are H,H,H,H,V. Four labels require the H cylinder, which has only binom(3,1)=3 length-four grade-two words. Yet the total stock size five is ≤ six, so the true sector and boundary coefficient targets are not violated. This example maps back to an actual D2 leading table with all old fees three and one zero anchor. Any proof needs more than completing these fixed primary B words.

The independent native verifier checks both actual directions, true ranks including the full rotated cup constraint, and literal rational thin-clone construction with preserved orientations, all augmented pair inequalities, and the precise counts. The mathematics proves the general reduction; controls are not a substitute for it.
