# Natural paid normal-cut connectivity is NOT submodular

A short pure represented-subspace method boundary for the proposed basis-independent paid-width analogue. The prior exact branchwidth algorithm applies to integer symmetric submodular connectivity of ordinary retained row spans (fixed ground). It cannot simply be invoked on the following natural *minimum over paid deletions* function. Counterexample with unit owner weights; also lift to ALL DISTINCT rank-two groups, not dependent on rank-one simplification. No actual B2 solver lower bound, no claim physical source realizes this abstract representation, and no impossibility of a different paid connectivity relaxation.

Given labeled subspaces E_i of a vector space over GF2, ground [n], write V(S)=span of their union. For a cut S,T complement and deletion set P⊂ground, define paid cost

	f(S)= min_P [ dim(V(S\P)∩V(T\P)) + μ |P| ].

The ordinary undeleted cut intersection rank is symmetric submodular. This paid function is symmetric and nonnegative with f(empty)=0, but in general not submodular (even multiply by denominator to make values integer).

## Explicit seven-line unit-weight counterexample

Work in GF₂³, using binary masks for vectors, with seven labeled rank-one groups spanned by

	a=4, b=2, c=1, d=5, e=7, f=5, g=6.

The labels d,f are distinct repeated rank-one groups, each weight1. Set μ=1/4. Let X={a,d,f}, Y={d,e,f}; then Z=X∩Y={d,f}, U=X∪Y={a,d,e,f}. We claim

	f(X)=1/2,    f(Y)=1/2,    f(Z)=1/2,    f(U)=3/4.

For these four cuts a zero retained intersection is achievable by deleting respectively two, two, two and three groups. Each cost <1, so any retained intersection of positive integral rank cannot be optimal; checking minimum deletion counts to zero suffices.

- X left span of a,d is the plane containing a,c,d; right vectors b,c,e,g span full rank3. No single deletion suffices. If a left group deleted, at least one nonzero remains and right still full. If right group removed, right still full except removing b gives rank2 span{c,g} containing c from the left (e=c+g). Thus still intersection. Delete a,b gives left span d, right span{c,g}={0,c,g,e}; d not in it, intersection0.
- Y left span{d,e} contains b=d+e; right a,b,c,g spans full rank3. A single left deletion leaves nonzero. A single right deletion leaves full rank except removing c gives span{a,b} containing b from left. Delete c,e leaves left span d, right span{a,b}={0,a,b,g}; disjoint.
- Z left span d from two distinct copies; at least one remains after any single deletion. Right a,b,c,e,g stays full after any single deletion (direct rank check), so intersection nonzero. Delete a,b yields right span{c,g}, left span d; intersection0.
- U left a,d,e,f spans full rank3, right b,c,g also full. Any ≤2 deletions either leave one whole side full and the other nonempty (both sides have at least3 labeled nonzero vectors), or delete one on each. In the latter case both retained spans have dimension at least2: left after removing one still has d and e or d and a or all three; right after one has two distinct nonzero vectors, independent. Two dimension≥2 spaces in dimension3 have nonzero intersection. Delete a,b,c leaves left span{d,e}={0,d,e,b}, and right span g with g outside, so zero intersection.

Therefore minimum paid costs stated. Submodular inequality fails:

	f(X)+f(Y)=1 < 5/4=f(X∩Y)+f(X∪Y).

Multiplying by 4 gives an integer normalized symmetric counterexample too. Unit weights already suffice.

## All distinct rank-two group lift (same values)

If rank-one groups or repeat lines are unwelcome, adjoin seven independent private coordinates p_i, one for each labeled group. Replace original group with E_i=span(v_i,p_i) in GF₂^{10}, where v_i is its indicated nonzero original vector extended by zeros on the new coordinates. Every resulting group is rank2 and distinct (private coordinate support), including d/f. For ANY disjoint retained L,R,

	span(E_i:i∈L) = span(v_i:i∈L) ⊕ span(p_i:i∈L),
	span(E_i:i∈R) = span(v_i:i∈R) ⊕ span(p_i:i∈R).

The private-coordinate supports of disjoint groups do not intersect, so their span-intersection dimension is precisely the original rank-one group intersection dimension. Consequently every cut/deletion paid cost, hence every value of f, identical in both representations. This gives the same non-submodularity with all groups proper rank2 and distinct, exactly the sort of group ground used for abstract essential-row span connectivity. It does not prove such a configuration is realized by any particular full-affine-saturated physical input.

## Exact finite corroboration

c4-synthetic-paid-normal-cut-min-deletion-connectivity-nonsubmodular-seven-lines-ranktwo-lift-replay-20261228.js enumerates all 2^7 cuts and all 2^7 deletion subsets, computing exact scaled costs by GF2 rank in the original and distinct-rank2 lifted arrangement, verifies all cut/deletion costs equal, and reports the four minima above and strict inequality. 16,384 cut/deletion exact comparisons PASS, four minima 2,2,2,3 in scale4. This is pure represented algebra, not native raw.

Consequence: the primary Korhonen–Oum integer symmetric submodular connectivity branchwidth algorithm cannot be applied to f simply because ordinary span rank connectivity is submodular; this natural paid minimum must either be replaced by a genuinely submodular relaxation with useful measured guarantees, or handled by a different method. The example gives neither an impossibility of basis-independent paid decomposition nor a lower bound on any actual solver.
