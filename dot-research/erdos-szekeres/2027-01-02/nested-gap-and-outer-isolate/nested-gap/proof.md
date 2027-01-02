# Nested shifted gaps: Q-minimum superadditivity and exact recursive fractional budget composition

Fix a common missing role0 throughout. Let X,Y be nonempty strict pair-consistent stocks, and A=Shift(X,Y;h_X): all X a values below Y, all X c values above Y, and Y entirely inserted into one gap h_X of X's d order. Let a *future* gap h in A be nested in this insertion: it corresponds to a gap h_Y of Y, allowing the two boundary gaps immediately before the first or after the last Y d rank. Equivalently after normalization h=h_X+h_Y, 0<=h_Y<=|Y|, with no X root between the new insertion and Y. For each positive marker height pair u,v,
   Q_{u,v}(A,h)
     >= Q_{u,v}(Y,h_Y) + Q_{U,V}(X,h_X)
     >= Q(Y,h_Y)+Q(X,h_X),                                  (1)
where U,V are the supplying ordinary1/2 heights of the stock Shift(Y,B;h_Y) with B a tight full-tile marker of heights u,v (ordinary0 multiplicity one suffices). Consequently
   Q(A,h) >= Q(X,h_X)+Q(Y,h_Y).                             (2)
This is a genuine nested-gap superadditivity theorem. The arbitrary-gap Q-minimum is not superadditive, as an earlier strict GP example showed; the nested hypothesis is essential to the argument.

## Exact ordinal-area proof

Construct the tight full marker B: its supplying pair body is the full ordinal tile [u]×[v]. The formula for Q is precisely the outside count of the full supplying body of a shifted join (the middle marker rank rectangles and both side curves). All d/a/c orders of the following two three-block arrangements agree:
   S=Shift( Shift(X,Y;h_X), B; h_X+h_Y )
    =Shift( X, Shift(Y,B;h_Y); h_X ).
This is an associativity statement only for the nested interval placement. The a order is X then Y then B, c order is B then Y then X; in the d order all Y/B roots occupy X's gap and B occupies Y's specified gap. The same relative order remains at either gap boundary. No such exchange of two distinct X gaps is assumed.

Write T=Shift(Y,B;h_Y), with actual supplying pair body D_T and supplying heights U,V. Because adding roots increases every cumulative prefix/suffix rank, the entire D_T is contained at the same ordinal positions in S's supplying pair body D_S. Similarly [u]×[v]=D_B is contained in D_T, and U>=u,V>=v. By exact outside-tile area formula for the inner join,
   |D_T \\ ([u]×[v])|=Q_{u,v}(Y,h_Y).
By the same exact formula for the outer join with second stock T, whose supplying heights are U,V,
   |D_S \\ ([U]×[V])|=Q_{U,V}(X,h_X).
The second formula does not require T itself to be a full tile: the outside area depends only on its two supply heights, not its internal occupied cells. The two displayed sets are disjoint, both subsets of D_S outside [u]×[v]; the first is inside [U]×[V], the second outside it. Finally because S is also the direct Shift(A,B), its outside area from [u]×[v] is exactly Q_{u,v}(A,h). This proves (1) without double-counting inside tiles or requiring simultaneous attainment of their bounding rank rectangles. Taking a minimum in u,v gives (2). No current minimizing parameters of X or Y need agree.

## Composition of the actual fractional cover budgets

Suppose additionally that the two smaller gaps have their full fractional Q-budget conclusions, equivalently a fractional cover using their genuine local ordinary0-chain compatible buckets, occupancy at most one per bucket and total occupancy <=Q(X,h_X) or <=Q(Y,h_Y) respectively. The previous exact staircase Hall surplus theorem for the join Shift(X,Y) extends the X cover and transports every Y local bucket's chain distribution into residual true global buckets. Its capacity hypothesis holds exactly because X spends <=Q(X,h_X). Transport preserves the covered roots, all chain eligibilities, and total used occupancy of Y, and does not double-use the X capacities. Thus the joined fractional cover of A has total occupancy at most Q(X,h_X)+Q(Y,h_Y), which is <=Q(A,h) by (2). This closes the actual fractional Q-budget at the nested gap.

In the no-coherent class all the needed shifted-realization and rank-transfer results are already available. The argument does not require a single fixed choice of weights or actual integer coloring: use the fractional cover equivalence, or its expanded weighted clone criterion, and the same capacitated Hall plan. Integral local covers also combine integrally through the ordinary Hall matching.

By repeated application, any same-role chain of nested shifted insertions and nested future gap inherits its Q-budget from the smaller constituent gap budgets. The proof does not address future gaps outside the inserted d interval (several distinct X gaps), shifted decompositions in a different cyclic missing role, or an arbitrary Q_min over all gaps. These are the genuinely remaining composition cases.
