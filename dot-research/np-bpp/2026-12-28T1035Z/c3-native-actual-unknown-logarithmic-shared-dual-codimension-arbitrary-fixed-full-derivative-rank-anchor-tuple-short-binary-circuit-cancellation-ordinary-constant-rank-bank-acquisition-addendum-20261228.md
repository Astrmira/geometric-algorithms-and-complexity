# Unknown logarithmic shared codimension: arbitrary fixed full derivative rank collapses by anchor-tuple short-dependence cancellation

2026-12-28, C3. Generalizes prior rank-two deterministic anchor guard cancellation (15,986B) to EVERY fixed full derivative rank bound b. If an independent favorable bank has h≥αd and unknown shared codimension r≤C log_2 d, with fixed constants α,C,b, an ordinary full-direct-sum bank of constant-fraction size and some fixed full derivative rank bound K can be acquired from actual native affine chart using earlier global bounded-rank acquisition. No shared Z, its favorable bank, arrangement, or target supplied. This remains a conditional structural transfer, no assertion favorable bank exists on arbitrary input, and not automatic affine continuation after nonlinear contraction.

## 1. Native setup and exact anchor-tuple normalization

Use same verified native affine odd chart Q as prior proof:
repo-ready/c3-native-actual-unknown-shared-rank2-derivative-bank-anchor-guard-pair-cancellation-short-binary-dependence-packing-global-ordinary-bank-recovery-logarithmic-shared-rank-proof-20261228.md.
There are d true binary phase coordinates. Q is GF2 span of ACTUAL original row count-three indicator quadratics f_R. Every derivative D_v f_R is zero or one of that exact row's three affine selected-bit readouts (odd parity row changes either zero or two material bits). U_i=im(D_(v_i)|Q)^*⊂Q* for original independent bank directions v_i. Assume full rank dim U_i≤b, and some Z⊂Q* of rank r makes all quotient images (U_i+Z)/Z mutually direct. No private-only unbounded full-rank case.

Partition E zero quotient (U_i⊆Z), F positive quotient with U_i∩Z=0, O positive quotient with t_i=dim(U_i∩Z)≥1. As before E count e≤dim W0+2r, where W0=full Q translation stabilizer: E lives in W0(ann Z), and modulo W0 the only additional derivative data are r original row derivatives, each at most four values, so dimension gain≤2r. F spaces already mutually direct modulo Z, full rank≤b. For i∈O,
       1≤t_i≤min(r,b−1),       1≤p_i=dim U_i−t_i≤b−t_i.

Choose a separating set R_sep of r actual original rows whose polynomial restrictions to Z form a basis of Z*. Existence because original rows span Q. For each i∈O, their restriction to Z_i=U_i∩Z spans Z_i*, so select t=t_i distinct anchors R_1,...,R_t in R_sep (in fixed row-ID order) with independent restrictions on Z_i. The evaluation map Z_i→GF2^t, z↦(z(f_(R_s))) is invertible. Choose the unique ordered shared basis z_(i,1),...,z_(i,t) dual to these anchors:
       z_(i,j)(f_(R_s))=delta_(j,s).
Choose a private complement basis w_(i,1),...,w_(i,p_i) of U_i modulo Z_i. For each private vector subtract its anchor evaluation combination of shared basis vectors (same as add over GF2), giving
       w_(i,j)(f_(R_s))=0       all s,j,
without changing private quotient or basis independence. Write the full derivative map, an affine-output linear map on Q, in this dual basis:
       D_i f = Σ_(s=1..t) z_(i,s)(f) a_(i,s)
               + Σ_(j=1..p_i) w_(i,j)(f) b_(i,j).         (1)
The affine coefficient functions a,b are linearly independent since the basis of U_i exactly spans the derivative dual rowspace (equivalently rank of coefficient matrix equals dim U_i). By anchor normalization
       a_(i,s)=D_i f_(R_s),                                 (2)
thus each a is NONZERO and one of that exact anchor's at most three true affine selected-bit readouts. Constant 1 allowed; zero impossible because independent coefficient functions. No arbitrary invented guard.

Group O by t, ordered chosen anchor set, and ordered tuple (a_(i,1),...,a_(i,t)) of actual equal affine functions. All members of group have same t, anchors and shared coefficient tuple a_s; private p_i may differ. Number of groups at most
       Σ_(t=1..min(r,b−1)) binom(r,t) 3^t.                (3)
No need actual solver discover this grouping; it is for existence proof.

## 2. Exact cross-zero identity in each group and tuple cancellation

For any i≠j, f↦D_jD_i f is a constant dual vector in U_i∩U_j because D_i f affine in the chart, D_j is evaluation of its homogeneous linear part at v_j, and finite differences commute. Quotient directness modulo the ENTIRE Z implies U_i∩U_j⊆Z, and therefore lies in Z_i=U_i∩Z. In (1), the private w coefficient contributions to D_jD_i must vanish separately (their independent projections modulo Z inside U_i). If i,j same group, the shared coefficients are then a_s^lin(v_j). D_j²=0 and expansion (1) for j with its own independent shared+private dual basis shows ALL of its affine output coefficient functions have homogeneous part zero at v_j; in particular a_(j,s)^lin(v_j)=0 for all s. Since same group means identical a_(i,s)=a_(j,s), cross shared coefficients also vanish. Thus
       D_jD_i=0 on Q whenever i,j in same group.          (4)
No common isotope assumption across groups. The argument works even when Z_i and Z_j overlap in arbitrary dimension or differ.

For each member of a group with t, define ordered tuple zeta_i=(z_(i,1),...,z_(i,t)) in Z^t, dimension rt. Each tuple nonzero. If an actual nonempty subset C of member IDs in this group sums to zero as an ordered tuple (i.e. Σ_i z_(i,s)=0 for every anchor s), use the true primal direction u_C=Σ_i v_i. Because Q quadratic, all third and higher finite differences vanish, and by (4) all pair cross terms vanish within C; hence exact identity
       D_(u_C) f = Σ_(i∈C)D_i f
                 = Σ_(i∈C) Σ_j w_(i,j)(f) b_(i,j).       (5)
Every shared term cancels coordinatewise. This is a genuine derivative of the original Q bank, not a manipulated abstract support. All private basis vectors across C are independent modulo Z from original quotient-direct hypothesis; all b_(i,j) functions nonzero. Consequently derivative nonzero, its full dual support is contained in span of those private vectors, which intersects Z trivially. Full rank at most Σ_(i∈C) p_i≤(b−t)|C|. For disjoint subsets C across same/different groups, these exact support spans are mutually direct modulo Z and also direct with original F spaces. So resulting derivative spaces are FULL direct sum in actual Q*, no shared quotient. Their primal directions are independent combinations of disjoint nonempty original bank subsets. Full positive-rank direct-sum bank can append basis of W0, since D cross vanishes for direct dual spaces and no nonempty sum is in W0, as established before.

## 3. Short binary tuple-dependence packing, exact bounds and mechanical acquisition

Fix k≥1 integer. Within each group greedily remove nonempty member subset C of size≤2k with XOR zeta zero, until none remains. This is just the usual short GF2 dependence packing on a hypothetical known bank for proof. Every two distinct subsets of remaining member IDs of size≤k have distinct tuple sums (their nonempty symmetric difference would have size≤2k and sum0). Thus for m remaining in a group of t,
       Σ_(j≤min(k,m)) binom(m,j)≤2^(rt),
and m≤k·2^(rt/k) (for m≥k use binom(m,k)≥(m/k)^k; otherwise trivial). Duplicated tuple values allowed originally; they give length-two dependencies, so are correctly removed. Let
       L(b,r,k) = Σ_(t=1..min(r,b−1)) binom(r,t)3^t · k·2^(rt/k).    (6)
At most L members of O left in all groups. Each removed subset replaces at most 2k members by one actual new direction of full derivative rank ≤2k(b−1). Together with F and W0 this yields an ordinary full-direct-sum bank of full rank cap
       K=max{b,2k(b−1)}                                  (7)
with size at least
       B_K ≥dim W0+f+(o−L(b,r,k))/(2k)
           ≥[h−2r−L(b,r,k)]/(2k).                         (8)
The first inequality can be maxed with dim W0+f if fractional tail negative; second uses e≤dim W0+2r and h=e+f+o. For r=0, original bank direct; for b=1, O empty, formula weaker but valid (K=1). For r≥1,b≥2 this exactly subsumes prior short-dependence rank2 bound L(2,r,k)=3rk2^(r/k). Pair-only specialized sharper rank2 bound retained in mother.

Now suppose b is FIXED, h≥αd, r≤C log_2 d for fixed α,C>0. Choose a FIXED integer k>C(b−1), k≥1, so K fixed. Bound (6) by O_b(k r^(b−1)·2^(r(b−1)/k)) for r≥1 (smaller t terms included). Since 2^(r(b−1)/k)≤d^(C(b−1)/k) of exponent strictly below one, L=o(d), r=o(d), and
       B_K≥(α/(2k)−o(1))d.                              (9)
This is genuine conditional large ordinary bank EXISTENCE with unknown shared rank logarithmic and arbitrary fixed full derivative rank b. No need 2^r small or low-dimensional affine arrangement.

Crucially actual acquisition DOES NOT enumerate the hypothesized bank, Z, anchor grouping or dependency packets. It invokes prior complete GLOBAL native guard-cell bounded-full-rank ≤K finite-candidate construction directly on current actual affine chart. That construction enumerates actual affine guard-function spans of dimension≤K, exact affine primal direction cells, and small-degree minor witnesses, giving a list complete for existence of maximum ordinary FULL-direct-sum bank. For fixed K this is polynomial in actual input size. Ordinary direct-sum greedy picks ≥1/K of optimum positive-rank count (each optimum nonzero support intersecting final span contributes independent nonzero line into its rank≤K per retained item); add entire W0. For K≤2 exact linear MI/parity backend available as prior. Therefore under assumptions h≥αd,r≤C log d and fixed b, a deterministic target-free actual acquisition returns a certified independent full-direct-sum bank of constant fraction of d with constant individual full derivative rank. All returned spaces and backfill checked; no hidden witness input. Runtime N^{O(K+1)} times polynomial coefficient arithmetic for fixed K, constants depend on b,C (and favorable asymptotic fraction). Can always test actual bank size; failure to acquire a large bank by bounded K is NOT target NO. This is a structural implication conditioned on hypothetical favorable bank.

## 4. Scope after contraction and generalization boundaries

Favorable unknown shared-aware objective optimization itself is NOT solved; we trade size/rank and only seek a large ordinary bank. Prior supplied-Z/arrangement methods remain relevant for exact shared-aware objectives, unbounded FULL derivative rank with small PRIVATE rank, or retaining specific directions. This method crucially uses actual finite native row derivative alphabet at chosen anchors, and quadratic finite differences. Arbitrary quadratic Q with high-rank generator polars does not give the small guard tuple count from (3). The related Graph audit generalization to measured bounded derivative alphabet/low-polar-rank generators is a separate theorem (credit anchor normalization mother).

Using actual ordinary bank, known commuting private retraction gives existence-preserving dimension reduction with no shared correction branching. For K>1 output may be nonlinear: do not reapply affine native guard-cell theory on its nonlinear projected chart unless an actual affine retraction is verified or appropriate bounded-degree continuation newly proved. Full all-node QP or BPP inclusion NOT implied, no generic favorable bank or all-node guarantee proved, no raw/sample. This is a structural acquisition advance removing hidden Z from a broad fixed-full-rank logarithmic-shared favorable-bank class.
