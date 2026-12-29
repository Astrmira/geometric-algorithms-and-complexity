# Quadratic old vertex-cover kernel and cubic paid bound for arbitrary circular signed demand

Let H be an arbitrary simple old demand graph in prescribed circular order in the actual signed-polar disk model, with arbitrary hidden comparisons and direct permissions D. Suppose a vertex cover K of the old graph is supplied, |K|=m, and let S be its independent complementary vertex set. Neither part need be consecutive on the boundary. K may have arbitrary internal edge set. We prove an exact old-label compression (after simple necessary screens) to at most 2m^2 old labels and a conditional paid upper bound

    0,                                      m=0;
    2,                                      m=1;
    16,                                     m=2;
    (3m^3 + m^2)/2,                          m>=3.

In particular both the boundary-order kernel and the paid bound are polynomial in old vertex-cover size, independent of the total number of original old labels. This is not a minimum-budget theorem or a complexity claim about arbitrary other models. It relies on the earlier general old-projection contraction and sign-restoration proof (b5-general-signed-planar-quadratic-budget-proof.md), not on a graph oracle. Unlike a bound on the number of distinct old neighbor sets by 2^m, the ordered run argument below is quadratic and preserves the precise cyclic occurrence structure.

## 1. Exact boundary run kernel

If m=0, H has no demand and no paid pair is needed. Assume m>=1. The m anchor labels K divide the circular boundary into m gaps of consecutive S olds (some gaps may be empty). For each gap, list its S olds in boundary order and list K columns in complementary circular order from the end of that gap back to its start. Ignore S vertices with empty neighborhood; since S is independent, they are globally isolated and may be reinserted later without any wire.

For two remaining nonempty row sets A=N_H(x), B=N_H(y) with x before y in the gap, the original disjunctive crossing-rectangle condition implies:

    every u in A not in B is strictly after every column of B;
    every v in B not in A is strictly before every column of A.

In fact if u in A and v in B are ordered u before v, the original demanded chords xu and yv have alternating endpoints x,y,u,v on the circle. The rectangle alternative using xy is impossible because S is independent; hence xv and yu are both demanded. If u is in A but not in B this forces u after every column in B; the other implication follows identically. No condition on the internal edge uv of K is needed.

Therefore, along the active rows in each gap, both minimum and maximum column indices are weakly nonincreasing. If these two indices do not change between two rows, their entire neighbor sets agree: any difference would be strictly beyond the other set's extrema, contrary to equality of the endpoints. The sum of the two endpoint indices can strictly decrease at most 2(m-1) times, so there are at most 2m-1 consecutive runs of identical neighborhoods in each gap. Every such run is a true false-twin group of independent olds in the WHOLE graph, as its only possible neighbors are in K. This is a direct graph screen; if the monotonic difference condition fails, the graph is infeasible by the necessary local crossing condition. The argument requires no actual unknown realizer.

Delete the isolated S olds and leave one representative of every active run. Preserve all K labels and the relative circular order. There are at most r=m(2m-1) active runs and hence n'<=m+r=2m^2 retained old labels. The cover K is unchanged. Necessity of preserving feasibility follows by deleting old roots from any actual realization: they cannot be transit, so the induced retained projection is exact.

Conversely, from any allowed realization of the reduced graph, expand each run by replacing its representative fan with a private matched pair, moving all the original positive old incidence wires to its inner positive pole and attaching every run old in its original boundary order to the negative matched pole. As shown in b5-circular-one-independent-arc-run-kernel-proof.md, this is a plane local former-old fan transfer preserving every forbidden and demanded old pair; the aggregation value is the maximum of the restored olds and the original representative had no self conflict, so the restored run has no mutual old conflict. Multiple runs use disjoint local sectors. Reinsert inactive isolated olds in their positions as unwired labels. A boundary homeomorphism realizes all the prescribed old positions. No direct old wire is required during expansion, and any direct wires in the reduced graph can be suppressed beforehand; arbitrary D is therefore allowed. The expansion costs at most r actual paid pairs (one per nontrivial run, regardless of its size). Thus this is exact feasibility equivalence for every input passing the necessary boundary-row screen, not merely after one particular embedding has been found.

## 2. Strict signed-core path length improves to m_C-1

Now suppose the compressed circular stock is feasible. Apply the exact productive reduction, equal-A/B and SCC contractions, redundant comparator deletion, and star suppression from the earlier general signed planar quadratic bound. Its nonstar temporary signed core contains no direct old-old edges. For each productive hidden literal u let A(u) be the old source predecessor set, B(u) the old sink successor set. They are disjoint, A(u)xB(u) is contained in H, and both sets have size >=2 in this core. Along each consecutive directed hidden arc, A strictly grows and B strictly shrinks.

Consider one connected hidden-containing core component with l old labels, of which m_C belong to the cover K. Since S is independent, for every such u it is impossible that both A(u) and B(u) contain an S label: their cross product would contain a forbidden same-S old demand. Thus A(u) is wholly in the component's cover, or B(u) is wholly in it. In particular m_C>=2, or this nonstar component cannot exist.

On any directed path, take the maximal initial segment of its hidden literal visits whose A is wholly in K. All later visits have A containing an S label by monotonicity, hence B wholly in K. If only one segment is nonempty, that segment's strictly growing A or strictly shrinking B sizes are in 2,...,m_C, so it has at most m_C-1 visits. If both are nonempty, let a be the size of A at the final visit of the first segment and b the size of B at the initial visit of the second; both sets lie in K. The first set is contained in A at the next visit, which is disjoint from the second set, giving a+b<=m_C. The first segment has at most a-1 visits (sizes grow from at least two), and the second at most b-1 (sizes shrink to at least two). Their total is at most m_C-2. Therefore every directed path has at most m_C-1 hidden visits, including paths starting or ending at hidden literals in the path-exhaustion argument. This uses the joint disjointness at the transition; adding two independent maximum segment lengths would lose a factor of approximately two.

## 3. Paid cubic upper bound

Use the verified signed face and path-exhaustion identities of the earlier boundary theorem. For this connected core with l old roots, h temporary hidden vertices, e physical skeleton edges and T triangular faces, we have

    0<=T<=l-2,
    P<=2e-4h<=2l-4+T,
    4h<=P*(maximum hidden visits per directed path).

The last inequality counts the two literals of each hidden coordinate, each appearing in at least two paths. It is the prior exact incoming/outgoing arc pairing argument, now with the improved m_C-1 visit bound. The sign-run restoration of the core costs at most (l-2-T)/2 additional actual paid coordinates over h, again from the earlier signed face identity including the exterior old-boundary face. Thus the total actual core paid price of this component is at most

    ((2l-4+T)*(m_C-1))/4 + (l-2-T)/2
      = (m_C/2)*(l-2) + ((m_C-3)/4)*T.

For m_C=2 this is at most l-2; for m_C>=3 it is at most (3/4)(m_C-1)(l-2), using T<=l-2. For m>=2 define c(m)=max{1,3(m-1)/4}, a nondecreasing upper coefficient. Summing over the nonstar components, which have disjoint old sets of total size <=n', gives total core paid <=c(m)n' <=2c(m)m^2. When m=1 there is no such core.

Restore any recorded demanded direct edges from the skeleton. Since every old demand has an endpoint in K, copying the old fans only at the m labels in K suffices to remove *every* disallowed direct old-old wire, by the previously proved old-copy construction: replace the old fan by a private positive copy, attach the original old to its negative mate, preserving old projection and boundary. This costs at most m additional paid coordinates, not n'. Finally restore all the S runs for at most r=m(2m-1) additional pairs. Thus all direct permissions, including D empty, are respected with a combined extra m+r=2m^2. The displayed bound follows: m=1 core zero and extra <=2; m=2 gives <=2*1*4+8=16; m>=3 gives <=2*(3/4)(m-1)m^2+2m^2=(3m^3+m^2)/2. We make no claim that these constants are sharp.

## Independent exact controls

The native geometry replay builds 16,559 independently verified actual signed disk networks on n=5,6 and a fixed n=7 sample (only successful actual constructions are used as positives). It enumerates all minimum old vertex covers of each positive stock, 42,001 covers in total, and checks the ordered row-chain and 2m^2 kernel inequalities at 139,531 gaps. It verifies the cover-side bank property A subset K or B subset K from actual literal reachability on 191,894 hidden literals. For every case with at least one duplicate-run expansion, it deletes the required old roots in the actual graph, checks the induced projection, reconnects after representative-fan transfer to new physical matched poles, verifies the exact restored literal projection, and verifies full augmented sphere rotation and boundary face after removing components disconnected from all old labels. There are 9,352 such physical reconstructions, 10,594 duplicate olds restored, 9,638 private aggregators, and 168,109 physical edges, all checks pass.

An independent abstract chain control exhaustively enumerates disjoint nonstar bank pairs A,B with at least one side contained in K, for cover size m=1..5 and independent complement size 2..3; it computes the maximum chain of strict A growth and B shrinkage by exact dynamic programming. Every bank-chain inventory obeys the improved m-1 length bound; for m=2..5 equality is attained in these abstract banks. This is not a claim of physical realization of the maximizing chain. A separate 568,815-case integer arithmetic verification across component sizes l<=120 and all T in [0,l-2] checks the displayed signed paid inequality. These controls do not replace the proof of the general bound.
