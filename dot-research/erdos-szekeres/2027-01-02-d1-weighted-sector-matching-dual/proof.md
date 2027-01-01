# The d=1 sector's weighted Pascal lifting and unnormalized capacitated matching dual

This is an exact reformulation of the d=1 subfamily, not a proof of the general Erdős–Szekeres conjecture. It strengthens the earlier ordinary stretch route specifically by retaining the B/C split and the other-direction local rank.

## 1. Definitions and geometric polynomial equivalence

Let P be any finite actual planar GP stock with strict x,y orders, arranged by increasing x, and with common negative-slope C-cup bound d≤1. B edges have positive slope, C edges negative. Let u_i be the ordinary cup maximum ending at i; v_i the sum of the longest all-B cap starting at i and longest all-C cup starting at i (the two-direction local rank); H_ij the maximal convex size with fixed endpoints i<j, equal to the sum of longest cup and cap edge lengths between them. Let s≥0 be an integer and consider arbitrary nonnegative integer tables E_i,F_i satisfying
```
E_i≥u_i,  F_i≥v_i,  E_j+F_i≥H_ij−s for every i<j.      (1)
```
No fixed upper bound on E,F is required.

For any nonnegative integers A,B, replace every center with E_i≤A,F_i≤B by a sufficiently small actual ordinary extremal F(A−E_i,B−F_i), omitting the rest. All within-cluster slopes are chosen positive and strictly greater than every remaining cross-center slope. The independent geometric amplification proof in the preceding infinite-family packet applies verbatim, now with (1): directional bounds A,B and d≤1 are preserved, and a convex subset spanning centers i..j has ≤H_ij+(B−F_i)+(A−E_j)≤A+B+s vertices. Empty/singleton options are harmless. The count is exactly
```
Z(A,B)=Σ_i binom(A+B−E_i−F_i,A−E_i),
```
where a term is zero when E_i>A or F_i>B.

The proposed d=1 exact sector bound from main sector.md is
```
T(A+B+s;A,B,1) = binom(A+B,A)+s binom(A+B−2,A−1)
```
for A,B≥1,s≥0. The lower construction is already given there. Its unproved upper is equivalent to the following polynomial coefficient inequality for every real center stock and every table (1), for any integer N≥max(2,max_i(E_i+F_i)):
```
Σ_i z^(E_i)(1+z)^(N−E_i−F_i)
   ≤_coeff (1+z)^N + s z (1+z)^(N−2).                  (2)
```
One direction follows from the actual cluster construction at A+B=N. Endpoint coefficients A=0 or B=0 are also bounded by 1: the corresponding directional cup bound zero excludes two distinct points, so the constructed nonempty set has one point only. Conversely, a stock satisfying the fixed sector bounds with any A,B≥1,K=A+B+s gives the uniform table E_i=A,F_i=B, all satisfying (1) and degree t_i=N. In (2) at coefficient A that table's left-hand side is exactly the original number of points, giving the proposed upper.

For p∈(0,1), q=1−p, multiply coefficient A by p^A q^(N−A) and sum. The weaker scalar target is
```
Σ_i p^(E_i) q^(F_i) ≤ 1+s p q.                       (3)
```
Every scalar failure implies a coefficient failure, hence a genuine real sector counterexample by the construction, and then an actual full ES counterexample by main cube.md. Scalar truth alone does not establish coefficient truth. Specializing p=q=1/2 gives RHS 1+s/4.

For a fixed center rank table define K0=max(2,max u_i,max v_i,max H_ij). One may cap E,F at K0 in searching for violations: separately reducing a larger value to K0 cannot violate (1), and does not decrease any possibly nonzero coefficient at fixed A,B or any scalar term. Hence finite degree≤2K0 suffices; if coefficient inequalities hold at N=2K0, multiplication by 1+z propagates them to all larger N. Smaller N can be checked too, treating an omitted term as zero. For searching over arbitrary s≥0 it suffices to check s≤K0, since for s≥K0 the pair inequalities are vacuous and the RHS is coefficientwise increasing. This describes a finite exact search, not a proof for all center stocks.

## 2. Path-cover equivalence at p=1/2

Set t_i=E_i+F_i, nonnegative integers. For an increasing nonempty label sequence J=(i_1,...,i_r), put
```
L_s(J)=u_(i_1)+v_(i_r)+Σ_{h=1}^{r−1}(H_(i_h,i_(h+1))−s).
```
Then t admits a pair of integer tables (1) if and only if
```
Σ_{i∈J} t_i ≥ L_s(J) for every nonempty increasing J.   (4)
```
Necessity telescopes (1) using F_i=t_i−E_i, and the endpoint bounds. Conversely scan in increasing order,
```
E_j=max( u_j, max_{i<j}(E_i−t_i+H_ij−s) ).
F_j=t_j−E_j.
```
The recursion gives all pair constraints, and (4) implies E_j≤t_j−v_j by expanding the maximum over paths ending at j. All values are integers. Thus exactly (4) defines the possible t.

For any real x_i∈[0,1/2], consider min Σ x_i t_i over real feasible (4) with t_i≥0. It has an integer optimum. Indeed lift real t to real E,F as above and put S_i=E_i−t_i=−F_i. The constraints are E_i≥u_i, S_i≤−v_i, S_i≤E_i and S_i+H_ij−s≤E_j (integer constants). Simultaneously add a uniform θ∈[0,1) to all E,S and take floors. These integer difference inequalities survive, the expected values of every floor equal the original values, and therefore the expected weighted objective in t_i=E_i−S_i also equals the original. Some θ is no worse than the optimum; applying the scan identity again gives a feasible integer table. Existence of the real finite LP optimum follows from feasibility and nonnegative objective (standard polyhedral LP; one can also bound E,F by K0 without increasing it).

Write
```
h(x)=inf_{t∈Z_{≥0}}(2^(−t)+tx), 0≤x≤1/2,
h(0)=0.
```
At x=2^(−r), r≥1, h(x)=(r+1)2^(−r); between such points it is linear. The exact dual formulation of the dyadic scalar target is the inequality
```
min_{t feasible (4)} Σ x_i t_i ≥ Σ h(x_i)−(1+s/4)
for every x∈[0,1/2]^n.                               (5)
```
If scalar truth holds, apply it to an integer optimum t and h(x_i)≤2^(−t_i)+x_i t_i. Conversely if (5) holds, for any feasible integer t choose x_i=2^(−t_i−1), which gives equality in that pointwise h inequality; since the minimum is ≤Σ x_i t_i, scalar truth follows. Thus this is a two-way equivalence, not a relaxation.

## 3. Unnormalized path packing and exact capacitated bipartite matching

The finite LP dual of the minimum in (5) is a maximum over nonnegative path masses λ_J, with constraints Σ_{J containing i} λ_J ≤ x_i at each label and objective Σ_J λ_J L_s(J). There is **no constraint on total path mass**. Contrast the normalized single-probability distribution used in main path_dual.md's different formulation.

For every forward pair i<j define the gain
```
g_ij=H_ij−s−v_i−u_j.
```
Given any path packing, its label usage m_i and arc usage f_ij obey outgoing and incoming arc masses separately ≤m_i. Its objective is exactly
```
Σ_i m_i(u_i+v_i) + Σ_{i<j} f_ij g_ij.
```
This is the telescoping decomposition of each path into its singleton contributions and gains from merging consecutive labels. Because u_i+v_i≥0, one may fill every unused label capacity with singleton paths, without decreasing the objective. Hence m_i=x_i can always be assumed.

Conversely any nonnegative f_ij with independent outgoing and incoming capacities
```
Σ_{j>i} f_ij ≤ x_i,   Σ_{j<i} f_ji ≤ x_i
```
decomposes into such a path packing: give each label source inflow x_i−incoming and sink outflow x_i−outgoing; total throughput x_i, flow conservation, and acyclicity of strictly increasing arcs give a path decomposition (including singletons). It realizes exactly the above objective with m=x.

Therefore the minimum in (5) equals
```
Σ_i x_i(u_i+v_i) + M_g(x),
M_g(x)= maximum Σ_{i<j} g_ij f_ij
over those independent row/column capacities.
```
This is an ordinary capacitated weighted bipartite matching/transport problem on left and right copies of the labels. Negative gain arcs can be omitted. For rational capacities x_i=m_i/q, scaling by q gives an integral optimum by standard network-flow integrality. Uniform x_i=2^(−r) gives a collection of disjoint directed increasing paths (unrestricted path count); it asks their total L_s≥(r+1)n−2^r(1+s/4).

Combining all steps, the scalar d=1 conjecture is equivalent to the precise bipartite capacity inequality
```
M_g(x) ≥ Σ_i [h(x_i)−x_i(u_i+v_i)] − (1+s/4)
for all x∈[0,1/2]^n.                                 (6)
```
It is a new exact target for the actual d=1 geometry. We have not proved (6) for arbitrary actual center stocks. It neither assumes nor yields the missing general ES inequality without establishing this scalar target, and even (6) alone does not prove full coefficient d=1 upper truth.

## 4. All scalar p, alternative unequal-capacity dual (optional)

For arbitrary p,q>0 with p+q=1 write E_i=u_i+e_i,F_i=v_i+f_i. Then (1) becomes e_i,f_i≥0 integers, e_j+f_i≥g_ij on forward arcs. Put α=−ln p, β=−ln q, c_i=p^{u_i}q^{v_i}. For x_i≥0 define
```
h_i(x_i)=inf_{e,f∈Z_{≥0}}[c_i exp(−α e−β f)+x_i(α e+β f)].
```
For any given e_i,f_i, choosing x_i=c_i exp(−α e_i−β f_i) gives equality in the pointwise tangent formula (the exponential is convex and its derivative there is −x_i). The min of the linear price Σ x_i(α e_i+β f_i) over the pair inequalities has an integer solution: this is the weighted bipartite vertex-cover potential LP, or round E-like variables e and negative F-like variables −f jointly by a common uniform shift and floor as above. Its dual is a capacitated bipartite matching with row capacities β x_i, column capacities α x_j and weights g_ij. Consequently (3) for this p is exactly equivalent to requiring that unequal-capacity matching gain be ≥Σ_i h_i(x_i)−(1+s p q) for all x≥0 (one may restrict to x_i≤c_i). This provides a general biased version of the same structural dual. No global inequality is claimed.

The following finite experiment is a separate diagnostic, not a proof of (2), (3), or (6) for all stocks. It enumerates all d≤1 insertion cells of the prior fixed 20-center stock without imposing any upper bound on χ,a,b, groups them by exact rank tables, and optimizes dyadic amplification weight over all such E,F tables by dynamic state recursion. This significantly broadens the earlier fixed central-rank insertion exclusion.