# Arithmetic dichotomy in the exact small-aspect second term; multi-residue controllable lower patterns

## 1. Main result

For a finite positive locality support S⊂Z_{ge0}, min S=0, normalized positive weights w_s, let Γ^±_(d,S,w)(C) denote the inferior/superior asymptotic normalized iid physical d-fold guard-sum capacity under the original site-gap aspect C k^(d−1), d≥2. The previous arithmetic residue-pattern theorem proved the exact singleton-type small-C second correction C−(1+o)C^(1+1/d) for every support contained in a nontrivial common residue modulus (and singletons). For general finite supports it gave a second-order deficit at most r_*(S) C^(1+1/d), where r_* minimizes the number of occupied residues of S among periods with a free residue.

We now prove a strict converse at gcd one, and sharpen the general physical lower via multiple chosen residue classes.

**Arithmetic separation theorem.** Suppose gcd(S)=1 (ignoring its zero offset). Choose any integer Bézout representation
  Σ_(s∈S) z_s s=1,    L=Σ |z_s|≥1.
Define
  λ=L/(L+1),    F=λ^d+(1−λ)^d,    κ_L(d)=F^(-1/d)>1.
Then for every fixed d≥2 and any positive weights,
  liminf_(C↓0) [C−Γ^+_(d,S,w)(C)] / C^(1+1/d)
     ≥ κ_L(d) >1.                                (1)
In particular a fixed finite support has the singleton exact second correction coefficient one **if and only if** its offsets all lie in a nontrivial common residue modulus or it is a singleton. For gcd-one kernels we prove a strict lower on their deficit, not generally its exact value or existence as a single coefficient.

**Multi-residue physical lower.** Let h≥2 and let a nonempty residue set I_0⊂Z_h contain 0, of size p. Put B_0=I_0+S mod h with size n. Require that every cyclic interval from one selected residue a∈I_0 up to, but excluding, the next selected residue contains at least one residue outside B_0. Then for every C>0, the physical inferior envelope is at least
  sup_(ν on [0,p/h]) E min(∏ Q_i, C(1−(n/p) min Q_i)).
Realizing laws may be chosen moderately spread on original gaps. In particular
  limsup_(C↓0)[C−Γ^-_(d,S,w)(C)]/C^(1+1/d) ≤ n/p.     (2)
This can strictly improve the earlier single-residue invariant r_*. For example S={0,2,5}, h=5, I_0={0,2}, B_0={0,2,4} yields coefficient ≤3/2, whereas r_*=2. More generally the gcd-one supports S={0,2,2m+1}, m≥2, admit coefficients ≤1+1/m via an explicit periodic pattern, so the arithmetic separation of each fixed gcd-one support from one is not a uniform gap over all spans.

All bounds concern physical true moving-average open interval starts and original site aspect, for unrestricted common iid laws in the converse. The lower remains valid for arbitrary real positive weights. No claim of exact general gcd-one coefficient is made.

## 2. Additive boundary of near-narrow guard sets

Consider a finite stock of k real sites, original minimum gap δ and aspect cap A=C k^(d−1). Its intrinsic volume deficit is
  b=1−diam_x/(Aδ k).
Let I be any index set of chosen *relatively narrow* guards (actual averaged width <ε Aδ). Put w_min=min w_s>0. Every tap gap at index i+s for i∈I must then be <(ε/w_min) Aδ, since widths are positive weighted sums. Let B be the set of all original site gaps satisfying this latter threshold. Thus the literal finite integer sets satisfy
  I+S⊂B,   |B|≤k b/(1−ε/w_min)                    (3)
when ε<w_min, by the total gap-volume deficit formula as before. We embed these finite index sets in Z without cyclic wrap, so all translates below are legitimate integer sets even beyond the physical interval.

For any s∈S, because 0∈S both I and I+s belong to I+S⊂B. They have equal size. Therefore
  |I △ (I+s)| = 2(|I∪(I+s)|−|I|) ≤ 2(|B|−|I|).
The symmetric-difference distance is invariant under translations and satisfies the triangle inequality. Apply the chosen Bézout representation, following |z_s| shifts of ±s. This gives
  |I △ (I+1)| ≤ 2L(|B|−|I|).                      (4)
Let N=|I|, E=|I∩(I+1)| (number of adjacent index pairs in I), and α=the maximum subset of I with no consecutive indices. Its consecutive runs of lengths ℓ contribute ceil(ℓ/2), so
  α≤N−E/2,  α≥N/2.
Since 2(N−E)=|I△(I+1)|, (4) gives E≥(L+1)N−L|B| (also E≥0). Consequently
  α ≤ min{N, [ (1−L)N+L|B| ]/2}
      ≤ [L/(L+1)] |B| = λ |B|.                   (5)
For the last inequality, if N≤λ|B| use the first branch; otherwise the second branch is nonincreasing in N since L≥1 and equals λ|B| at N=λ|B|. This includes L=1. The result is an additive-combinatorial quantitative cost of gcd-one support: a set of almost translation-invariant chosen taps cannot simultaneously avoid index adjacency.

## 3. Exact product-cell packing bound for adjacency pairs

For each of d axes with a finite set I_j of eligible guard indices, greedily pair adjacent guards within each consecutive run and leave a singleton if the run length is odd. Thus axis j has α_j=Σceil(run/2) groups (cells), each either two consecutive actual averaged-stock guards or one guard. It has t_j=|I_j|−α_j groups of size two. These are actual open intervals: two guards in a pair touch at a common endpoint, with positive lengths on each side.

A product cell chooses one such group from every axis. If any chosen group is a singleton, all possible full Minkowski guard sums in this cell contain a common interior point: use the common shared endpoints of every paired group and interior chosen points of all singleton intervals, and sum. At least one singleton's strict interior makes this full sum strictly interior to each full interval, even when every paired coordinate contributes one of its open boundaries. Hence at most one disjoint full window from that cell may be selected.

If all d groups are pairs, translate their shared endpoints to zero. Each left guard is of the form (−a_j,0), each right of the form (0,c_j), with positive lengths. Every choice using both signs has its Minkowski interval strictly containing zero, and intersects either pure all-left or all-right interval (it has both negative and positive parts). The two pure choices can touch only at zero and be disjoint, so at most two disjoint full windows from this cell are possible.

The product cells partition all index combinations, so for any disjoint pack using only I_j:
  P≤∏_j α_j + ∏_j t_j.                            (6)
This remains true even if intervals from different cells overlap; ignoring such conflicts only weakens an upper bound. No equal-width assumption is used.

Apply (5) to each axis and put B_j as in (3). If B_j is empty then no chosen window uses that axis's narrow guards and the conclusion is trivial. Otherwise a_j=α_j/|B_j|≤λ, while t_j/|B_j|≤min(a_j,1−a_j): the first bound follows from α_j≥|I_j|/2 and the second from |I_j|≤|B_j|. Hence
  P/∏ |B_j| ≤ ∏ a_j + ∏ min(a_j,1−a_j)
            ≤ λ^d+(1−λ)^d=F.                     (7)
For the last inequality, any a_j<1/2 may be increased to 1/2, increasing both factors. With every a_j∈[1/2,λ], the expression is ∏a_j+∏(1−a_j), nondecreasing in each coordinate because its coordinate derivative is the difference of two products of the other coordinates and all those a_i≥1−a_i. Thus its max occurs at a_j=λ for all j. This is a genuine product-cell bound; using only the one-axis independence cap (5) would produce the weaker factor λ.

## 4. Physical no-tiny estimate and unrestricted leading-optimal laws

Use the exact width cap already proved for general kernels: every actual averaged guard width is ≥its original minimum δ_j, and all averaged stocks lie within their original diameters. For p=P/k^d,
  p≤ C(1−min_j b_j)≤C.                            (8)
Choose R_k=k^(1/4) (any suitable growing o(k) threshold works), δ_D=max δ_j, tiny if Aδ_j<R_k δ_D. On no-tiny tuples let ε=R_k^(-1/2)→0. As before at most d C k^d/√R_k selected windows use any nonnarrow guard, since one such width is ≥√R_k δ_D and total range ≤d A k δ_D. For the remaining pack its I_j are relatively narrow guard sets. Equations (3),(7) give the uniform bound
  p≤ F ∏_j b_j/(1−ε/w_min)^d + d C/√R_k          (9)
on every no-tiny tuple. This is the key improvement over the singleton no-tiny product cap.

Let τ=C^(1/d) and take C→0 with k arbitrarily large at each C, as is legitimate for the superior asymptotic envelope. More precisely for any sequence C_n↓0 choose near-superior laws at arbitrarily large k_n so the indicated finite-k errors relative to C_n vanish and the expected capacity is within o(C_n τ_n) of the envelope. The previous r_*(S) physical lower ensures the expected relative deficit obeys
  (C−E p)/C = O(τ),                               (10)
with constant depending only on fixed S,d. The argument below also applies to any such near-leading laws with adequately large k at each C.

For d≥3, exactly the same physical two-tiny exclusion and iid conditional-square proof from the endpoint theorem holds for any moving-average kernel, since guard lengths are ≥original δ and actual guard ranges ≤original diameters. Specifically ≥2 tiny axes give p≤k^-2+dR_k/k=o_k(1), so for large k relative C their event probability is O(τ) by (8),(10). Conditioning on a third independent minimum gap shows the ordered pair tiny probability is at most the square root of that; the union bound gives probability of any tiny axis O(√τ)=o(1). Thus no-tiny tuples have probability tending to one as C↓0.

Put κ=F^(-1/d). Fix η>0 small. If all b_j≤(κ−η)τ and the tuple is no-tiny, (9) and τ^d=C give
  p/C≤F(κ−η)^d+o(1)<1−constant(η)
for sufficiently large k. By (8),(10) the probability of this intersection must vanish. The excluded any-tiny event has probability o(1), so the all-low-statistic event itself has probability→0. But under iid law it is the dth power of the one-motif low probability. Hence
  Pr(b≤(κ−η)τ)→0.                                (11)
With probability tending to one all d statistics are at least (κ−η)τ. Applying exact width cap (8) on all events yields
  [C−E p]/(C τ) ≥ E[min b_j]/τ ≥(κ−η)(1−o(1)).
Let η↓0 to prove (1) for d≥3.

## 5. Arity two: no two-tiny event needed, finite scale bands suffice

In d=2 one cannot use the triple conditional-square argument above. We instead show that a near-leading-optimal law has almost all of its mass in *at most four* intervals of scales within which no-tiny is guaranteed. This is enough to derive (11), though it does not claim that the exact pairwise tiny probability tends to zero.

For a pair δ_D≥δ_Y, if δ_D/δ_Y>2k then Aδ_Y/δ_D < C/2 since A=Ck. Fix one guard in D; its width W≥δ_D. All full sums in that slice have width≥W and their total range≤W+diam_Y≤W+Aδ_Y k. Thus at most 1+(Aδ_Y/δ_D)k windows occur in each of at most k fixed-D slices. Consequently
  p=P/k² ≤1/k+Aδ_Y/δ_D <1/k+C/2.
For k sufficiently large relative C this is ≤3C/4. Combining (8),(10), the probability ε_bad of a random iid pair with ratio greater than U=2k is O(τ)→0, because every such tuple loses at least C/4.

There exists an anchor scale δ0 in the common distribution (or an arbitrarily close admissible scale) such that all but at most 2ε_bad of the scale probability lies in [δ0/U, Uδ0]: average the conditional bad probability over the first iid draw to obtain ε_bad and choose one draw with conditional probability ≤2ε_bad (if ε_bad=0, almost every anchor has none). This interval has multiplicative ratio U². Let T=A/R_k=C k^(3/4) with R_k=k^(1/4). For sufficiently large k at each fixed C, T>1 and T⁴≥U² (equivalent to C⁴ k³≥4k²). Partition the anchor interval into at most four disjoint consecutive scale bands each of ratio at most T, assigning endpoints to only one band. Any pair drawn within the same band satisfies Aδ_min≥R_k δ_max, so neither axis is tiny. This partition depends only on the distribution and k, not on actual random pairing; no independence is lost.

Suppose the marginal probability of b≤(κ−η)τ did not vanish along some small-C sequence. The anchor interval omits o(1) scale mass, so a positive probability of these low-statistic motifs lies in its four bands. At least one band then has probability bounded below of a motif simultaneously in that band and in the low-statistic region. Two independent draws both in that same subevent have probability bounded below, and no-tiny is automatic. But on such tuples (9) gives p/C≤F(κ−η)^2+o(1)<1−constant, which contradicts (10). Thus (11) holds also in d2. The exact width argument following (11) is dimension independent, and proves (1) there as well.

The two cases together establish the strict gcd-one deficit coefficient. The proof did not need to assume unrestricted common iid laws equal their moderate pressure or invoke any upper beyond the exact physical cell count and width facts. The near-leading lower used to justify (10) was already proved for every fixed positive kernel.

## 6. Multi-residue controllable patterns: geometric lower

We now refine the previous single-residue construction. Fix h and I_0⊂Z_h as in the theorem with p=|I_0| and B_0=I_0+S subset residues, n=|B_0|. Its free-interval condition implies at least one distinct free residue per selected-to-next interval, hence h−n≥p; in particular p/h≤1/2 since I_0⊂B_0. We choose one such free residue in each cyclic interval.

Fix a finite integer ℓ, and form a group of ℓ periods of chosen indices (j h+a), 0≤j<ℓ, a∈I_0. Include enough complete tail periods to contain every tap of every selected guard: for example take ℓ+u+1 full original h-gap blocks with u=floor(max S/h). Within each period set every residue in B_0 to narrow gap δ, every free residue to broad gap G. All pℓ chosen guard widths are exactly δ. The group has n(ℓ+u+1) narrow gaps and ((h−n)(ℓ+u+1)) broad gaps. Its narrow overhead per chosen guard tends to n/p as ℓ grows.

Let the selected guard indices enumerated increasingly be i_0,...,i_(pℓ−1). Between each consecutive i_j<i_(j+1) choose one actual site gap index t_j in [i_j,i_(j+1)−1] whose residue is free (outside B_0), as permitted by the cyclic condition. These t_j are all distinct; moreover each lies strictly before every later selected guard index i_l, l≥j+1. Treat their broad gaps as adjustable real variables, leaving all others unchanged.

The actual chosen guard start Y_i=Σ_s w_s x_(i+s). Successive chosen differences have the exact expression
  Y_(i_(j+1))−Y_(i_j)
      =Σ_(r=i_j)^(i_(j+1)−1) Σ_(s∈S) w_s a_(r+s).
The adjustable gap at t_j appears in its difference with coefficient at least w_0>0 from r=t_j,s=0. No earlier adjustable variable t_l with l<j can occur in this row, because t_l<i_j and every s≥0. Thus the linear map from these pℓ−1 broad variables to successive chosen differences is upper triangular with positive diagonal. As in the previous residue theorem it is invertible over the real numbers with fixed finite inverse. Any bounded prescribed changes in all chosen starts can be achieved by first solving for all differences, then shifting the whole group origin to match its first target. Since all adjusted gaps are free residues they do not alter any selected guard width. All corrections are bounded independently of the later growing broad scale G. This proves full local controllability for arbitrary real kernel weights.

Use exactly the tuple-reserved phase-code construction of the previous arithmetic lower, replacing its single-residue group by this one:
- target per-label densities v_i strictly below p/h, sorted nonincreasing. For a sufficiently large fixed ℓ every v_i lies below (pℓ/[h(ℓ+u+1)+1]), so choose group counts n_i with s_i=n_i pℓ≈v_i L0 within a large fixed L0-gap block. Its narrow count is N_i=n_i n(ℓ+u+1), broad count P_i=L0−N_i, enough for all group-internal broad gaps plus ≥1 external per group. Let β_ℓ=n(ℓ+u+1)/(pℓ).
- Reserve tuple primes B_J≈C P_k L0^(d−1) in strict relative intervals and use the previously proved reserved interpolation block code, with hierarchical c_i, common spacing P_J, δ_i=(1−γ)c_i/B_i^max ensuring widths Σδ_i<P_J. All dependencies and inequalities are the same with these new counts.
- For block length T_i≈c_i m^(d−1), set uniform base broad gap G_i=(T_i−N_iδ_i)/P_i. Make base groups and external broad subdivisions. Prescribe integer CRT targets for the *actual* s_i guard starts, within a bounded error of their base starts, using per-tuple mixed-radix phases mod its B_J and common A_i^phase divisibility. Apply the new triangular controllability inside each group, shift their origins, reconnect each adjacent pair of groups by its allocated count of equal external broad gaps, including the last-to-next-block wrap. Every broad gap remains G_i+O(1)>δ_i for m large, with all actual chosen starts exactly their CRT targets.
- Repeat m blocks and pad to k original sites. Exact aspect is ≤(1−ζ)/(1−γ) C k^(d−1)+o(k^(d−1))<C k^(d−1) by the prior arithmetic occupancy argument. Every designated guard uses only its own group's sites and widths δ_i. Phase-residue uniqueness gives Q_J=min(∏s_i,B_J), ordinary block-code gives ≥(1−η)m^d starts; all actual full starts divisible P_J and widths<P_J. Thus the rigorous real separation transfers unchanged.

Let k→∞ first at fixed finite data. Then as L0 grows and errors shrink the tuple capacity approaches min(∏v_i,C(1−β_ℓ min v_i)), since s_i/L0→v_i and P_k/L0→1−β_ℓ v_k. Take ℓ→∞ so β_ℓ→n/p and allowed densities approach p/h, and finite common iid multisets approximate any probability law on that density domain. This proves the multi-residue pressure lower. The same fixed-stage minimum δ_i and slow diagonal as before ensure a moderate-spread realizing law. In particular choosing homogeneous density as the root v^d=C(1−(n/p)v) for sufficiently small C gives (2).

For transparency, the new group length and gap count were the only changes from the previous physical code. The earlier prescribed phase residues remain independently arbitrary; the new upper triangular inverse is exactly what allows the overlapping multi-residue taps to realize each particular CRT start, even with irrational weights.

## 7. Concrete arithmetic examples, and bounds close to one for gcd-one supports

Take S={0,2,5}, h=5, I_0={0,2}; then B_0={0,2,4}. The intervals from residue 0 to 2 and 2 to 5 each contain a free original gap (1 and 3 respectively). Thus the lower coefficient in (2) is n/p=3/2, whereas the single-selected-residue invariant r_*=2 (gcd one rules out residue count1, and mod5 achieves count2). The earlier upper on the deficit by r_* is thereby strictly improved.

For the family S={0,2,2m+1}, m≥2, take h=2m+1 and
  I_0={0,2,...,2m−2},    B_0={0,2,...,2m}.
The cyclic intervals between selected even positions contain their following odd position; the final interval to the next period also contains the free odd position 2m−1. The condition holds, giving n/p=(m+1)/m. All these supports have gcd one. A Bézout representation 1=(2m+1)−m·2 has L=m+1, so the converse (1) gives explicitly
  liminf deficit coefficient ≥ (m+2)/[((m+1)^d+1)^(1/d)],
while the lower construction gives limsup deficit coefficient ≤1+1/m. For fixed d these bounds both tend to one as m→∞, although each fixed gcd-one support has its strict positive gap above one. This is an arithmetic distinction in the small-aspect law, not a statement of equality of any individual finite-m coefficient.

For contiguous positive support S={0,...,q−1}, the multi-residue free-interval condition forces successive selected positions to be at least q+1 apart: otherwise the translate of S from the first covers the entire interval before the next. Its required narrow translates then do not overlap, giving n/p=q for such patterns. Other local constructions not using independently adjustable broad differences (e.g. clusters of adjacent chosen guards packed in correlated ways) may do better. We do not claim the multi-residue class exhausts all physical lower mechanisms or that its infimal coefficient is the exact general coefficient.

## 8. Independent exact controls

The verifier uses standard-library fractions/integers to check the Bézout symmetric-difference bound and α-bound for finite index sets, exact open-interval product-cell packing bounds on small actual gap stocks, the concrete free-residue patterns, and the multi-residue triangular control on genuine rational site groups. Real weights are covered by the analytic positive-diagonal inverse, not inferred from numerical fitting. The large-k iid probability argument and transferred arithmetic block lower are proved above and in the referenced packets.
