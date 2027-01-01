# C6: The sharp affine-plane direction palette cannot be realized by bounded-complexity one-dimensional macro normal sweeps

This is a second restricted obstruction accompanying the ordered-chain 4/5 exponent theorem. It explains why that theorem's abstract exact finite-field direction-color construction cannot be inserted directly into the standard trigonometric moment-curve macro architecture, even with arbitrary local second-order shapes and extra chain edges.

## 1. Abstract sweep obstruction

Let k be the number of ordered daughter labels 1,...,k per macro cluster. Let K=binom(k,2), choose a prime power q with K<=q<2K, and use M=q^2 macro labels F_q^2. Choose *any* onto map of its q+1 affine directions to the K unordered daughter label pairs. At macro pair i,j let the required pair at both endpoints be the slot assigned to their affine-line direction, exactly as in the sharp abstract example. We only require that these intended edges be present; other edges may also be allowed.

Suppose the macro points carry any one common total order (not necessarily an order of coordinates in the finite field). For each center i and partner j, its available local edges form an increasing-subsequence chain of the k ordered labels. Suppose also that for each i and daughter pair p, the Boolean indicator of its availability as j traverses the common order excluding i changes at most Ck times, for an absolute constant C. Then for all sufficiently large k this model cannot contain the entire designated finite-field 2+2 hypergraph. More generally it is already impossible to meet the endpoint requirement for every macro pair with the stated availability and change bounds; the proof needs no real geometry.

This is not a universal obstruction to the F_q scheme by arbitrary normal maps. It does not forbid some different one-dimensional-sweep palette from attaining a polynomial independence exponent.

### Proof

Call a daughter pair long if its label difference is at least ceil(k/4). Let P be the number of long pairs. For k>=4, P=(k-ceil(k/4))(k-ceil(k/4)+1)/2 >=k^2/8>=q/8. From the surjective direction map choose a distinct direction representing each long pair, so different chosen directions represent different long slots. Restrict attention to these P directions; every corresponding macro pair requires its long local edge. Extra directions mapping to a long slot are simply ignored.

At a fixed partner j, the intervals of all chain edges have disjoint interiors in the label order, and the sum of their lengths is at most k-1. Thus at most four long edges can be available simultaneously, no matter how the local chain is chosen.

Partition the common macro order into disjoint consecutive blocks J of size B=128, dropping any last incomplete block. For center i outside J, let d_{i,J} be the number of distinct chosen long directions realized by pairs (i,j), j in J. Summed over all such centers, the total occurrence count is at least B P(q-1)-B^2: for each j and each chosen direction, exactly q-1 other macro points lie on the line through j in that direction, and discarding centers inside J loses at most B-1 per j.

For any two different partners j,j' in J, at most q-2 centers i outside J can see them in the same direction: they must lie on the unique affine line through j,j'. This bound also holds if we require that direction to be one of the chosen long ones. Each multiplicity m of a long direction over a block contributes m occurrences but just one distinct color, with m-1 <= binom(m,2). Therefore the total distinct-color count across centers obeys
sum_{i outside J} d_{i,J}
 >= B P(q-1)-B^2-binom(B,2)(q-2)
 >= 16 M - 8144 q - 128
 >= 8 M,
for q>=2048 (the preceding inequality uses P>=q/8 and M=q^2).

If all but U centers see at most four distinct long slots in that block, their sum is at most 4M+B U. Hence at least U>=M/32 centers see more than four distinct needed long slots. At each such center the actual long-edge availability set cannot be constant throughout that block (it contains at most four at any given sample). At least one of its chosen long-slot indicator bits must change between two adjacent partner positions inside the block. Distinct blocks charge distinct transitions for that center. Thus the required total number of chosen long-edge indicator changes over all M centers is at least
floor(M/B) * (M/32) >= M^2/(64B) = M^2/8192
for M>=2B.

On the other hand the individual switch bound gives at most M P C k <= (C/2) M k^3 total changes. Since M=q^2>=K^2=Omega(k^4), the lower bound is eventually strictly greater than the upper. For example the coarse displayed constants contradict whenever q>=2048 and M>4096 C k^3. This proves the claim. No restrictions on the global order or on where extra available chain edges occur were imposed.

## 2. Application: all rational/real trigonometric moment-curve macros and arbitrary second-order daughter shapes

Take the macro curve u(theta)=(cos theta,sin theta,cos 2theta,sin 2theta) of the previous exact rank-one cluster construction, any M distinct macro parameters, and nonzero tangent directions along the curve. Scale doesn't matter for orthogonality; parameters may be real or rational circle points. At center theta_i rotate coordinates to theta_i=0 and write phi=theta_j-theta_i. The unit-normal direction of the supporting pair edge is a positive scalar multiple of
n(phi)=(1+cos phi, sin phi, -cos phi/2, -sin phi/2).
Indeed for a curve point at angle theta,
(1-cos theta)(1-cos(theta-phi))
 = 1+cos(phi)/2 - n(phi) dot u(theta)
is everywhere nonnegative and vanishes precisely at theta=0,phi modulo 2pi, with double zeros. Thus n(phi) is a strict macro support normal orthogonal to both tangent directions and the pair chord. It is unique up to positive scalar: any trigonometric polynomial of degree at most two with those double zeros, after multiplying by z^2 for z=e^(i theta), is a scalar multiple of the degree-four polynomial with the prescribed double roots, so the real space of such functions has dimension one. This is also precisely the rank-three orthogonality property used in the rank-one geometry theorem.

For fixed local second-order vectors w_b (arbitrary subject to any desired tangency or sphere constraints), its projected height is H_b(phi)=n(phi) dot w_b, a trigonometric polynomial with only 1,cos phi,sin phi terms. Fix daughter labels a<b with local strictly increasing t's. For their pair to be a strict upper-chain edge, for every c!=a,b the interpolating-line residual
(t_b-t_a)(H_c(phi)-H_a(phi)) - (t_c-t_a)(H_b(phi)-H_a(phi))
must be strictly negative. This is another trigonometric polynomial of degree one. If it is identically zero, that pair is never a strict upper edge, so its availability indicator is constantly false. Otherwise it has at most two zeros in one full circle. Consequently the pair's availability can change at most 4(k-2) times along the common cyclic macro order cut at any point, with center i omitted. The factor four safely allows an exact sampled zero to contribute two adjacent changes (each zero can belong to at most two closed successive-sample intervals). The center-dependent rotation merely shifts the parameter and preserves cyclic order. Positive rescaling of n does not affect these inequalities.

By the preceding C6 rank-one geometric theorem, under the stated second-order GP and fixed finite small-cluster assumptions, every actual 2+2 facet between macro clusters uses a strict upper-chain edge at both endpoints. Thus the abstract sweep obstruction applies with C=4. For sufficiently large k there is no way to realize the complete sharp affine-plane direction-color subfamily in this architecture, even if the micro shapes w vary arbitrarily from cluster to cluster and many additional upper-chain edges are allowed. This does not refute a varying-dimensional-type macro arrangement with higher normal complexity, higher-order or rank-degenerate refinements, or any other route to the original C6 asymptotic question. It only rules out this particularly tempting lift of the exact finite-field combinatorial construction.

The same switch argument applies to other common-order macro sweeps whenever pairwise residuals are bounded-degree real algebraic/trigonometric functions with O(1) roots per other label. No such common-order bound has been established for arbitrary 4D stocks.

## Controls

Run node check.js. It reconstructs 12 actual finite-field macro orders (q=8,16,32,64, three orders each), with P selected long directions as in the formula. Over 360 consecutive blocks and 882,240 center-blocks, verifies exact occurrence count, at-most-q-2 repeated-color pair bound, distinct-versus-repeat inequality, and lower bound on centers seeing >4 distinct long slots. It records 29,660,932 chosen-direction occurrences, 9,343,342 colliding pairs, 22,645,176 distinct-color counts, and 880,961 center-blocks exceeding width four. These are finite combinatorial controls, not large-k geometric impossibility checks (the general proof is above). It additionally evaluates 176 kinetic local banks k=4..25 on 201 exact rational half-angle samples each. The scaled normal is (4,4t,t^2-1,-2t) at t=tan(phi/2); all height comparisons are integer polynomials after clearing the sample denominator. Across 4,174,368 pair samples /16,467,622 residual sign evaluations it checks chain span budget and all 20,768 pair switch bounds, with 5,953 observed changes. Lastly BigInt exact inequalities at k=64,128,1024,10000,100000,1000000 verify the general forced-change estimate and concrete eventual contradiction. This is an independent architecture barrier, not a proof that C6 is impossible or that its original polynomial improvement is false.
