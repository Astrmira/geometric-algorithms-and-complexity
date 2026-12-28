# Randomized finite-field semantic skeleton from one-sided product-weight local counts

2026-12-28, Graph/B4/C4. Pure finite Boolean support rank, optional measured oracle variant of one-sided real Gram acquisition. Uses random multilinear evaluations over a finite extension field and exact actual pivot self-reduction. Actual minors always verified; completeness high probability, not deterministic rank certification. No generic product-weight local count oracle or small feature-rank guarantee.

## 1. Measured left representatives and weighted right backend

Use same explicit quadratic Boolean support S on actual coordinate cut X|Y as the one-sided semantic skeleton theorem. Enumerate the attained left local polynomial/mixed-linear signatures and their actual representatives a_1,...,a_m using exact Gauss counts; this step may be replaced by any separately verified collection with one actual representative for every distinct left support row (a sufficient refinement is allowed). Complete binary matrix C(i,b)=1_S(a_i,b) on these m actual row contexts and ALL right words b has the same rank as the full flattening over any field, by row repetition. We do not enumerate all right signatures.

Fix desired finite field F (exact representation; rank over F). Supply a finite extension F' containing F of size Q>=2 max(1,|Y|) (or choose any verified such field). Matrix rank over F is unchanged by extension. Assume a verified exact product-weight LOCAL right count backend: for any context a_i, actual prefix pins of some right bits, and any vector z=(z_j)_{j in Y} in F', obtain

  V_i(prefix,z)=sum_{b satisfying prefix} C(i,b) product_{j in Y} z_j^{b_j}

as a field element, with convention z^0=1 even z=0. This is a count over the actual context's constraints and multiplicative per-coordinate weights, including the weights of pinned bits. It may be computed by any correct local algebraic backend; neither an unweighted count oracle nor a generic affine/quadratic solver is assumed to implement arbitrary product weights efficiently. A verified finite extension representation and all operations are exact, not floating estimates.

## 2. Random sketch separates an incomplete actual column span

Maintain H, span over F of independently chosen actual column vectors C(:,b) (binary m-vectors), initially zero. To try growing it, choose z uniformly independently from (F')^{|Y|}, compute v(z) with its m entries V_i(empty,z). This is an actual F'-linear combination of all columns, so lies in their true extension column span.

If H is strictly smaller than the true F-column span, there exists c in F^m annihilating H but not all true columns, by ordinary linear duality. Then polynomial

  P_c(z)=c^T v(z) = sum_b (c^T C(:,b)) product_j z_j^{b_j}

is not identically zero over F: distinct actual right words b give distinct squarefree monomials, and some coefficient nonzero. Its total degree <=|Y|. The Schwartz–Zippel bound over F' gives Pr[P_c(z)=0]<=|Y|/Q<=1/2 (degree0 nonzero constant never zero). Therefore when H incomplete, a random sketch lies outside span_{F'} H with probability at least 1/2, since P_c nonzero certifies this. This is a rank-separation argument, not individual random support sampling and not a randomized Gram rank identity.

Membership of v(z) in H extended to F' is tested exactly using actual chosen columns. If outside, find a vector c in the BASE field annihilator basis of H with c^T v(z)≠0: the base annihilator vectors span the extension annihilator, so some basis vector detects nonmembership. This c may depend on sketch; existence probability proof used a fixed witness c for the current incomplete H, which is enough.

## 3. Exact nonzero prefix split produces an actual independent pivot

Given v(z) outside H and its detecting c, the weighted sum P_c(z) is a known nonzero field element. Restrict to a prefix on actual right coordinates and compute sum_i c_i V_i(prefix,z). The two prefix halves partition this exact weighted sum, even with signed/general field coefficients. If previous value nonzero, at least one half nonzero; query one, use it if nonzero, else the other. Iterate over all actual right bits to find a full word b with

  (c^T C(:,b)) product_j z_j^{b_j} ≠0.

The product may vanish at some assignments if a z_j=0, but the found nonzero term guarantees both factors nonzero. Thus c^T C(:,b)≠0 over F, so the actual binary column lies outside H. Append it and increase attained rank exactly one. All prefix queries use the SAME fixed z and include weight factors on pinned bits; using a changed weight law would not justify additive split. No numerical comparisons or cancellation errors: a sum can cancel even with nonzero terms, but our invariant starts from and preserves a nonzero sum.

After k actual independent columns, Gaussian over F chooses k actual left representative row IDs forming a nonsingular minor with these columns. This gives deterministic lower certificate rank>=k, regardless of random choices. If full true rank reached, this is an actual rank skeleton as in previous theorems. If not, minor is only lower certificate and interpolation from it may fail outside the pivot set.

## 4. Bounded randomized completeness and precise output scope

At each stage independently try at most T=ceil(log_2((m+1)/epsilon))+1 random sketches, 0<epsilon<1. If any outside H, use section 3 to grow once and restart. If all T within H, stop with current attained minor as candidate skeleton. There can be at most m growth stages and one final stop stage. Conditional on any previous history and H incomplete, false stop probability at most (1/2)^T; union bound over stages <=epsilon. If H already equals true column span, every possible sketch lies in H, so no false independent growth. Thus with probability >=1-epsilon the final attained rank is full true rank; actual minor rank never exceeds it. Testing a supplied rank cap r can stop with explicit violating rank r+1 minor if attained; failure to exceed cap is not deterministic proof of upper bound.

This is high-probability rank/skeleton acquisition under the measured backend. A returned skeleton is NOT deterministically certified complete merely by the failed random sketches; for exact deterministic interpolation claims use separately verified factorization or the earlier exact class-discrepancy/count oracle certificate. In a randomized application a declared failure probability can be propagated across finitely many cuts by union bound, but no unrestricted exact solver claim. Costs: at most O((m+1)T m) full local weighted counts, <=m|Y| prefix steps each O(m) local calls, polynomial exact field rank work and representation size, plus measured left signature acquisition. Uniform extension-field sampling can use fair-bit rejection with bounded abort handled by the same union bound if a strict runtime cap required. No runtime dependence hidden in unchecked real precision.

## 5. Small characteristic caveat control

Take left bit a, right b_0,...,b_l and equations b_i+a b_0=0 (i=1..l) from the one-sided Gram theorem. Two left contexts have right neighborhoods {allzero, (1,0,...,0)} and {allzero, allones}. Over GF3 the ordinary unweighted Gram [[2,1],[1,2]] singular, but actual semantic column rank2. Their product-weight sketch is

  v(z)=(1+z_0, 1+z_0 product_{i=1}^l z_i)

in any containing field. It captures distinct column directions under suitable z (e.g. z_0=1 and one z_i=2 in GF3, others1, give vector (2,0); all z_i=0 including z_0 gives (1,1)). The right local weighted backend is elementary HERE since each context has only two words, prefix feasibility and weight sums immediate. This example illustrates the measured field-sketch alternative to invalid finite-characteristic PSD inference; no generic affine product-weight count assumption. Actual identity minor also directly verified.

All statements pure finite-dimensional support algebra. No generic efficient weighted backend, favorable rank, deterministic completeness from random trials, native inventory, or universal complexity conclusion.
