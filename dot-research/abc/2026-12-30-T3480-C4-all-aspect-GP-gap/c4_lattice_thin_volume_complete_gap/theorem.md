# Lattice-heavy small-volume convex bodies: weak linear planar nets, and full congruent strong/weak gap at every aspect

Companion to the dense-lattice progression and complete-congruent gap packets. All results concern distinct integer stocks unless a separate perturbation argument is specified.

## 1. Thin-area planar theorem
For any finite P⊂[n]^2 and integer s>=1, there is a universal ambient lattice weak hitting set of size O(n²/s) for every convex K containing at least s points of P and having area(K)<=s/32. The hitting set does not depend on P or K. In particular no aspect bound is needed.

Let H=conv(K∩P) inside K∩[n]^2. A zero- or one-dimensional H directly yields a singleton or a consecutive primitive lattice progression of length >=s. Otherwise use John ellipsoid E⊂H⊂2E. Transform E to the unit disk; the integer lattice becomes an affine lattice of covolume pi/area(E). Use the Gauss reduced unimodular basis u,v of the adjacent dense-lattice packet, with ||u||<=||v||, reduced parallel component and |v_perp|>=sqrt(3)||v||/2. If ||v||<=1/4, the number of H lattice points is at most

  (1+4/||u||)(1+6/||v||)
  <=425/(16 ||u||||v||)
  <=425 area(E)/(16 pi)
  < 9 area(K) <=9s/32 <s,

contradiction. Thus ||v||>1/4, the radius-2 outer disk meets at most 25 lattice rows parallel to u, and one row contains >=s/25 original selected stock points. All intervening consecutive lattice points between its extreme stock points lie in H by convexity, giving a primitive AP of length >=s/25. This AP is wholly inside the original integer cube. For s small choose all ambient lattice points at constant-factor overhead. Otherwise choose q the largest power of two <=s/25, hence q=Theta(s). Use the union of the two coordinate-strip lattices x≡0 mod q or y≡0 mod q in [n]^2. Every primitive integer AP direction has at least one odd coordinate, so as its running parameter executes q consecutive values, that coordinate runs through all residues modulo q. Thus the AP meets this fixed net. The size is <=2n floor(n/q)=O(n²/s). The count is unchanged if an extreme stock point is on K's boundary; convexity includes the intervening segment.

General d>=2: in the adjacent progression proof's thick branch, the reduced basis lengths g_i are all small, and the lattice count is at most C_d/product_i g_i = C_d/det(Lambda) = C_d' volume(E) <= C_d' volume(H). Hence whenever volume(K)<=c_d' s for a sufficiently small fixed c_d'>0, that thick branch is impossible, and the proof selects a heavy last-coordinate fiber reducing rank to at most d-1. If the original hull was lower-dimensional, it is already rank at most d-1. The progression supplied by the inductive proof thus has at most d-1 nontrivial lengths, with the same fixed-d size fraction c_d s. Its nested dyadic modulus tuple has at least one exponent zero. The number of compositions of k with at least one zero is O_d((1+k)^(d-2)) rather than O_d((1+k)^(d-1)). Consequently the universal weak net for such small-volume heavy convex ranges has size O_d(n^d log^(d-2)(2+s)/s). This is a one-rank saving, not a claim for all convex ranges independent of volume.

## 2. Apply thin-volume bound to the complete congruent ellipse class at arbitrary large kappa
Take the HS base sample P⊂[n]^2 as in the prior packets, r=2 floor(gamma log M), N=n², R0=8N/r, |P|>=alpha N/2, the actual common ellipse semimajor a=2n, semiminor b=a/kappa, kappa>=R0. Re-use the source-selected strong traces and disjoint one-direction heavy rows, each with >=2|P|/R0 labels. They give the already-proved strong Omega(N)=Omega(R0 log R0) and weak Omega(R0) lower bounds for the full congruent class.

Choose any sufficiently large R and kappa (no order between them required), and base R0 comparable to min(R,kappa) with R0<=min(R,kappa), by the prime interpolation from the HS packet. Take J=floor(R/R0) separated translations of the stock, distance between stock boxes >4a, so every full-class ellipse can meet only one copy. On a given copy, every globally heavy range contains at least J|P|/R >= |P|/(2R0) >= alpha r/32 selected labels. For large r use the integer threshold s=ceil(alpha r/32)=Theta(r) (or use strict threshold); the preceding inequality implies integer count >=s. The ellipse area is

  pi*a*b = 4 pi N/kappa = pi R0 r/(2 kappa).

For kappa/R0 at least the fixed constant 1024 pi/alpha, its area is <=alpha r/2048 <=s/32. The planar thin-area theorem applies to every heavy ellipse on that copy, simultaneously, using O(N/s)=O(R0) ambient lattice points. An equivalent direct check in affine ellipse normalization bounds full lattice point count in the thick case by (1+2/||u||)(1+3/||v||)<=117/(16 ||u||||v||)<=8ab, which is also below the heavy threshold for sufficiently large kappa/R0.

For kappa/R0 below the above fixed constant, the local square fence from the preceding packet uses O(kappa)=O(R0) points per copy, piercing even nonheavy ranges meeting it. Thus all kappa regimes admit weak O(J R0)=O(R), while the disjoint heavy row ellipses still require Omega(R). The strong lower is Omega(J N)=Omega(R log R0)=Omega(R log min(R,kappa)); strong upper simultaneously is O(R log R0) by separate VC nets on each copy, with relative threshold J/R>=1/(2R0). Therefore for every sufficiently large pair R,kappa there exists one actual complete congruent rotating ellipse class on an integer stock with sharp strong Theta(R log min(R,kappa)) and weak Theta(R) sizes.

Scope: the earlier fence branch admits rational general-position perturbations that preserve strict finite lower traces and all upper fences. The thin-volume branch relies on true integer-lattice convex-hull APs and is not claimed for general-position perturbations. No bound of O(R) for all stocks at arbitrary aspect follows. This is a same-stock existential separation; the general weak asymptotic lower for very eccentric ellipses remains distinct.

## 3. Exact controls
replay.py independently constructs six rational-direction highly eccentric ellipse banks on sampled integer grids, solves their exact Gauss-reduced metric bases, checks the unit-disk lattice determinant identity, verifies thin-heavy ranges meet at most 13 primitive rows, and locates actual residue-grid lattice points within selected stock row intervals, checking both cube and ellipse membership exactly. It tests the sharper direct ellipse cutoff s>8ab as well as the modulo hit. The general volume/rank argument is derived from the adjacent theorem; no probabilistic strong lower is emulated in this control.
