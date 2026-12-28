# Nonisotropic private/shared bank recourse by Boolean sparse witness; exact dual overlap codimension and measured bank acquisition

2026-12-28, C3. Two strong improvements to prior private/shared sparse linear correction (15,628B): (i) FULL common polar isotropy not required. Private equations alone separate over bank, while r remaining shared NONLINEAR degree≤k equations, if satisfiable on free directions, have an actual correction using ≤kr toggles by low-degree Boolean indicator witness. Affine private baseline keeps residual quadratic and true affine chart. (ii) Shared equation codimension EXACTLY span dimension of derivative-dual intrinsic overlaps. Equivalently some small shared dual subspace Z makes quotient derivative images mutually direct; enumerate Z from measured candidate derivative subspaces and acquire banks by exact/approximate matroid selection. For a SUPPLIED Z, adapt earlier actual guard-cell low-degree-minor candidate compression to obtain globally complete bounded-derivative-rank candidates for that fixed common Z (unknown Z general global acquisition NOT claimed). These are true constructive structural conditions, no generic favorable bank/rank. Credit C3 private/shared and low-degree determinant/Möbius witness, C4/NAV actual target recourse. No new raw or NP inclusion.

## 1. Private separation does NOT need common isotropy of full equations

Let independent phase cube x∈GF2^d with actual hard target polynomial equations f_r(x)=0, simultaneous zeros exactly true targets in verified chart (native affine odd chart original degree≤2). Q measured GF2 polynomial relation space containing all original hard equations, all equations true necessary. Max degree k (usually 2). Select measured independent directions v_1,...,v_h. Define actual linear derivative maps D_i f=f(x+v_i)+f(x), and

       Q_i = Q ∩ ⋂_(j≠i) ker D_j,
       Q0 = ⋂_j ker D_j,
       P=Q_sep=Σ_i Q_i,
       r=dim Q−dim P.

Actual measured polynomial coefficient Gaussian. Choose H complement basis of r equations in Q over P. No assumption B_f(v_i,v_j)=0 for ALL f∈Q. By construction on PRIVATE P, derivative maps are direct-sum: D_i(P)=D_i(Q_i), any individual derivative has private preimage invariant along every other bank direction. Thus cross derivatives D_j D_i f=0 for i≠j and f∈P. (For any f=sum f_l with f_l∈Q_l, only one summand has D_i possibly nonzero; commutation and its invariance establish.) So private equations are affine along bank coordinates at fixed complement, even if the full shared equations have interactions.

Use prior actual commuting private retractions to choose one representative in each bank coset, mapping every P-zero word to another P-zero word. Affine variant: solve fixed-v polynomial invariance on P exactly by linear finite-difference oracle plus biorthogonal duals; use ONLY if feasible, degree1 map. Nonlinear automatic variant: private direct-sum guard preimages exist and telescoping selector formula from previous proof gives switches of degree ≤ B(k−1)+1 for B=max private derivative rank, cross derivative δij, commute. These maps only preserve PRIVATE equation locus, not asserted to satisfy shared H. Let W any linear complement, and actual baseline

       y(w)=w+Σ_i v_i t_i(w),    w∈W,

one canonical representative per bank coset. Every true parent target maps to a P-zero baseline in same coset. For each direction declare FREE at w iff D_i f(w)=0 for EVERY f∈P. On private P, all derivatives D_i f invariant along entire bank (cross zero + self zero), so evaluating at w equals at y(w). These are genuine polynomials of degree≤k−1 in w; affine guards for quadratic k=2.

For a P-zero baseline, ALL P-zero words in same coset differ only along FREE coordinates, and arbitrary FREE toggles preserve P. Proof: every private f∈Q_i depends only on coordinate i within coset; value at y+Σ v_j a_j equals f(y)+a_i D_i f(y). If coordinate i not free, choose a Q_i member with nonzero derivative by D_i(P)=D_i(Q_i), so for both words P-zero must a_i=0. Conversely every f∈P is sum of private equations, and all such derivatives zero on toggled-free indices, hence full P-zero preserved. This requires cross invariance ONLY on P, not full Q. Target candidate may still need all shared equations fixed.

## 2. Shared NONLINEAR hard equations still permit sparse repair by Boolean degree

Fix w for a true parent target's coset; baseline is P-zero. Let F indices FREE there. Every phase y(w)+Σ_(i∈F) a_i v_i is P-zero. Remaining r shared equations H_j evaluated on this affine-in-a subcube are genuine GF2 polynomials h_j(a) of degree≤k (w and actual baseline fixed). No claim h_j linear; full bank may be nonisotropic.

If true target in coset exists, some a satisfies all h_j=0. Then squarefree Boolean indicator

       I(a)=∏_(j=1..r) (1+h_j(a))

is nonzero as a function, degree≤kr. Any nonzero reduced degree-D Boolean polynomial has input support≤D with value1: if every bit word supported on at most D coordinates gave0, all coefficients of degree≤D zero by Möbius inversion from subset evaluations, contradiction. Therefore SOME solution uses at most kr free coordinates. No algorithmic knowledge of target w needed for this existence lemma; it is exact finite Boolean support, unlike optimizing arbitrary signed inequality. For r=0 indicator1 gives empty correction. In quadratic case sparse repair≤2r; common polar isotropic old proof gives sharper≤r by ordinary linear system, retained where applies.

Mechanically branch over every subset S of h bank indices with |S|≤kr (cap h). Impose FREE conditions for every i∈S (measured exact poly equations; affine if k=2). Test remaining ACTUAL original targets on representative

       x_S(w)= y(w)+Σ_(i∈S) v_i.

For any true parent target, baseline P-zero as above; a sparse free correction exists, hence one child w accepted true exact target when original equations enforced. Conversely every child satisfying all original actual target equations is actual true parent target. No reliance on unconstrained w baseline always P-zero, because final row equations truly verified. One may retain baseline private constraints explicitly; FREE corrections preserve them. Thus existence exactly preserved by branch union, not all words.

Branch count ≤Σ_(j≤kr) binom(h,j)≤(h+1)^(kr). In quadratic case N^{O(r)}. Every child drops ALL h bank parameters (possibly further constraints), independent of how many repairs. If private baseline affine (linear invariance oracle explicitly verified on P), x_S affine, target polynomial degree stays k, actual original material readouts remain affine if chart was. If baseline nonlinear degree s, x_S degree≤max(1,s), full residual target degree≤k max(1,s) by ordinary substitution/squarefree reduction, independent of bank size; private FREE derivatives still evaluated invariant on bank and degree≤k−1 in w. In typical quadratic automatic private switches with max private guard rank B, s≤B+1 via telescoping, residual ≤2(B+1) without full isotropy. Keep measured degree/actual backfill; cannot pretend nonlinear physical chart is affine. 

Conditional QP if each unresolved chart with d large has bank h≥αd for fixed α>0, per-stage k,r bounded constants (or cumulative Σ k r =O(log N) along multiplicative shrinking paths), actual per-node acquisition/representation polynomial or measured QP. Tree depth logarithmic, cumulative branching exponent as above; terminal polylog²-size exact enumeration etc. No generic guarantee. This strictly generalizes previous common-isotropic shared rank recourse; does not duplicate prior C4 low mixed control bank.

## 3. Exact shared codimension characterized by dual overlap subspace

Write U_i=im D_i^*⊆Q* actual derivative dual row space (derivative map into measured polynomial coefficient dictionary). Set U_total=Σ_i U_i. Let

       Z_i=U_i ∩ Σ_(j≠i) U_j,
       Z_*=Σ_i Z_i.

These are ordinary actual GF2 subspaces, compute exact ranks. Claim

       r = dim Q−dim Q_sep = dim Z_*.                           (5)

Proof: Q0=ann(U_total); Q_i=ann(Σ_(j≠i) U_j). Hence

       dim D_i(Q_i)=dim Q_i−dim Q0
                   =dim U_total−dim Σ_(j≠i) U_j
                   =dim U_i−dim Z_i.

The image of Q_sep=Σ Q_i under combined derivative map is direct SUM of the private coordinate images D_i(Q_i) (each preimage has all other derivatives zero). Since Q0⊆Q_sep, its dimension =dim Q0+Σ_i(dim U_i−dim Z_i). Therefore

       r=dim U_total−Σ_i(dim U_i−dim Z_i).                       (6)

For each i, U_i∩Z_* = Z_i: inclusion ≥ obvious; if u∈U_i∩Z_*, write u=Σ z_j with z_j∈Z_j. Then u+z_i=Σ_(j≠i)z_j belongs both U_i and sum of others' U_j, so lies Z_i. Hence u∈Z_i. Moreover quotient spaces (U_i+Z_*)/Z_* are mutually DIRECT in Q*/Z_*: if sum u_i (u_i∈U_i) lies in Z_*, write Σ u_i=Σ z_i with z_i∈Z_i. Then Σ(u_i+z_i)=0, so each term u_i+z_i belongs to its U_i and sum of others, hence Z_i. Thus each u_i∈Z_* (indeed Z_i). This is exact direct-sum. Their dimensions dim U_i−dim Z_i sum to dim(U_total/Z_*), yielding (5) from (6).

Consequently shared codim≤r0 iff EXISTENCE of some subspace Z≤Q* with dim Z≤r0 such that the derivative quotient images (U_i+Z)/Z are mutually direct. Sufficiency: direct quotient forces each U_i∩sum others to map to zero, i.e. Z_i⊆Z, hence Z_*⊆Z. Necessity choose intrinsic Z_*. Thus Z_* exact minimum shared dual space by inclusion/dimension among such witnesses. No need solve for target to measure or certify shared rank. This is a structural linear-algebra characterization of favorable bank beyond rank-add alone.

## 4. Mechanical acquisition on a measured finite direction list

Given ANY measured finite list of actual nonzero candidate directions v (e.g. previous sparse enumeration or global bounded-rank candidate compression output for that ORIGINAL criterion), compute their U_v by exact derivative matrices. Suppose individual rank≤b (discard others or track measured maximum). Form dictionary of ALL nonzero vectors in EACH U_v, at most |list| (2^b−1) before dedup. For a bank on this same list with intrinsic shared rank≤r0, its Z_* generated by vectors in union of U_i (because Z_*=sum Z_i, each Z_i⊆U_i). A basis can be chosen among dictionary vectors. Therefore enumerate Z spans of at most r0 dictionary vectors (include zero). This is COMPLETE for favorable shared banks WITHIN THAT MEASURED LIST. No assertion that previous complete candidate reduction for direct-sum Z=0 also preserved arbitrary shared overlaps; unknown-Z global completeness not implied.

For each Z, assign candidate v its quotient subspace U'_v=(U_v+Z)/Z. Select bank with **both** primal independence and direct sum of these quotient subspaces. Primal independence NOT redundant with nonzero shared allowance in general; enforce it. Any selected bank actual shared codim≤dim Z by §3. If every quotient rank≤1, exact ordinary linear matroid intersection on primal vectors and quotient line reps, with rank0 quotient candidates free via distinct dummy unit columns in auxiliary summand (still primal independence). If higher quotient ranks, generic maximum grouped selection not claimed efficient; use prior greedy maintained primal independence and quotient subspaces direct, gives ≥opt/(b+1) on this list for fixed Z: any optimal member outside final primal span was rejected due nonzero intersection with accepted quotient sum, and these optimal quotient subspaces mutually direct so at most quotient sum dimension≤b times accepted size; inside span count≤accepted size by optimal primal independence. Rank0 quotient items never blocked by quotient stage but may dependent primal. Choose best verified result over Z enumeration. Thus if favorable bank large within list, recover at least fraction 1/(b+1), exact when quotient-rank≤1 across relevant candidate domains. More precisely if optimal witness Z has all LIST candidates quotient rank≤1, exact global measured optimum; alternatively filter rank≤1 for exact solve on that restricted candidate domain, preserving any optimum satisfying that stronger individual condition. Otherwise greedy general. 

Enumeration size roughly (1+|list|2^b)^{O(r0)} and poly per rank/selection, exact actual input dimensions; measured fixed small parameters polynomial if list polynomial, QP under corresponding logarithmic exponent budget. No generic small Z/rank/list optimum. If no favorable bank found, honest UNKNOWN for this mechanism; cannot infer target NO. Good bank solution can be reduced by known affine private oracle (if verified) or automatic nonlinear private switches for per-direction private ranks≤b, then sparse shared correction §2 without full isotropy. 

## 5. OPTIONAL supplied-Z global directions, extension of actual guard-cell compression

When Z is SUPPLIED/verified, original native quadratic row case can remove reliance on measured finite v list via extension of earlier global guard-cell/low-degree minor witness. Do NOT claim this finds suitable UNKNOWN Z globally. Starting chart actual affine native odd, Q original row span as earlier (actual derivative guards exactly observed affine selected-bit material functions). Given rank cap b on FULL D_v, enumerate actual affine guard spans U generated by ≤b observed readouts and fixed homogeneous evaluation patterns; exact affine cells of candidate v with D_v(Q)⊆U, matrix M(v):Q→U affine-linear in cell parameters, by previous theorem.

Let Q_Z=ann(Z)⊆Q, whose dual naturally Q*/Z via restriction (identify quotient linear coordinates explicitly). Restrict derivative map to Q_Z; its dual row span in Q_Z^* is exactly projected U'_v. On a fixed U cell, enumerate ALL subspaces H'≤U (at most 2^{O(b²)} by bases of ≤b among ≤2^b vectors). Impose exact additional LINEAR coefficient equations M(v)(Q_Z)⊆H'; resulting true affine subcell or inconsistent. On subcell, restricted derivative matrix M'(v):Q_Z→H' affine in actual cell parameters, full original derivative rank≤b always. 

Build candidate list from each such affine subcell's origin plus sums of at most b+1 independent cell basis directions. Completeness for GLOBAL optimum with this supplied Z, primal independent and quotient derivative spaces direct, and original derivative rank≤b:
remove item v from any such bank, other primal span P0 and other quotient derivative sum Y. Choose enumerated U=actual D_v(Q), its fixed homogeneous pattern, and H'=actual D_v(Q_Z), rank r'≤b. Project M' rows further modulo Y in Q_Z^*. At old v rank r' (true quotient directness). Pick nonzero r'×r' minor (empty=1 for r'=0), and a linear primal separator L(v)=1 vanishing on P0. Product on actual subcell params degree≤r'+1, nonzero at old v; small-support Möbius witness gives candidate among listed sums. It remains outside P0, full derivative rank≤b, projected rank≥r' while entire quotient derivative rank≤r' via H' membership, hence direct disregard of internal overlap within Z. Replace one by one maintaining size and feasibility. Thus exact globally complete finite candidate list for this supplied Z (no hidden direction assumption), preprocessing N^{O(b+1)}2^{O(b²)} polynomial fixed b / QP b=O(log N). Apply selection from §4. May also fix a desired quotient rank bound≤1 using enumeration H' restricted dimension1; then exact matroid intersection yields optimum under that condition for supplied Z. Full rank0 quotient directions handled as before.

Unknown Z itself not automatically in measured dictionary from any earlier global candidate compression for a DIFFERENT criterion; replacing directions may alter intrinsic overlaps. Only measured-list unknown-Z completeness §4, or supplied-Z all-direction completeness §5, are proved. No unsupported global optimization over both unknown directions AND unknown shared Z here.

These two advances enlarge the structural aperture: nonlinear shared equations require at most degree×shared-rank correction support, not global common isotropy, and shared rank has exact measured dual-overlap characterization with practical acquisitions. No universal small shared rank, derivative rank, bank size or residual degree, no general NP inclusion, no raw.
