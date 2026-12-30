# Zero-margin true tip caps: mass-depth-sensitive strong nets, and sharp balanced-coordinate original affine-law class

## New bounds

Let 0<=lambda<3 in the axis-parallel affine law with a_s=e^{(lambda+1)s+c}, b_s=e^{(lambda-1)s+c}, unrestricted translations. For the fixed sufficiently small gamma from the slope-ordered tip epigraph theorem, put gamma'=gamma/8. On an arbitrary n-point stock label set P and integer heavy threshold k, R=n/k, restrict to original true ellipses having at least k/3 actual labels in one extreme horizontal tip cap of depth gamma' a_s.

There is a strong net hitting the *ordinary original ellipses* of this class of size

    O(R ln(2+D)),

where D is a compressed-heavy-dyadic mass-depth parameter of the actual x coordinates, explicitly defined below. Always D=O(R); if the heavy dyadic coordinate hierarchy is balanced, D=O(ln(2+R)), and hence the bound is O(R ln(2+ln(2+R))). There is no coordinate bit-length hypothesis, and no relative boundary clearance: original cap memberships, including arbitrarily close tip points and boundary sites, are preserved. A single narrow tip cap can contain a whole query's heavy mass.

For 1<lambda<3, combine this with the previously independently proved dense-central-slab upper (T1745) to cover *the entire original affine-law ellipse family* on these balanced-coordinate stocks, with

    O_lambda(R ln(2+ln(2+R))).

This is sharp order for the worst balanced dyadic-heavy stock class: the original dual-block/row-record lower construction from chapter 05-global of the monograph can be chosen with exactly balanced dyadic horizontal branching, yielding Omega(R ln ln R) for every sufficiently large R and every fixed inner lambda. For the full original zero-margin conclusion we use 1<lambda<3 where the central upper is available; the tip theorem itself applies to all 0<=lambda<3. Swap axes and reflect s for negative inner slopes. The unrestricted original primal problem is **not** closed: highly unbalanced physical combs may have D=Theta(R), still giving only O(R ln R). The new result pinpoints this additional data geometry as the remaining obstruction of this particular method.

## 1. Exact reduction of true tip pieces to laminar stock blocks

Use the globally continued left-tip epigraph from the previous slope-ordered theorem:

    A_s(t,l)={ (x,y): x>=l+F_s(y-t) }.

Its intersection with x<=l+gamma a_s is exactly the true left cap at that depth. All such *complete* epigraph queries admit uniform linear strong nets and have the static canonical sample-complement cells with O(m) complexity and finite defining sets of size at most seven. The corresponding right tip is the reflected x version. We retain this exact model with zero clearance, not an approximation by a parabola.

For each true query with at least k/3 labels in its shallower tip depth gamma' a_s choose a dyadic length L satisfying

    gamma a_s/4 < L <= gamma a_s/2

(endpoints harmless). At any fixed dyadic origin take the adjacent intervals of length L partitioning the x axis. The entire shallower cap's horizontal interval has length gamma' a_s<=L/2, so it meets at most two dyadic intervals containing labels (half-open convention). One holds at least k/6 of those cap labels. Call its stock-label set B. It meets the shallow tip interval [l,l+gamma' a_s], so its right endpoint is at most

    l+gamma' a_s+L <= l+(5/8)gamma a_s < l+gamma a_s.

All its stock labels therefore have x<=l+gamma a_s. Consequently every complete-epigraph hit on B is a genuine original ellipse hit, by the exact geometric reduction. In particular B contains >=h=ceil(k/6) epigraph hits. This remains true for any subset of B. For the right extreme tip reflect x; the same dyadic label sets suffice, with mirrored endpoint conventions. Strict/non-strict boundary choices are treated consistently by the original exact cap model and finite-sign strict representatives of epigraph queries. No label with x outside the actual valid cap can be chosen as a declared hit.

Take all distinct label sets of dyadic intervals holding at least h labels. They form a finite laminar family F: any two dyadic intervals of this one grid either nest or are disjoint, and identical finite label sets are collapsed. This is finite even if x precision is enormous or if all x coordinates coincide. Dyadic intervals with the same label set across many scales do not create multiple nodes. One can start from any origin; no favorable shift is required.

## 2. Compress the heavy laminar forest, define mass-depth D

If h<4, then k is bounded by an absolute constant and choosing all labels costs O(R). Assume h>=4. Regard F as a rooted forest ordered by strict inclusion, with maximal proper heavy sets as the children. Roots are disjoint. Leaves are disjoint, each has size at least h, so there are at most n/h leaves and at most n/h branch nodes (nodes with >=2 children). After suppressing unary nodes the forest has O(n/h) nodes; equivalently the number of maximal unary chains is O(n/h). This reasoning allows a node's labels not covered by its heavy children.

Include every leaf and branch-node block as a representative of itself. On each maximal chain consisting only of nodes with exactly one heavy child, list them from larger to smaller B_1,...,B_L, excluding the terminal leaf/branch. Starting at its largest remaining node B_i, group the longest consecutive prefix ending at B_j such that

    |B_i|-|B_j| <= floor(h/2).

Use C=B_j as the one representative of that group, then repeat from B_(j+1). Each grouped B contains C and differs by at most h/2 labels. Thus if epigraph Q hits at least h labels in B, it hits at least k1=ceil(h/2) labels in its corresponding C.

The total representative count is O(n/h)=O(R). Indeed charge each non-final group's transition to the labels in B_i minus B_(j+1); this set has more than floor(h/2), hence at least h/2 labels, by maximality of the chosen group. These charge sets are disjoint along a chain, and also across chains. To see the latter, every path between group starts follows unique heavy children. Any heavy descendant of the larger group-start node must lie in that retained child at every step, or be one of the intermediate heavy ancestor nodes on the path; no heavy nodes are contained in a removed side portion. Those intermediate nodes are on the same unary chain, so cannot host a different-chain charge. Ancestor chains charge their own removed side portions disjoint from the descendant chain; disjoint top subtrees clearly don't intersect. Hence there are at most 2n/h charged transitions. Final groups cost at most the number of chains; branch/leaf reps already bounded. All representatives are actual heavy blocks. Each original heavy B maps to an explicit representative C subset B, preserving the absolute hit threshold k1.

Let C denote this deterministic representative family and define

    D = (1/n) sum_(C_i in C) |C_i|.

This equals the stock-average number of representative blocks containing a label. It is at most the stock-average depth of the distinct heavy-label hierarchy (uncompressed), and also <=|C|=O(R) always. It is a direct finite mass-depth statistic, independent of coordinate bits, though of course the underlying dyadic block structure depends on the geometric x-coordinate clustering. For a balanced heavy-label tree whose child shrinks by a fixed factor at every strict split, there are O(log(2+R)) relevant strict ancestors per label before size drops below h. Then D=O(log(2+R)) even at arbitrarily huge coordinate scale separations. A pure physical comb need not satisfy this condition. More general stocks can have small average D despite a few deep paths.

## 3. One common strong sample plus local static epigraph repairs

Use global Bernoulli sample probability

    pi = min(1, A ln(2+D)/k1),

for a sufficiently large absolute constant A. If pi=1 take all labels, within the claimed O(R ln(2+D)). Otherwise expected initial sample size s=pi n=O(R ln(2+D)). For every representative C_i, apply the static epigraph complement-cell construction to the sampled labels in that fixed stock C_i, for both left and reflected orientations (factor two). Each appearing cell has an exact conflict list K of original labels in C_i. If |K|=w>=k1, add a standard finite-VC net for the complete epigraph tests restricted to K, at absolute threshold k1, size O((w/k1) ln(2+w/k1)).

Every original tip-heavy query reduces, by sections 1 and 2, to a complete epigraph query on at least k1 labels in its corresponding representative C_i, with every possible selected hit therein a genuine original ellipse hit. If its labels are all missed by the global sample, the parameter query can be made strict and generic within this finite trace and lies in one sampled complement cell, whose conflict list contains all the query's original hits. Thus the local repair guarantees a hit in that same representative. We may make finite generic perturbations separately for each fixed C_i's epigraph sign table; only labels are transferred back. The representative sets are defined before the perturbation, so we do not require x-order positions to remain on a particular side of a dyadic boundary after this analytic strictification.

From the exact static defining/conflict appearance criterion, for Bernoulli pi versus pi/2 every possible cell with conflict size w and defining size at most seven has probability ratio <=2^7 exp(-pi w/2). After multiplying by its repair cost for w>=k1 this is O(exp(-pi k1/4)) (use the remaining exponential to dominate the polynomial-log factor). At pi/2 the expected cell number in C_i is O(1+pi |C_i|); thus for all representatives and two orientations,

    sum E_(pi/2)(cell count) = O(R+pi n D) = O(R+s D).

With our A the expected total repair is O(exp(-pi k1/4)(R+sD))=O(s). Some global sample plus repairs therefore has size O(R ln(2+D)), proving the actual tip coverage theorem. Here no ordered-prefix envelope assumption was made: the sample cells are for *static* epigraph ranges on each fixed whole block, and the exact block embedding prevents all false hits beyond the actual ellipse.

For 1<lambda<3, split any original query trace of at least k labels into its central slab |x-h_center|<=(1-gamma')a_s and the two shallower extreme tips. One component has at least one third of the actual full trace; if the largest component is central, apply the independently proved dense-central-slab theorem with chi=1-gamma' and eta=1/3 (fixed). Otherwise the largest tip has >=k/3 labels and is handled here. The combined cost is the sum of O(R ln(2+D)) and O_lambda(R 2^{alpha(R)^{O(1)}}), the latter o(R ln ln R). This proves the full O_lambda(R ln(2+ln(2+R))) on every stock where D=O(ln(2+R)), or more generally D is at most a fixed power of ln(2+R). No finite-bit assumption is used. For arbitrary stocks D may be O(R), so this method leaves the global question unchanged at its hardest comb scale.

## 4. Matching true lower on balanced dyadic-coordinate stocks

We show the inner-law loglog lower already admits balanced coordinate hierarchy, by preserving the monograph's actual row-record construction with one extra choice of scale parameters. The combinatorial argument is included to make the asserted stock class clear.

Remove c by a common similarity and write b=a^r0 with r0=(lambda-1)/(lambda+1), for 0<=lambda<3. Thus -1<=r0<1/2. Choose a_0=1 and for any desired finite T select strictly increasing a_j=2^(integer m_j) (j=0,...,T-1) and c_j>0 with

    c_j<=b_j/8, c_j<=c_(j-1)/8, Delta_j=a_j(c_j/b_j)²>=16 a_(j-1).

This is possible with the actual law and dyadic major axes. Fix a sufficiently small rational 0<d0<=min(1,sqrt(gamma')). If r0>=0, take c_j=d0 8^(-j-1), increase integer m_j until a_j^(1-2r0) d0² 8^(-2j-2)>=16a_(j-1). If r0<0, take c_j=d0 8^(-j-1)b_j and increase m_j until a_j d0² 8^(-2j-2)>=16a_(j-1). The positive exponents ensure feasibility, and the c monotonicity follows immediately. For all j>=1 the Delta and c constraints imply a_j>=1024 a_(j-1). For Delta_0 use the same definition (only level-zero horizontal singleton needs it).

Let T>=256, r=floor(log_2 T/8), V=2^(T-1), n'=4r V. Put 4r distinct records in each of V initial ordered vertical groups. At stage i=1,...,T, each aligned bucket of 2^(i-1) groups and each fixed horizontal prefix of length i-1 has exactly 4r records. Uniformly split each such cell independently into two children of 2r, appending the next high horizontal bit. Pair neighboring buckets for the next stage; the two corresponding children combine to restore 4r. Thus every global high horizontal prefix of length i contains exactly n'/2^i records. In particular all 2^T final columns have equal weight 2r.

For any set H of at most n'/4 records, at each stage at least n'/(8r) cells have >=2r unselected records. Conditional on the past, their independently chosen zero child misses H with probability at least 1/binom(4r,2r)>=2^(-4r). Hence probability that H meets all designated zero children throughout T stages is at most exp(-T n'/(8r 2^(4r))). Union over at most 2^n' possible H gives probability <1 because T>=2^(8r) and r>=1. There exists a choice of all balanced assignments for which every set of at most n'/4 misses an actual 2r child.

For a record of final horizontal column u and original vertical group v, write low bits first and use actual coordinates

    X_u=sum_(h=0..T-1) 4a_h u_h,
    Y_v=sum_(h=0..T-2) 4c_(T-1-h) v_h.

Separate records in a common column/group by distinct tiny vertical offsets between 0 and c_(T-1)/100. The targeted child at stage i has j=T-i, horizontal block of 2^j columns starting at p and vertical group block of 2^(T-1-j) rows starting at q. Use the genuine law ellipse with axes a_j,b_j and center

    (X_p+a_j-Delta_j, Y_q).

Within the block horizontal offset z=X_u-X_p is nonnegative and <=(32/7)a_(j-1)<=Delta_j/2 (zero if j=0), by growth of the a weights. Consequently the squared vertical half chord is

    b_j²[2(Delta_j+z)/a_j - ((Delta_j+z)/a_j)²]
       in [c_j²,3c_j²],

because Delta_j/a_j=(c_j/b_j)²<=1/64 and z<=Delta_j/2. Internal vertical offsets are <=4c_j/7 plus tiny perturbation <c_j. Distinct aligned column starts differ by at least 4a_j and the tiny internal widths cannot reach the wrong ellipse; to the left all outside columns lie strictly left of the tip, to the right past its horizontal endpoint. Distinct aligned vertical starts differ by at least 4c_j, so outside row blocks are strictly farther than sqrt(3)c_j even after their small internal spans and perturbation. These are strict real membership/exclusion inequalities for the true ellipses. Moreover every included normalized horizontal depth is positive and at most (3/2)(c_j/b_j)² <=(3/2)d0²/64<gamma', so ALL included labels genuinely belong to the stipulated narrow tip caps themselves. Each child query therefore takes exactly its assigned 2r records, and any net for these heavy witnesses needs >n'/4 labels.

Now inspect the actual x hierarchy. Each digit weight 4a_h is a distinct integer dyadic power, with its weights strictly ordered. Any dyadic block in the grid with origin zero collects exactly a high-bit prefix (possibly repeated sets across skipped binary positions), since x coordinates are sums of these powers. Every strict high prefix class has exactly n'/2^i records as shown by the splitting construction. Thus the collapsed stock-label dyadic tree is balanced: each ancestor split halves the label mass. This remains true irrespective of the arbitrarily large gaps m_i-m_(i-1) required by lambda. Repeated x coordinates in final columns are allowed and labels are distinct via y. If desired arrange a very small distinct horizontal perturbation of records within each column in balanced dyadic subcells, preserving the strict ellipse margins and at most O(log r) additional depth. Further tiny generic perturbation within these fixed subcells preserves the hierarchy and sign margins.

For any sufficiently large requested R choose T=floor(log_2 R)>=256. Then n'/R<=2r, so every 2r child is a genuinely heavy query for relative threshold 1/R. Its strong net size >n'/4=r2^(T-1) is Omega(R log T)=Omega(R log ln R). Since heavy thresholds in the definition of D are a fixed constant multiple of n'/R, the balanced tree has D<=T+1=O(log R). This matches the upper of section 3 plus the earlier central theorem for 1<lambda<3 on the balanced-coordinate stock class. This lower is the genuine original affine law; the balanced class condition is an added, exact restriction, not extrapolation from unrestricted existing bounds.

## 5. Exact controls

The replay checks the laminar compression on distinct dyadic stock families (balanced, lacunary physical comb, repeated clustered and mixed signed coordinates): every original heavy block maps to a contained representative with loss <=h/2; all non-last transition charge sets are disjoint; representative count is linearly bounded. It also compares the measured weighted mass-depths of two real coordinate stocks rather than using bit count as a proxy. Independent real ellipse-tip tests choose the actual physical dyadic length, check at most two blocks and a majority block of true cap labels, and verify every label in it agrees with the exact squared cap-membership condition. Finally four actual balanced-record geometry banks at rational lambda in the inner range choose true law axes that are exact dyadic integer powers (also with exact rational minors), assign balanced children, check all actual normalized ellipse squared distances with strict hits/misses and exact desired row-record children, and independently verify equal-mass x-prefix classes at the controlling binary scales, and strictly positive true horizontal tip depths less than gamma'. These finite controls establish the precise geometry and laminar compression; the large-depth lower uses the written balanced-splitting probability argument.
