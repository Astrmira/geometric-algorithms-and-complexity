# High SOURCE girth obstructs every low-codimension integer TU transfer bank via regular-matroid short circuits

2026-12-27 B4. This strengthens the earlier all-cographic chart high-source-girth barrier to ALL actual integer TU transfer banks, not just graphical ones. It uses an explicitly identified primary regular-matroid circuit bound, and an elementary GF2 syndrome packing argument. It is a method-specific codimension lower bound, not a complexity lower bound, not a bound on the actual defect a bank outputs, and not a barrier to iterated bank libraries or other source algorithms. It concerns the signed SOURCE incidence girth, not automatically the native B2 compiled girth.

## 1. Primary mathematical input, exact scope

Chandrasekaran, Chekuri, Zhu, “Random Deletion for Circuits in Regular Matroids,” arXiv:2610.33918v1 (24 Oct 2026), primary text https://arxiv.org/html/2610.33918v1 , §6.1 Lemma 20: a regular matroid with M>=2 ground-set elements and nullity s>=1 has a circuit of size at most 42 M ln(M)/s. This is the exact stated inequality, natural logarithm. Their proof obtains it from their Theorem 1 random deletion independence guarantee by comparing expected deletions to s; we use the stated circuit bound, not any algorithmic counting claim. The paper's Theorem 8 improves ln M to ln(s+1) with constant168, unnecessary here. These are current primary preprint statements, not a claim of completed peer review or an independent reproof of their entire regular-matroid theorem.

Independent alternative primary input with unspecified absolute constant gives the same asymptotic mechanism: Kolja Knauer, “Logarithmic basis number of graphs and regular matroids,” arXiv:2609.02080v2 (14 Sep 2026), https://arxiv.org/html/2609.02080v2 , Theorem 1.4: in a regular matroid on M>=2 elements there exists a binary cycle-space basis of circuits with maximum element participation O(log M). Average circuit size is then <=O(M log M/s). This independently yields a short circuit bound of the same order on every regular restriction. Here we take the explicit 42 constant of the first primary source for the elementary deductions below. No reliance on an unverified stronger asymptotic statement beyond these cited primary results.

## 2. Actual GF2 left-support minimum

Let D be actual signed source incidence (m proper three-literal physical rows, n variables), actual incidence graph girth G. Over GF2 every sign reduces to one. For any nonzero y in ker_GF2 D^T, every variable touched by support S of y must meet S at least twice, since its incidence count within S is even. Row degrees within this touched subgraph are exactly3. Root the actual incidence graph at a support row and extend nonbacktracking paths up to graph distance 2u with u=floor((G-1)/4). At root 3 child variables, each at least one further row; at each further row at least two new variable branches, each at least one further row. No path collision or repeat within this radius because it would yield a cycle of length at most4u<G. Therefore every such nonzero left dependency has support at least

    ell=2^u.

This is the same actual support tree proof as for real dependencies in the previous cographic boundary, now explicitly over GF2. No reliance on rank-safe covers. On a balanced exact-five source all actual variables have degree5 in the FULL incidence graph. Its unrestricted tree expansion to the same depth has 12 first new rows and branching8 thereafter; for u>=1 this gives m>=12*8^(u-1)>=8^u. Hence ell^3<=m (also true for u=0). The latter is useful to give uniform constants in the packing lower bound.

## 3. Every such bank's row matroid has many independent short actual circuit vectors

Let B be ANY actual independent integer TU transfer bank with D Z=B for actual integer preimages Z. Denote r=rank_Q B, d_R=rank_Q D, k=d_R-r. Reducing modulo2, B still has rank r because of a unimodular r-by-r row minor. Its actual row evaluation matroid on the m original physical row IDs is regular: submatrices of a TU representation have only 0,+/-1 minors and hence the same independence sets over every field. Its binary circuit vectors, embedded in GF2^m by putting 1 on the actual circuit row IDs, lie in ker_GF2 B^T. The actual image relation gives

    ker_GF2 D^T subset ker_GF2 B^T,
    dim quotient = rank_GF2 D-r <= d_R-r=k.

All of this is on actual row IDs, even if some bank rows zero or equal. A zero bank row is a singleton circuit, which is entirely valid. No hidden comparison bank.

For balanced exact-five, n=3m/5, hence r<=n. Let q=floor(m/5) and L0=ceil(210 ln m), for m>=5. Greedily find a shortest circuit of this regular matroid; record its GF2 vector, and delete just ONE actual row of this circuit before the next search (not the entire support). At stage j=0,...,q-1, at least m-j>4m/5 rows remain, their rank at most n=3m/5, so their nullity at least m/5. Regularity survives deletion. By the cited primary circuit bound, since M<=m, the restriction has a circuit of size at most 42 m ln(m)/(m/5)=210 ln m, hence <=L0. Thus obtain q actual independent binary circuit vectors c_1,...,c_q of support<=L0. Independence is exact by the deletion order: row e_i deleted after recording c_i has coordinate1 in it and0 in every later recorded vector. In any nonempty linear combination over GF2, the first nonzero recorded coefficient has this private-to-later distinguishing row. This argument permits supports overlapping substantially, and does not require a disjoint basis or actually run a shortest circuit implementation. Only existence is needed for the lower bound (standard regular-matroid shortest circuit algorithms could also obtain them).

## 4. Syndrome packing forces the REAL bank codimension to be large

Put

    t = min(q, floor((ell-1)/(2 L0))).

For every subset I of {1,...,q} with |I|<=t, consider the actual binary syndrome

    sigma(I)=D^T sum_{i in I} c_i.

These all lie in the image of ker B^T under D^T over GF2, of dimension rank_GF2 D-r <=k. They are all DISTINCT. If I≠J had equal syndrome, their symmetric-difference combination is nonzero by the independence above. It then belongs to ker_GF2 D^T and has support at most (|I|+|J|) L0<=2t L0<=ell-1, contradicting §2. Therefore

    2^k >= 2^(rank_GF2 D-r) >= sum_{j=0}^t binom(q,j).

Equivalently every actual integer TU bank satisfies

    k >= log2(sum_{j=0}^t binom(q,j)).

For t=0 this merely says k>=0. For 1<=t<=q the bound is at least t log2(q/t), by binom(q,t)>= (q/t)^t (multiply each ratio (q-j)/(t-j)>=q/t). If t=q the full sum is 2^q and gives k>=q, stronger than the single term. Also the simpler linear packing says any t' independent short circuits with t'>k must have a nonzero GF2 linear combination in ker D^T, of support <=t' L0; in particular k+1<ell/L0 is impossible as long as k+1<=q. The Hamming-ball packing above is stronger.

Here a clean explicit corollary for sufficiently large high-girth source: assume m>=30 and ell>=6L0. Then q>=m/6, t=floor((ell-1)/(2L0))>=ell/(4L0) and t<q (use ell<=m^(1/3)); L0<=211 ln m for m>=3. Also q/t>=m^(2/3) L0/3>=m^(2/3). Thus

    k >= (ell/(844 ln m)) * ((2/3) ln m / ln2)
      >= ell/2000.

The relaxed constant 2000 avoids any optimization. If G>=a ln m for fixed a>0, then ell=2^floor((G-1)/4) is polynomially growing in m, eventually ell>=6L0, so every actual TU bank has real codimension at least a positive polynomial in m. In particular no rank-tail O(log N) or O(log² N) bank route can hold universally on such sources. NAV's nonunit/modular witness acquisition cannot magically find a bank exceeding this mathematical rank bound. It does not rule out a partial bank with useful Frobenius tail, and does not constrain an ITERATED library whose union is non-TU, nor any other exact or approximate source solver.

This argument generalizes whenever actual left dependency support lower bound and m-rank D proportional to m are available; balanced exact-five gives convenient constants. It is not a native cubic all-image theorem, since in native B2 m=n and real rank deficit may be small, so q=m/5 with the required nullity does not follow. Applying it there requires its own true rank data.

## 5. Actual high-source-girth YES existence and RAL interpretation

The earlier frozen construction
b2_native_actual_source_cographic_containing_tension_chart_high_source_girth_all_graph_cycle_rank_and_paid_gain_linear_obstruction_connected_balanced_exact5_YES_loggirth_cover_20261227-proof.md
§5 gives connected balanced exact-five YES sources of G=Omega(log m) by finite graph covers of K3,5 with explicit allzero-satisfying signed base, free subgroup matrices, finite prime reductions, inherited proper signs. Thus this lower bound genuinely applies to YES sources, not merely hypothetical graphs. Their actual satisfying word is easy, so the obstruction is exactly to the bank rank certificate, not algorithmic complexity.

In the main RAL reduction the high girth is obtained on the NATIVE exact-one cubic lift AFTER the hard source is compiled. One must not infer that the recovered Feige source itself has high incidence girth. This result instead warns against a proposed randomization that FIRST lifts the source to high source girth in order to mechanically make near-full TU banks: such a change cannot yield them universally, even if its separate gap-preservation question were resolved. The mother RAL all-word gap argument is for exact-one, not automatically signed OR3. No NP/QP/BPP claim follows.
