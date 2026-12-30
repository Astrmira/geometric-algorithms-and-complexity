# Exact semantic support count by tree tensor interpolation from actual cut pivots

2026-12-28, Graph/B4/C4. Pure finite-dimensional tensor/Boolean support algebra. Stronger counting backend than explicit neighborhood-signature DP when semantic flattening ranks are low but distinct signatures numerous. Credit standard low-rank tensor factorizations; the concrete certificate here is the verified actual support cut skeleton, actual point queries, exact rational interpolation, and physical ownership. No generic favorable ranks/oracles or tree acquisition.

## 1. Actual cut skeletons give interpolation on all complement assignments

Let S subset {0,1}^n on actual coordinate IDs, M(x)=1_S(x). Supply a rooted binary tree of disjoint coordinate owner sets O_v partitioning all actual IDs. Let X_v be its subtree coordinates, Y_v=complement. As in semantic support rank theorem, for each cut require a VERIFIED full-rank skeleton of the Boolean flattening M_v(a,b)=M(a,b) (a on X_v,b on Y_v), with actual pivot row words A_v=(a_{v,1},...,a_{v,r_v}), actual pivot complement words B_v=(b_{v,1},...,b_{v,r_v}), and nonsingular W_v=M_v(A_v,B_v) over Q. Verify full factorization M_v=M_v(:,B_v) W_v^{-1} M_v(A_v,:) by the earlier exact squared-residual oracle, or use another verified certificate. This condition is not guaranteed by merely finding a nonsingular minor. The cost of skeleton acquisition and verification is separate from the contraction.

If S empty the rank0 root (zero complete support column) gives count0; handle separately. If nonempty, root complement empty and its Boolean matrix one nonzero column, rank1. Choose its unique complement word empty. For any node define the row vector

  F_v(a)=M_v(a,B_v).

Then the verified identity means that for ANY actual complement word b,

  M_v(a,b) = sum_{p=1}^{r_v} (F_v(a) W_v^{-1})_p M_v(a_{v,p},b).

The coefficients depend only on a, NOT on the chosen b. This full-context identity is essential; an interpolation tested on only some complement words would not suffice. It holds also for contexts that have no feasible target, since zeros of the original support are included exactly.

## 2. Local membership tensor and exact parent recursion

Let node v have children u,w (omit absent child with no index and multiplicative factor1), and local owner bits z on O_v. Any actual X_v assignment splits uniquely into a_u,a_w,z. For each parent pivot j,

  F_v(a_u,a_w,z)_j = M(a_u,a_w,z,b_{v,j}).

Apply child u's interpolation to this actual word, holding a_w,z,b_{v,j} fixed as its complement. Then for each term apply child w's interpolation holding the substituted actual pivot row a_{u,p},z,b_{v,j} fixed as ITS complement. This yields the exact multilinear identity

  F_v(a_u,a_w,z)_j
    = sum_{p=1}^{r_u} sum_{q=1}^{r_w}
        (F_u(a_u) W_u^{-1})_p
        (F_w(a_w) W_w^{-1})_q
        G_v(z)_{p,q,j},

where the tensor of 0/1 entries is queried at actual complete assignments

  G_v(z)_{p,q,j} = M(a_{u,p}, a_{w,q}, z, b_{v,j}).

These coordinate chunks are disjoint and exhaustive: child subtree owner IDs, local owner IDs, and parent complement. Thus every tensor entry is a genuine full support membership query. We never fabricate mixed field normal readouts or assume a running-intersection property of a feature dictionary. Any pivot row may be substituted because the identity holds for all original complement contexts.

For no children, F_v(z)_j is simply M(z,b_{v,j}), directly queried. For one child use the corresponding single sum. Precompute all local tensors for all z (cost r_v times product of child ranks times 2^{|O_v|} point membership, absent factors1). A rooted binary tree bounds tensor order; arbitrary higher degree would require product of all child ranks unless separately compressed.

## 3. Weighted count by multilinear contraction; exact witness via reused tensors

Give each actual physical coordinate l two fixed rational weights w_l(0),w_l(1) (unit weights for ordinary support count). Let w(a)=product of weights of its assigned actual coordinate IDs. Since owner sets disjoint, w(a_u,a_w,z)=w(a_u)w(a_w)w(z). For each node accumulate row vector

  Z_v = sum over all binary assignments a on X_v of w(a) F_v(a).

These sums may be evaluated without enumerating a. Substitute the identity from section 2 and interchange finite sums. For binary children,

  (Z_v)_j = sum_z w(z) sum_{p,q}
                 (Z_u W_u^{-1})_p (Z_w W_w^{-1})_q G_v(z)_{p,q,j}.

Indeed each child coefficient is linear in F_child, and the summation over disjoint assignments factors into the two independently accumulated sums. This is exact arithmetic even if interpolation coefficients have negative signs; they reconstruct the original Boolean support function identically. No probability interpretation or nonnegative factorization is assumed.

At root one pivot column (empty actual complement), Z_root is the singleton value sum_{x in S} product_l w_l(x_l). Unit weights give exact |S| as integer; nonzero count gives feasibility. To recover one actual support word, prescribe prefix bits by changing each already fixed coordinate's weight to indicator of its fixed bit (0,1 or 1,0), leave all other weights1. Reuse ALL already verified pivots and local tensors—only weights change. A positive exact prefix count permits fixing next bit to a feasible value, choosing one half by its positivity. n such contractions give an actual support witness, then exact membership verify. The rank does not need reacquisition after conditioning.

More generally exact rational product-weight sums, conditional marginal counts by pin weights, and arbitrary local owner multiplicative weights can use the same contractions. For additive integer cost with nonnegative bounded total H, assign monomial weights z^{cost_l(bit)} and compute coefficient polynomials by the same multilinear operations (use ordinary coefficient convolution, truncation never below total possible degree). Then root polynomial coefficients give exact support counts by total cost, and first nonzero coefficient gives minimum; prefix self-reduction at that cost yields witness. Signed integer costs may be shifted by per-coordinate constants to make nonnegative, adjusting total. This is pseudo-polynomial in H (not in log H), so no universal efficient minimum additive cost with arbitrary binary weights. The separate semantic signature DP can optimize additive costs exactly in terms of its actual state counts without this total-cost expansion.

## 4. Complexity and arithmetic bounds

Let r=max_v r_v and b=max_v |O_v|. Each binary node uses O(2^b r^3) actual membership entries and contraction arithmetic (matrix-vector multiplication by inverses adds polynomial r). Thus total contraction and tensor acquisition cost 2^{O(b)} poly(n,|tree|,r,input bits,membership cost), plus independently measured cost of verifying every cut skeleton. With actual material leaves and no internal owners, b=1 and this is polynomial in r, rather than 2^{O(r)} neighborhood-state enumeration. If r itself exponential the bound is correspondingly large. No naive assumption that all semantic cut ranks are small.

All W_v are actual 0/1 minors of order <=r. Exact inverses have rational numerator/denominator bit length O(r log(2+r)) by determinant/cofactor bounds (Hadamard). For unit weights, entries of Z_v are actual counts <=2^{|X_v|}, even though obtained by cancellations in rational arithmetic. For rational weights of per-coordinate bit size B, choose common denominators for the two weights of each coordinate and multiply them over its subtree. This yields comparison denominators of bit length O(nB), and numerators of exact Z_v bounded by 2^n times the product of coordinatewise maximum integer absolute scaled weights, so also polynomial bits in n,B. Even signed rational weights obey the absolute bound. Within each individual contraction, child exact reduced entries and W inverses have these bounds; products and finite sums of polynomially many r^3 2^b terms have polynomial bit length in their explicit operation count and operand sizes. Reducing exact rational outputs at each node gives the true Z_v bound, preventing accumulated hidden precision growth. Precompute W inverses by standard exact Gaussian arithmetic. Ordinary unit count has O(n) output bits. Prefix witness repeats polynomial n times. This is exact rational arithmetic, not a floating low-rank approximation.

## 5. Finite-field variants and precise physical scope

If cut skeletons are instead verified only over finite field of characteristic p, the same interpolation and contraction give counts reduced into its prime subfield for unit weights (or field-weighted sums). A zero residue is NOT evidence S empty. Extension field size q=p^m does not improve integer modulus p. If enough verified skeleton families over DISTINCT prime characteristics are available for the SAME actual support, with product P of these distinct primes strictly greater than 2^n, exact count is recovered uniquely by CRT since 0<=|S|<=2^n<P. Check total modulus and bound explicitly. Each prefix restricted count obeys same bound, so CRT permits exact witness self-reduction. Runtime accounts all ranks and acquisition costs of all field families. This does not claim such a prime collection with small ranks exists. If P smaller, residues are merely correct modular data (nonzero can certify nonempty, zero inconclusive).

For an actual native cubic positive exact target problem, S must be the true support of all actual onehot physical words or a verified existence-equivalent common canonical restriction. Point membership then uses the actual original physical row checks or the exact complete equivalent chart, with actual coordinate ownership and reverse backfill. A ternary/GF3 full row chart suffices to characterize exact count-one after checking binary coordinates, since possible integer row counts 0..3 have unique representative1 modulo3. Additional independently proved necessary restrictions may define a verified support; arbitrary unrelated chart memberships or incomplete feature approximations do not automatically characterize S. Exact count of canonical support is not generally original count when private phases discarded. Any recovered native output verify actual bits, original row counts and legal weight n/3. No generic efficient support-cut skeleton or count oracle asserted.

## 6. Strict finite controls and method comparison

(A) Even parity S on three bits: singleton cut neighborhoods and the cut {1,2}|{3} have two pivot-compatible states as in prior semantic DP. The tensor formula gives root polynomial 1+3 z^2 when each selected bit weight z, exact support count4 and minimum weight0. Fix x1=1 by indicator weights and count2. This can be checked directly on four support words and illustrates reusing original tensors under pins.

(B) Let r=2^h, S on r data bits a and h selector bits b be defined by a_{index(b)}=1, with b indexing the r data coordinates bijectively. The natural data|selector flattening rows are ALL possible r-bit vectors a, columns are the r selector strings, hence rank exactly r over Q, and 2^r distinct neighborhood signatures (one zero). Explicit signature-class storage at that cut can therefore be exponential in rank.

Yet the full Boolean support tensor equals

  M(a,b)=sum_{j=1}^r a_j 1_{b=index^{-1}(j)}.

Each summand is a product of single-coordinate functions (a_j on one data bit, constant1 on other data bits, coordinate-wise selector bit indicators). Across ANY coordinate bipartition its flattening rank<=r by this rank-r separated expansion. Thus every cut on any coordinate tree admits rank<=r skeleton, and the contraction once verified is polynomial in r even where actual neighborhood tables have 2^r states. Exact support count r * 2^{r-1}, since one data coordinate fixed1 per selector and others arbitrary. This is an easy abstract support family; a method comparison, not a solver lower bound or claim about arbitrary physical problems. The necessary rank skeleton/conditional count oracle can be established directly here from the explicit separated tensor, but no generic acquisition from membership alone.

(C) For the earlier dot-product-zero support on h+h bits, exact count 2^h+(2^h-1)2^{h-1}; at h>=2 it is divisible by2 and nonempty. Thus GF2 tensor count zero can occur on a nonempty support (even when measured GF2 cut rank small). This validates the CRT/zero-residue caveat.

All results exact finite-dimensional tensor identities and measured certificate algorithms, no generic favorable support cut rank, cheap many-copy oracle, universal solver or complexity conclusion.
