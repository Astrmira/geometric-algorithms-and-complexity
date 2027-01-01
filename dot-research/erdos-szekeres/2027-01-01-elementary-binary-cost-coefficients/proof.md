# Elementary complete coefficient inequality for binary costs t_i in {0,1}

This is an independent elementary proof of a case already implied by main path_dual.md's t≤4 / seventeen-point theorem, not a newly settled previously open slice. It uses only elementary pair H constraints and no special ES_n theorem; useful as a model for larger costs.

Take any legal table on an actual planar GP x-ordered stock, arbitrary D≥0, t_i=E_i+F_i−D ∈{0,1}. For every pair i<j,
    E_j−E_i≥H_ij−1−t_i.
For all pairs H_ij≥2, since a direct edge is a one-edge cup and cap. If there is any intermediate point, its triple with the endpoints is either a cup or cap of two edges, so H_ij≥3.

Therefore E_i is nondecreasing across the stock, because t_i≤1. A fixed E-level has at most two points: three would give a pair spanning an intermediate vertex, forcing E difference≥1. If a level has two owners, the first must have t=1, by adjacent H≥2. Thus each level has at most one t=0 point. Moreover, if level a−1 contains a t=0 owner and level a contains two owners, the pair from that t=0 point to the second owner of level a has an intermediate point and E difference one; it would require E difference≥2. Impossible.

Boundary: E_i≥0. At most one point can have E=0 since every nonfirst point has an incoming cup of length one. Also E_i≤D+t_i≤D+1 because F_i≥0. A point with E=D+1 must have t=1,F=0, hence is the unique rightmost point (any outgoing edge would require F≥1). If level D has a t=0 owner, its F=0 likewise forces it to be the rightmost, so it cannot coexist with an E=D+1 owner. Levels above D+1 are empty.

For N≥1 (thus every allowed N≥max t except N=0), factor (1+x)^{N−1} from each point's coefficient polynomial x^{E_i}(1+x)^{N−t_i}. A t=1 point at E=a contributes x^a, and a t=0 point contributes x^a+x^{a+1}. Thus the residual coefficient at exponent a equals the number of level-a owners plus the number of t=0 owners at level a−1.

The residual target is
    (1+x) sum_{j=0}^D x^j.
Its constant and degree-D+1 coefficients are one, interior coefficients (a=1,…,D) are two, and all outside vanish. For interior a the preceding level contributes at most one t0, and if it contributes one the current level has at most one owner, by the geometric pair observation. Hence residual coefficient≤2. At a=0, at most one level-zero owner, with no preceding t0. At a=D+1, at most one owner, and it cannot coexist with a t0 at preceding level D, as above. At a=D+2 there are no owners and no t0 at D+1; all further terms likewise zero. This proves pointwise polynomial coefficient domination even when D=0 (only the two boundary terms). Multiplying by (1+x)^{N−1}, with all nonnegative coefficients, proves simultaneously
    sum_i binom(N−t_i,A−E_i) ≤ sum_{j=0}^D binom(N,A−j)
for all integer A.

If N=0 and N≥max_i t_i, all t_i=0; every pair strictly increases E. All E lie in [0,D], so each integer level has at most one owner, proving the coefficient inequality directly. If max t=1, N=0 is not an allowed parameter.

In particular summing the unsimplified coefficient polynomials at x=1 gives sum_i 2^{−t_i}≤D+1, with no need for interval charging. This proof relies only on the two sharp elementary lower bounds on H; the analogous residual-polynomial question for t≤2 is a possible next step without using a small-ES theorem.
