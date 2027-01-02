# Unbounded simultaneous top-slice failure of all three Greene/RSK proxies

## Exact statement

For every integers m>=2 and k>m there is a true strict additive rank stock of N=6mk roots such that, in each role r, its ordinary unit role-r chain maximum is 2k. Let H_r(h) be the number of positive pair cells in the other two roles for which a compatible triple can have role-r count at least h. Let lambda_r be the RSK shape of the role-r permutation (stage r order with stage r+1 ranks), and lambda'_r(h) its conjugate column height. Then simultaneously for all three roles,

  H_r(2k)=1,  lambda'_r(2k)>=m.

More generally for all integer h with max(k,2m)<h<=2k, H_r(h)=1 while lambda'_r(h)>=m. In particular when k>=2m, this unbounded-factor failure lasts for the entire upper half h=k+1,...,2k, in all roles at once.

This refutes both the pointwise Greene slice lower proxy H_r(h)>=lambda'_r(h) for some choice of role, and its relaxation by any universal multiplicative constant even allowing that role choice. It does not refute the genuine summed direct-count conjecture N<=|D^+|: the lower slices may compensate.

## Base child with arbitrary deficit

Use natural stage coordinates s=(a,c,d)=(a,b-a,-b), so their sum is zero, and the physical normalized tropical root is (a,a+c,0). Take two layers of m roots each, indexed i,j=0,...,m-1:

  first X_i:  s=(2i, m-i, -m-i);
  last  Y_j:  s=(4m+j, 6m-2-2j, -10m+2+j).

Every stage rank is strict within the child. Within X, a increases while c and d decrease. Thus every pair is role1 comparable (in reverse index order), and no same-role pair in 0 or 2. Within Y, a and d increase while c decreases, so every pair is role2 comparable and none in 0 or 1. Across the layers, both a and c increase from X to Y and d decreases; every cross pair is role0 comparable oriented X to Y.

Consequently role0 has maximum chain 2 with m disjoint 2-chains X_i,Y_i. Its top pair area is exactly 1: a role0 2-chain must start in X and end in Y. The role1 partners have stage1 cutoff at least that Y label, hence all lie in Y, which is a role1 antichain; the role2 partners have stage0 cutoff at most the X label, hence all lie in X, a role2 antichain. Each other role has width at most 1. The triple with one in each partner role is realized by the two endpoints of any role0 2-chain (the end Y supplies role1, the beginning X supplies role2), since its end d is smaller than its beginning d. The other two unrestricted role maxima are each m.

## Real directional refinement

Replace every original root s in this child by k roots

  L*s + t*(1,1,-2),  t=0,...,k-1,  L=10(k+1).

All cross-original-label stage comparisons retain their signs because old differences are nonzero integers and 2(k-1)<L. Inside one small block, all k roots are comparable only in role0, and form a strict chain in it. Their other two same-role widths are one.

Thus in this refined child U:
- role0 maximum is 2k, and there are m disjoint 2k-chains, by taking each entire X_i block followed by the entire Y_i block;
- the role1/2 maximum remains m. Indeed a role1/2 chain uses at most one point from each original block and follows exactly the original stage comparison; conversely any original chain selects one point per block.
- any role0 chain of length h>k must use both one X block and one Y block (distinct blocks of the same layer remain role0 incomparable). The role1 partners must therefore lie in Y's blocks and are mutually role1 incomparable, including inside a block; the role2 partners lie in X's blocks and are mutually role2 incomparable. Hence H_0(h)=1 for every k<h<=2k, with the same endpoint witness as above.

No generic coordinate or asymptotic hypothesis is used beyond the chosen strict scale inequality.

## Simultaneous three-role isolation by a physical macro

Let A=100 L(m+1). Use three group centers in stage coordinates
  (-A,A,0), (0,-A,A), (A,0,-A),
equivalently tropical roots (-A,0,0), (0,-A,0), (A,A,0). For group r=0,1,2 cyclically rotate the stage coordinates of U by sending coordinate j to (r+j) modulo 3, then translate by center r.

Their physical tropical root differences give the following strict forbidden-role relation: for any root of group r and any root of distinct group q, the outgoing forbidden class is exactly r and the reverse outgoing forbidden class exactly q. For the centers alone, this follows by comparing the three coordinates of the difference: their unique maximum is at r, minimum at q. The smallest gap between the center difference values is A. All individual stage-coordinate offsets have magnitude at most 10mL+2k, and each normalized tropical coordinate is one stage coordinate or its negative (b=-d). The change in any pairwise difference-value gap is bounded by 4(10mL+2k)<A. Thus the signs and unique extremal classes persist across every real pair. Within groups, stage differences are unaffected by translation and are precisely the rotated child comparisons, so the entire stock has all three strict orders.

In role r, the designated group r has unrestricted maximum 2k, and both other groups have maximum m. An overall role-r chain using only the other groups has length at most 2m<2k. Any role-r chain using a root of group r cannot coexist with any outside root in any role: for that pair the group-r endpoint's forbidden class is r. Therefore the overall role-r maximum is 2k and any positive compatible triple with role-r count h>2m lies entirely inside group r. For h>max(k,2m), the refined child calculation gives exactly H_r(h)=1.

The m disjoint 2k role-r chains in group r are also chains in the full stock. Greene's classical theorem (C. Greene, "An extension of Schensted's theorem", Advances in Mathematics 14 (1974), 254–265) says the largest cardinality of a union of m increasing subsequences of a permutation is the sum of its first m RSK row lengths. These chains have 2km roots, while no row length exceeds the LIS maximum 2k. Hence all first m row lengths equal 2k, so lambda'_r(h)>=m for every h<=2k. This completes the arbitrary-factor simultaneous counterexample.

This proof uses the exact role compatibility rule, not just an abstract graph. All final coordinates are explicit integers. If desired, a sufficiently small rational generic perturbation preserves every strict comparison and removes ordinary planar collinearities before clearing denominators; this does not change the RSK or direct body profile.

## Exact companion controls

The deterministic checker constructs these coordinates for m=2..8 and k in {m+1,2m}. It verifies all three strict stage orders, every cross-group forbidden role, every one of the explicit disjoint long chains, RSK insertion shapes, and all direct height slices via the exact common-cut LCS oracle (a Fenwick implementation compared against the independent slow table for smaller banks). There are 14 banks, 3,864 actual roots across them, and 559,776 cross-group comparisons. The smallest bank m=2,k=3 has N=36, total |D^+|=57, all three conjugate shapes (11,11,5,5,2,2), and all three height profiles (19,15,13,8,1,1). The largest m=8,k=16 bank has N=768 and |D^+|=1449, with top shape column 8 and top pair area 1 in each role.

The failure is not an artifact of irregular search: the family explains a genuine structural reason local RSK row multiplicity can live in isolated incompatible blocks, all roles at once.
