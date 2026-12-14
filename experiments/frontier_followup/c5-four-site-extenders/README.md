# A four-site core has at most two complete triple extenders

For any finite set of distinct sites in Euclidean three-space, fix **any** four sites B. Call x outside B complete if all six triples {x,b,c} for b,c distinct in B are exact bounded open-ball traces on the full set.

**At most two sites are complete.** No condition is needed on triples inside B. If there are two complete sites, at most one of them can lack an exact pair to a site of B. These restrictions also hold in cospherical and other degenerate cases.

## A mod-two identity and its geometric meaning

We use the mod-two linking parity of Conway and Gordon, [Knots and Links in Spatial Graphs](https://people.reed.edu/~ormsbyk/138/ConwayGordon.pdf), J. Graph Theory 7 (1983), 445–453. In an embedding of K6, the ten unordered complementary triangle pairs have mod-two linking numbers summing to one. A short parity proof is in the [local cone packet](../c5-h55-local-cone-certificates/README.md): switching disjoint edges toggles two triangle-pair terms, and the reference convex diagram gives five contributions modulo two.

Select any finite set of required exact traces. Shrink witness radii slightly to make all exclusions strict without losing inclusions. A sufficiently small simultaneous perturbation preserves every chosen witness, and we may require no three sites collinear and no four coplanar. This gives a straight embedding of the complete graph. It need not preserve nontraces. Disjoint exact traces have disjoint convex hulls since the difference of their squared-distance-minus-radius-squared functions is a strict affine separator.

For distinct complete x,y, apply parity on B plus x,y. Six of the ten pairs separate x from y (choose two of B to accompany x); these are disjoint exact triangles and have link zero. The four remaining terms give, with brackets denoting triangle boundary cycles,

    Σ_{b in B} lk([B minus b], [bxy]) = 1    mod 2.

For three complete x,y,z add the equations for xy,xz,yz. At each b the three right-hand cycles inside lk add to [xyz] because each spoke occurs twice. The four cycles [B minus b] add to zero because each edge belongs to two faces. Linking is bilinear on disjoint mod-two cycles, so the sum is zero, contradicting the three odd right sides.

Equivalently, perturb as above and assign a bit to each complete x:

    s(x) = [x inside conv(B)] + Σ_{b in B} [bx meets the triangle B minus b]    mod 2.

Indeed each link in the equation is the parity of the three edges of bxy piercing the opposite face. Summing the four contributions of xy gives the parity of crossing the tetrahedron boundary along the segment, precisely the two endpoint indicators added modulo two. Thus s(x)+s(y)=1 for every pair of complete sites. In particular, if there are two, one has each bit.

Suppose bx is not an exact pair. Its three completions B minus b give [strict piercing](../c5-completion-flips/README.md) of that opposite triangle and all three other pairs from x to B are exact. The segment passes through the relative interior transversely, so this persists under the perturbation and x lies outside the tetrahedron. Each other segment from x starts at another vertex of the tetrahedron and cannot pierce its opposite face if that face is an exact triple; here we need not assume it is. Instead, since x lies beyond the opposite face on a ray from b through its relative interior, x has negative b-coordinate and the other three barycentric coordinates strictly positive. For c≠b, both x and c have positive c-coordinate, so cx misses its opposite face. Hence s(x)=1, proving the extra restriction. If all four pairs from x to B are exact and all four triples of B are exact, disjoint trace separation instead gives s(x)=[x inside conv(B)].

## A forbidden incidence pattern for C5, including H54

Let H be the missing exact-pair graph on sixteen sites with minimum strong net twelve at threshold three. A triple with two common H neighbors is forced exact by the [five-site argument](../c5-h55-five-site-guard/README.md). If B is four sites and A is three others completely joined to B in H, then **at most two outside sites in V minus (A union B) see two or more vertices of A in H**. Each would be a complete extender of B. Also at most one such site can see any member of B in H. Thus the three pairs of A cannot all have distinct fifth common neighbors outside A union B. The same test works even without a shared A, by looking directly for the six forced triples per extender. The rule does not use the total number of H edges.

A ten-site induced chart illustrates strict improvement over common-neighborhood, completion, reciprocal and five-site tests **on that chart**. Take B={0,4,5,6}, A={7,8,9}, with 1,2,3 seeing respectively 78,79,89; add H edges 12,13 and 02 and no others beyond the A–B join. It passes those tests but has three complete extenders. In fact its marked link at 0 contains K3,3 on {1,2,3} and {4,5,6}, with the edges at 2 requiring path triples. In contrast every link using only marked G triangles is planar: at 0 it is K5 minus one edge, at 4,5,6 it is K5 minus one edge plus one degree-two vertex along an existing edge, and at the other sites it has at most four nonisolated vertices. Isolates are ignored. No claim is made that this chart evades the full global linking equations or that it comes from physical sites.

Run `sh replay.sh` beside c5-h55-k4-exterior32 to check the witness. The theorem itself is analytic.

## Sharpness and finer location with an internally exact core

In generic position the bit s(x) is 1 exactly when zero or one barycentric coordinates in the tetrahedron are negative: segment bx can reach the interior of the opposite face precisely when the b-coordinate alone is negative.

If all four triples of B are exact and two complete extenders exist, all six B pairs are exact. Otherwise a missing pair in B would have four completions, the two other B sites and the two extenders. A complete extender with precisely two negative barycentric coordinates would give an exact triangle consisting of itself and those two B vertices. Its convex hull meets the segment joining the other two B vertices by the affine dependence, contradicting separation from that exact pair. Thus the extender with bit 0 has exactly three negative barycentric coordinates. The other may have zero or one.

`python -B verify.py` gives integer witnesses for both allowed patterns (0,3) and (1,3). Each has all four inner triples and all twelve required mixed triples, so the maximum of two extenders is attained even with an internally exact core. The check enumerates four-contact sphere templates using the sibling fixed-fifteen extension routines. These six-site examples do not settle C5 on sixteen sites.
