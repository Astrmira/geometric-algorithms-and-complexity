# External F0-chain budget: exact scattered-marker identity, global equivalence, and sibling composition

Fix common missing role0, and let A be any nonempty no-coherent strict rank stock. Let T be a finite nonempty F0-chain of additional roots, with all its a coordinates above A and all its c coordinates below A. T's d order is arbitrary: its roots may occupy many distinct gaps of A, in any order relative to their a order. Define the external-chain residual
     R(A,T) = |D12(A union T)| - |T|,
where D12 is the full actual compatible supplying pair body. Unlike the one-gap Q, this need not subtract a contiguous rectangular tile. The symbol R here is a budget, not a right-side stock.

Then R(A,T)>=F0height(A) universally: select a longest F0-chain in A and adjoin all T, which is still a single F0-chain. On these roots use ordinary1 ending rank and ordinary2 starting rank in the full stock. Any two F0-comparable roots are compared in one of these two ordinary roles, forcing different codes; each code is present in D12 by its prefix/suffix chain certificates at the actual d coordinate. Thus at least F0height(A)+|T| cells exist. This lower bound alone is not a fractional budget for arbitrary A.

## 1. Exact scattered-chain marker identity

Replace each macro T root by an ordinary0 microchain of exactly m roots (ordinary0 increasing a,c and decreasing d), preserving every macro relative order, including its chosen d-gap location. Write S_m for the resulting union with A. The no-coherent class is preserved: build the stock by successively inserting these microchains in increasing macro a order, each after all existing a and before all existing c, and in its designated d gap between previously present macros. Each step is a known no-coherent shifted join. T itself consists of F0-separated macro microchains. It need not be a tight rectangle marker, or occupy one gap.

The role0 bank of S_m splits into the m critical loops in the last T macrochain and the clipped A bank of (H0^A-m)_+. This is exactly the same block-rank argument used for the one-gap shift: all A/T pairs are F0-comparable, so an ordinary0 chain cannot cross the two blocks. Their a/c rank threshold blocks are consecutive and separated, irrespective of d interleaving. The T macroblocks all have equal height m; their internal clipped earlier banks vanish, leaving the genuine m last-block loops. Thus the A-side contribution to K is the usual exact C_m(A), because opposite cuts through A exclude all T roots by their c/a thresholds.

For any one of the m last-block role0 loop arcs, the opposite role1 and role2 restrictions contain all A, all earlier T macroblocks, and nonempty respective portions of the last macro microchain: the G restriction uses c>=c_f, H uses a<=a_f. Both contain the actual loop root. No supplying ordinary chain uses two roots of any microchain (the two supplying coordinate orders are opposed internally). Their macro chain ranks therefore coincide with the rank curves of A union T. More precisely, at a macro d cut not within the last block, one may select any eligible representative of every fully present macro in the usual way; if a desired compatible ordinal pair is certified at the last macro's d position, the shared actual loop root supplies that macro simultaneously in the two restrictions. Conversely every actual cut within a microchain maps to its macro d position with weak inclusion; no actual chain yields a strictly larger macro rank. These statements also apply to any already-cloned A as long as all T macro positions fall in its stated gaps. Hence the full supplied pair body for every T-loop arc has exactly |D12(A union T)| cells, not merely an inequality or a product of independent supply maxima.

We have proved the exact identity
      K(S_m) = C_m(A)+m |D12(A union T)|.
Since |S_m|=|A|+m|T|, the assertion K(S_m)>=|S_m| for all m is precisely
      C_m(A)+m R(A,T) >= |A|.                              (1)

The same identity holds after replacing A's roots by arbitrary positive ordinary0 integer microchain multiplicities, with each T macro inserted in the corresponding unchanged gap. All supplying macro banks and pair-body compatibilities survive these clones, by the earlier exact clone theorem: a supplying chain takes at most one root per macro, and a common cut at a macro can use the same representative. The eligibility rectangles for clipped A ordinary0 chains correspond to the original macro thresholds.

## 2. Exact equivalence of the external-chain fractional budget

Consider the substantive budget property
     chi_frac(A)<=R(A,T) for every external F0-chain T.     (2)
Here chi_frac is the genuine fractional occupancy LP over actual A pair buckets. It is not an arbitrary cover of abstract axis-rank codes.

The unrestricted no-coherent co-point count K>=number of roots implies (2): apply that count to every scattered-chain S_m above, including arbitrary positive integer ordinary0 microchain expansions of A. Then (1) gives all the weighted clipped inequalities at rational weights/cost parameter after uniform integer scaling, and by continuity gives nonnegative weights (zero obtained by positive limits in the fixed original rank rectangles). The existing exact LP dual equivalence gives precisely (2).

Conversely (2) includes every original tight full-tile marker inserted in a single d gap, because that marker is an F0-chain in macro coordinates. For such a T of uv roots, |D12(A union T)|−|T| is exactly the gap interface count Q_uv(A,h). Minimize u,v to get the full fractional Q-budget at every gap. The earlier exact shifted-cut criterion and recursively complete no-coherent shifted decomposition then give K>=n on the entire no-coherent class (rotate roles as needed). Thus (2) is actually an equivalent global target, not a gratuitously stronger assumption that can be dismissed independently of the count. A violation of (2), with a certified dual weight witness, would produce a genuine no-coherent K<count root stock via the weighted scattered marker construction; the established physical realization/K=V=J transfer then applies to that stock. No such violation is claimed.

In particular all width-tight A (chi_frac=F0height) already satisfy (2) from the universal chain bound at the beginning.

## 3. New sibling-capable composition using the strengthened property

Suppose A=Shift(X,Y;j) in the SAME missing role0, but future external chain T is arbitrary: its d positions need not all lie in the original Y gap or in a single gap of A. Suppose X satisfies (2). Let U be a maximum F0-chain in Y, of length b=F0height(Y). Because all Y a coordinates precede T's and c coordinates exceed T's, U union T is still an F0-chain, entirely external after X in the a/c orders. Its d interleaving is arbitrary and allowed in (2) for X.

Cumulative rank monotonicity gives
     D12(X union U union T) subset D12(A union T)
at the ordinal pair coordinates. Therefore
     R(A,T) >= R(X,U union T)+b >= chi_frac(X)+b.         (3)
This is uniform in T, including the old hard sibling gaps. It does not say that the one-gap Q minimum itself grows by b; a known counterexample shows that stronger scalar difference can fail.

If Y is width-tight, its own actual fractional cover uses b buckets. X's property (2) implies its cover uses <=Q(X,j) (take all tight rectangular marker choices in that one gap and minimize). Invoke the exact capacitated staircase Hall theorem for Shift(X,Y) to transport Y's local cover into residual genuine global buckets, with X occupancy unchanged. Then chi_frac(A)<=chi_frac(X)+b. Combining with (3) proves (2) for A at **all** external marker interleavings.

The same conclusion holds for non-width-tight Y whenever the leftover actual universal pool of X permits Y to be covered at occupation exactly b. A simple sufficient condition is
     |D12(X)|-chi_frac(X) >= b.
Every original X-X compatible bucket is a genuine global bucket with eligibility for every Y root, because Y lies entirely F0-after X. After the optimal X cover, the total residual occupancy on these buckets is at least b; distribute an ordinary0 chain cover of Y by b chains (Dilworth/Mirsky) fractionally into that residual capacity, using universal eligibilities. No single bucket is overfilled, and the resulting total usage is <=chi_frac(X)+b. More generally use the earlier universal-pool occupancy-profile/Hall recurrence where fewer universal buckets suffice; whenever it certifies total Y usage b, (3) closes (2). If the stricter Hall reserve is used, account separately for the actual residual capacity and the Q budget as in the earlier profile theorem.

This gives a rigorous closure family for same-role sibling insertion, including all singleton/ordinary0-chain/F0-chain insertions after a stock already known to satisfy the generalized property. It is **not** an induction proof over all no-coherent shifts: a general Y may demand occupancy strictly above width unless enough universal slack exists, and the property (2) for X is stronger than simply verifying one or all single-gap Q inequalities for that X. Rotated-role composition remains separate.

No fixed-coordinate or shape universality is asserted. This is exact ordinal analysis with valid no-coherent realizations and the previously audited weighted clone transfer.

Native exact control: 2,500 macro unions (2,004 truly scattered T), 17,376 A macros,12,404 T macros,34,791 expanded A roots and31,048 expanded T roots with arbitrary positive integer A weights and uniform T multiplicity. Every supplying macro shape, last-block loop bank, chain lower bound, and exact C_m+m|D| identity matches direct K computation. This verifies the scattered macro placement and weighted semantics, not the general inequality (2).
