# Full coefficient stretch for D=2 and F_i≤2, and a conditional cap-bounded transfer for general D

This derives a new (in this workflow) heterogeneous coefficient consequence of the known geometric 4-cap theorem, via a geometric padding argument. It is not a new proof of Baek's theorem, and does not solve unrestricted happy ending. See also fixed-two-cap-sharp.md for an explicit sharp nested construction with all F_i=2.

## 1. Definitions and fixed-cap geometric input

Use a real planar GP stock P in strict x order, nonnegative integer E_i,F_i, D≥0, and t_i=E_i+F_i−D≥0. Let U_ij,C_ij be maximum cup and cap edge lengths between i<j, and H_ij=U_ij+C_ij. Legality means E_j bounds maximal incoming cup rank, F_i bounds maximal outgoing cap rank, and F_i+E_j≥D+H_ij−1. We assume all F_i≤D. Goal:
    sum_i binom(N−t_i,A−E_i) ≤ sum_{j=0}^D binom(N,A−j), for every integer N≥max_i t_i and A.

For each d≤D, the required fixed-cap input is that any planar GP stock with all E_i=a,F_i=d in a legal D=d table has at most C_d(a)=sum_{j=0}^d binom(a,j) points. Indeed that table has no (d+2)-cap, and no convex (a+2)-gon because H_ij≤a+1. For a≥d this is precisely the edge slice of Erdős–Tuza–Valtr; for a<d it is ordinary ES at polygon size a+2 (already included if we assume the d'=a slice). Low a=0,1 interpreted directly.

Unconditionally for all d≤2: d=0 forces at most one point; d=1 forces an entire cup and at most a+1 points; d=2 is Jineon Baek, *On the Erdős–Tuza–Valtr conjecture*, European Journal of Combinatorics 124 (2025), 104085, Theorem 1.6, https://arxiv.org/abs/2206.04260 and https://www.sciencedirect.com/science/article/pii/S0195669824001707. In d=2, C_2(a)=1+binom(a+1,2).

## 2. Genuine geometric padding to a constant cap table

For any a≥0 restrict to E_i≤a. Replace p_i by a sufficiently small translated, sheared ordinary cup-cap extremal block of binom(a−E_i+D−F_i,D−F_i) points, with local incoming cup cap α_i=a−E_i and outgoing cap cap β_i=D−F_i. Such a block is the standard recursive high-cross-slope construction, with cup≤α_i and cap≤β_i (edge lengths). All local slopes can be made higher than every intercluster slope by a common large positive shear applied to each local coordinate block before scaling it down. GP follows: triples all from one cluster are GP already; triples from three distinct clusters retain the original sign by continuity and strictness; triples with two in one cluster compare a strictly higher local slope to a cross slope. Cluster x intervals are disjoint and preserve original order.

A cup crossing clusters can have local edges only in its final cluster, because local slopes are larger than all cross slopes. Its cross-edges project to a true original cup (consecutive triple signs for three original clusters are preserved). Thus if its endpoints lie in distinct clusters i<j, U'≤U_ij+α_j. Dually a cap can have internal edges only in its initial cluster, giving C'≤C_ij+β_i. Therefore
    U'+C'≤H_ij+(a−E_j)+(D−F_i)≤a+1.
For same-cluster endpoints, monotone x paths stay inside their cluster and U'+C'≤α_i+β_i=a−t_i≤a. The same projection and original individual rank bounds give max incoming cup≤a, max outgoing cap≤D for the entire expanded stock. It is a real legal uniform (a,D) table.

Applying fixed-cap input to this expansion yields the exact cumulative bound
    B(a):=sum_{i:E_i≤a} binom(a−E_i+D−F_i,D−F_i) ≤ C_D(a).

This is an actual GP expansion even for heterogeneous F_i. It uses no assumption about all original costs t_i being equal.

## 3. Complete low-coefficient transfer (A≤N)

Put b_i=D−F_i≥0. Introduce r=x/(1+x) as a formal power series. The generating expression for the original point contribution, after factoring out (1+x)^N, is
    r^{E_i}(1−r)^{−b_i}.
When b_i=0 its mass is just at E_i; when b_i>0 its coefficient at r^m is binom(m−E_i+b_i−1,b_i−1) for m≥E_i. Its cumulative coefficient through a is binom(a−E_i+b_i,b_i). Consequently the nonnegative virtual histogram b(m) of the sum of these series has cumulative exactly B(a). It is prefix-dominated by c(m)=C_D(m)−C_D(m−1), with C_D(−1)=0.

Fix 0≤A≤N. The coefficient weight w(m)=binom(N−m,A−m) for 0≤m≤A is nonincreasing, since its consecutive ratio when defined is (A−m)/(N−m)≤1; take it zero outside this finite range. Formal substitution does not require interpreting negative binomial upper arguments: terms r^m with m>A have zero x^A coefficient. By finite summation by parts, sum b(m)w(m)≤sum c(m)w(m). The left side equals exactly the original LHS because
    (1+x)^N r^{E_i}(1−r)^{−b_i}=x^{E_i}(1+x)^{N−t_i}.
The right side equals the target coefficient, since
    sum_{a≥0} C_D(a)r^a = (1−r)^{−1} sum_{j=0}^D (r/(1−r))^j,
and taking a first difference multiplies by (1−r), so sum_m c(m)r^m=sum_{j=0}^D x^j. Multiply by (1+x)^N and extract x^A.

## 4. High coefficients via a genuine smaller-D subtable

A>N+D gives LHS=RHS=0, as does A<0. For A=N+k, 1≤k≤D, only points with F_i≤D−k contribute, since their maximum polynomial degree is N−t_i+E_i=N+D−F_i. Restrict to these points. In that substock put E_i'=E_i−k, F_i'=F_i, D'=D−k. All E_i'≥0 by E_i+F_i≥D. For any earlier h of this substock, the original pair inequality and F_h≤D−k imply E_i−k≥H_hi−1≥U_hi (C_hi≥1), so inherited incoming cup ranks are legal; the leftmost has incoming rank zero. Outgoing cap ranks are inherited. Pair legality follows by subtracting k on both sides, and t_i'=t_i. All F_i'≤D'. The original LHS is exactly the subtable low coefficient at A'=N, since A−E_i=N−(E_i−k). Applying section 3 for D' gives at most sum_{j=0}^{D-k} binom(N,N−j), precisely the original RHS at A=N+k.

Thus if the fixed-cap inputs hold for d≤D, the stated heterogeneous coefficient conjecture holds whenever F_i≤D; reflecting/updating the x order to interchange cup/cap yields the corresponding E_i≤D result. For D=2 this is unconditional by section 1, including arbitrary mixtures F=0,1,2 and arbitrary E. The general D transfer is conditional, not an assertion that F≥3 or arbitrary tables have been solved. For d=0,1,2 the fixed-cap inputs used here are already known, with Baek as the only non-elementary ingredient.

As an elementary check of the high D=2 coefficients: A=N+2 involves only an F=0 point, necessarily unique and rightmost. At A=N+1, the F=1 points form a cup; if there are k of them and no F0 point, D2 pair legality implies k≤N+1. If an F0 point R exists, all k F1 points together with R form a cup; the first-to-R pair gives E_R≥k+1 for k≥1. Thus k+(N−E_R+2)≤N+1, matching the target. The abstract smaller-D transfer subsumes these direct arguments.

## 5. Exact replay

Native JS creates integer GP stocks and legal D=0,1,2 tables, explicitly filters GP triples, and validates each clone stock's full pair and individual ranks using exact BigInt cross-products for slopes. It computes every tested coefficient and all nonempty high-degree subtables with shifted E,D, checks identity of high LHS, and tests the expanded cumulative cardinality against C_D(a). Deterministic counts: 720 inspected stocks, 334 legal tables, 142 mixed-F tables, 1,438 clone constructions (including empty cases), 3,463 clone point occurrences, 11,970 clone GP signs, 6,588 clone pair checks, 5,205 coefficient checks, 1,428 high coefficient cases, and 735 nonempty legal high-shift subtables. Replay node verify.js and compare verified.json. Computation is an independent control of the transfer, not the proof of Baek.
