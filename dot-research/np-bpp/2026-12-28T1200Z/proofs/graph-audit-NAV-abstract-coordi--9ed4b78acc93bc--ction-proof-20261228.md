# Intrinsic minimum orthogonal core for a supplied coordinate partition: exact rank cap and normal matroid exposure

2026-12-28, Graph/NAV. Pure finite-dimensional rational linear algebra. Distinct complement to NAV's hidden projector and locality theorems: this note optimizes the orthogonal core exactly once a coordinate partition is given, without assuming hidden anchor sets. No claim that a favorable partition always exists, nor any generic Boolean solver.

## 1. Exact intrinsic core and every feasible decomposition

Let K be a d-dimensional rational subspace of R^n, M its Euclidean orthogonal projector. For any coordinate ID subset B, let E_B be the coordinate subspace supported on B, and P_B its diagonal coordinate projector. Fix a partition B_1,...,B_b of all coordinate IDs into nonempty blocks.

Define L_i = K intersection E_{B_i}, of dimension d_i. Their direct sum L is orthogonal (disjoint supports). Define the intrinsic core U_0 = K intersection L^perp, of dimension k_0=d-sum_i d_i. The projection onto L is block diagonal; hence M=P_{U_0}+sum_i P_{L_i} gives a feasible residual block decomposition.

Consider ANY core U subset K, real or rational, whose residual projector R=M-P_U is block diagonal for these B_i. Then its range V=K intersection U^perp splits orthogonally into V_i=V intersection E_{B_i}. Indeed the block decomposition of R means any coordinate block projection of a vector in its range remains in its range. Necessarily V_i subset L_i. Taking the orthogonal complement inside K gives exactly

  U = U_0 direct-sum (direct-sum_i C_i),   C_i = L_i intersection V_i^perp.

Conversely ANY choices C_i subset L_i in this expression give residual V_i=L_i intersection C_i^perp and block-diagonal R. Thus U_0 is not merely one min-rank core but is uniquely inclusion-minimal; every feasible core contains it. Containment alone is insufficient if the extra core directions mix different L_i nontrivially.

The algorithm needs only exact Gaussian elimination on K (or M): solve the linear equations of vanishing coordinates outside B_i to obtain each L_i, use ordinary rational orthogonal complements inside K and exact Gram inverses. All dimensions and projectors are rational for rational input. Polynomial bit complexity by standard exact linear algebra.

## 2. Coordinate-normal matroid formula and exact rank-cap frontier

Actual coordinate normals are n_j=M e_j in K. For S subset [n], put W_S=span{n_j:j in S}, r(S)=dim W_S. Orthogonality gives

  K intersection E_{[n] minus S} = W_S^perp intersection K,

since for v in K, its coordinate v_j is (v,n_j). Consequently d_i=d-r([n] minus B_i), so

  k_0 = sum_i r([n] minus B_i) - (b-1)d.

No orientation or basis choice of the normal dictionary matters. This is an ordinary representable matroid rank formula; repeated and zero normals cause no difficulty.

Let r_cap be a nonnegative integer. We want a core of dimension at most k and residual blocks each of dimension at most r_cap. Sections 1–2 give the following necessary and sufficient inequality:

  k_0 + sum_i max(0,d_i-r_cap) <= k.

Necessity: residual dimension d_i-dim C_i must be at most r_cap, so dim C_i>=max(0,d_i-r_cap). Sufficiency: choose any rational subspace C_i of precisely that required dimension. The residual projector obtained from section 1 has the stated cap. In fact the complete achievable residual dimension tuple consists of every integer 0<=v_i<=d_i, with exact required core dimension d-sum_i v_i. All witnesses are polynomial in rational input size. No exhaustive subset search is needed for a supplied partition. This theorem does not optimize nonlinear objectives or count their solutions.

For two blocks S and its complement, k_0 = r(S)+r(complement)-d, precisely the usual linear matroid connectivity lambda(S)=dim(W_S intersection W_complement). For three or more blocks the shared global core is not in general the largest individual cut intersection; see section 4.

## 3. Exact local-core exposure decomposition

Write P=P_{U_0}, R_i=P_{L_i} and define H_i=P(E_{B_i}) subset U_0. The entire coordinate-normal span of block B_i is

  W_{B_i}=H_i direct-sum L_i.

To prove this, for any x supported on B_i, Mx=Px+R_i x because every other local projection is zero. Conversely every vector of L_i is Mx for itself as supported x. For any h in H_i take x supported on B_i with Px=h; since R_i x is supported there, M(x-R_i x)=h, establishing inclusion. Orthogonality and directness are automatic.

For a union S of whole blocks I, write H_I=sum_{i in I} H_i. Then W_S=H_I direct-sum (direct-sum_{i in I}L_i). Hence its rank is exactly dim H_I + sum_{i in I}d_i. For disjoint block collections I,J, the intersection W_{union I} intersection W_{union J} is precisely H_I intersection H_J. In particular every two-way separator between block unions is computed entirely in the k_0-dimensional core. This is true even when no block has a full rank-k_0 core readout.

The same argument works for ANY orthogonal core/residual projector decomposition whose residual is block diagonal: replace U_0,L_i by that core and its actual residual block ranges. Equivalently, if core P and residual R have mutually orthogonal ranges, Q_i=P_Bi, then P Q_i R_i=0, since R_i is supported in B_i and PR_i=0. The spans of whole-block projected normals split as claimed.

Application to a finite affine local-choice problem is purely exact linear gluing: each choice of coordinate values x_j on a block corresponds to an affine restriction of some linear functional on W_{B_i} (first subtract any verified fixed affine offset). Check local consistency by linear equations. This gives one functional h_i on H_i and a private functional l_i on L_i. A tuple of choices is realizable by a global affine point iff the h_i extend to one linear functional on U_0, i.e. whenever sum_i u_i=0 with u_i in H_i, sum_i h_i(u_i)=0. Necessity is linearity; sufficiency defines a well-defined linear functional on sum_i H_i=U_0, then adds independent l_i on the private orthogonal direct sum. Using actual finite local menus with backfill, this is an exact aggregate interface. Pairwise consistency on H_i intersection H_j alone may fail for three or more spans (example three lines a,b,a+b over R); explicit shared linear equations are required. A bound on k_0 controls linear interface dimension, not cardinality of induced real-valued local menu. No efficiency claim without measured finite menus/other structure.

## 4. Strict rational controls and limitations

(A) Take n=6, B_1={1,2}, B_2={3,4}, B_3={5,6}. Let K be spanned by uniform vector u=(1,1,1,1,1,1) and the three independent pair differences (1,-1,0,0,0,0), (0,0,1,-1,0,0), (0,0,0,0,1,-1). These four directions are mutually orthogonal, d=4. The projector is J_6/6 plus three 2x2 blocks (1/2)[[1,-1],[-1,1]]. Each L_i is the corresponding pair-difference space, d_i=1. Intrinsic core k_0=1, each H_i=span u. Every two-block-union cut has lambda=1. Residual cap 1 needs core1; residual cap0 needs core4, exactly. For example adding to U_0 only the mixed sum of the first two pair differences yields a rank2 core containing U_0 but its residual has nonzero cross-block entries, confirming the necessity of the independent C_i premise. All statements are exact integer-scaled projector arithmetic.

(B) More generally let b>=2 and partition n=2b coordinate IDs into b pairs. Take K={x:sum_j x_j=0}, with M=I-J_n/n. Then d=n-1, each L_i is the 1-dimensional pair difference, so k_0=b-1. Every proper coordinate subset S has r(S)=|S| (a linear relation among its normals would extend by zero to a vector in K^perp=span all-ones, impossible for proper nonempty S); therefore EVERY nontrivial cut by block unions has lambda(S)=1. Nevertheless every exact block-diagonal residual on the fixed pair partition needs core dimension b-1, growing unboundedly. This dimension is intrinsic, not an artifact of the acquisition algorithm. A low pairwise or tree-cut connectivity bound therefore does not by itself imply one low-rank global core; local separator/tree methods remain distinct. This example is an abstract rational subspace, not a physical native cubic family or any complexity lower bound.

The minimum-core identity and rank-cap equivalence are purely supplied-partition results. Choosing the coordinate partition to attain desired sizes, ranks or costs is a separate problem. No generic favorable partition, low local menu size, low global core, or universal solver conclusion.
