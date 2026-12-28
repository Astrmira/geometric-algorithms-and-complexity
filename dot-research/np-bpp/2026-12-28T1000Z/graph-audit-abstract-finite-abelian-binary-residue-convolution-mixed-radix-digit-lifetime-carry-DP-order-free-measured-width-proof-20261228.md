# Exact mixed-radix carry DP for binary finite-abelian residue choices: digit lifetime width instead of group order

2026-12-28. Pure finite abelian/Boolean arithmetic. B4 confirms prior uniform affine-coset binary case covers choices {0,g_i} when g_i has order≤2, not the general digit-carry setting here. Credit classical integer positional addition and finite-group residue convolution. This is a measured sufficient state-compression certificate for literal binary local choices, avoiding enumeration of |H|; no general complexity/hardness or generic low width.

## 1. Input and supplied digit ordering

Let H=⊕_{j=1}^r Z/M_j be an explicitly acquired finite abelian character group presentation (e.g. the effective discriminant glue image by prior Smith arithmetic), omitting trivial M_j=1. After subtracting local baselines, each of m literal binary local choices contributes either 0 or an explicit g_i∈H. The task counts all binary words b∈{0,1}^m with Σ_i b_i g_i=t for specified t∈H. One may also give nonnegative integer weights for the two literal alternatives (local multiplicities), in which case counts are weighted products; the proof unchanged. Duplicate residues still represent their literal choices. A zero contribution item g_i=0 is counted by a separate factor two (or total of its two weights).

For every cyclic modulus M_j choose a supplied exact factorization into mixed radices
 M_j=∏_{l=0}^{e_j−1} β_{j,l},       β_{j,l}≥2.
Verify products exactly. A single radix M_j always valid; prime power permits repeated small prime radix, but no generic factorization algorithm needed. For each cyclic coordinate use canonical integer representatives in [0,M_j−1] and its mixed radix digits (successive Euclidean division). Write a_{i,j,l} digit of g_i, and τ_{j,l} digit of target, all in [0,β_{j,l}−1]. Distinguish literal local bits b_i from these digits. A literal bit may affect multiple primes/cyclic factors simultaneously; we do NOT assume primary factorization of menus.

A digit SLOT is one (j,l). Give a supplied total order of all slots respecting increasing l within each coordinate j; verify. Between slots a coordinate's earlier-digit carries can be retained until its next slot. Define for each nonzero item i its first and last slots with a nonzero digit in this total order, f_i,ell_i. It is LIVE across a cut exactly when some digit already processed and some not yet processed, i.e. f_i≤cut<ell_i (intermediate zero digit gaps still retain the bit). Let w be maximum number of live items over all cuts. Let a be maximum number of cyclic coordinates with at least one slot processed and at least one still unprocessed (unfinished carries). Both are mechanically computed from actual digits/order. A purely LOCAL item at slot t has f_i=ell_i=t, hence its only nonzero digit in this entire presentation lies at that slot. Write z_t for number of such local items. These are measured structural parameters, not guaranteed small.

## 2. Exact carry and state transition

For any fixed literal bit assignment, in coordinate j the mixed radix sum is computed starting carry c_{j,0}=0. At its slot (j,l) form
 s=c_{j,l}+Σ_i b_i a_{i,j,l}.
Its digit must equal τ_{j,l}, i.e. s≡τ_{j,l} mod β_{j,l}. If satisfied set
 c_{j,l+1}=(s−τ_{j,l})/β_{j,l}.
This carry is a nonnegative integer: s≥0 and τ is its canonical remainder between zero and β−1. If entering carry≤m, digit contributions are at most m(β−1), hence s≤mβ and next carry≤m. Induction from zero gives 0≤carry≤m always, independent of modulus size or exponent. At the last slot of a coordinate, any resulting overflow is discarded; this is precisely reduction modulo M_j. The standard telescoping addition identity proves all tested digits match iff the original group equation holds. Different coordinate slots may be interleaved, because each coordinate carries only its own earlier digits in order.

DP at each cut stores the bits of ALL currently live items (bits assigned when their first slot processed), plus carries of all already started but unfinished coordinates. Unstarted carry implicitly zero, completed carry irrelevant. At most 2^w(m+1)^a states per cut. Start one empty state with count1. At current slot:
* existing live bits give their known digit contribution; some end here and will be forgotten after this slot;
* enumerate assignments to newly starting items that remain live AFTER this slot, at most 2^w alternatives (each contributes its digit and its literal branch weight if weighted);
* combine with a distribution of total digit sums contributed by local items f=ell=this slot, as described below. Their bits need not persist; weight/count every distinct literal assignment.

Compute s, test its congruence, update that coordinate's carry or discard it if last, remove all ending items, retain new live choices. Add counts times local-sum multiplicity and new literal choice weights to the resulting state. At finish there are no live items or incomplete carries. The empty final state's count is exactly desired answer (times previously removed zero-item factors). Proof: each literal word fixes a unique sequence of persistent choices and carries, survives precisely when all target digits match, and local aggregates count all distinct local words yielding identical transition. Conversely any surviving transition sequence corresponds to such consistent global word(s); no local choice counted twice or changed after it is fixed. If only existence/one witness requested, keep backpointers, including local subset-sum witnesses; no false acceptance.

## 3. Exact local digit convolution and measured runtime

At slot t with radix β and z_t purely local items, their digit-sum distribution is an ordinary one-dimensional NONNEGATIVE integer subset sum:
 F_t(s)=number (or weighted count) of subsets of these items whose digit sum equals s.
Compute exactly either by enumerating 2^{z_t} local words and aggregating equal sums, or by sequential integer-sum DP (start sum0, add zero or digit for each literal item), over sums 0..z_t(β−1)≤m(β−1). The latter has at most 1+m(β−1) states, polynomial factor m arithmetic per state. Choose the smaller available construction cost. If radix huge binary-encoded, explicit enumeration may instead be useful when few local items; no assertion of universal fast local convolution.

Thus total work bounded by
 2^{O(w)} (m+1)^{O(a+1)}
 · [Σ_slots min(2^{z_t},1+m(β_t−1))]
 · poly(encoded input,size of counts).
All integer residual arithmetic uses binary-encoded digits/radices, carries 0..m, counts with bit length at most m+1 for unweighted counts (add literal weight bit lengths for weighted). Number of slots ≤Σ_j log_2 M_j since radices≥2. There is NO factor |H| or p^{sum exponents} beyond the measured locals. For a fixed-primary group with repeated base p digits, one may process positions level-by-level across coordinates, or sequentially coordinate by coordinate. Sequential coordinate order has at most one unfinished carry; it may have larger live-bit width if many literal choices correlate separate coordinates. Interleaving may decrease w at cost of a. This is a measured order-dependent width tradeoff, not a proof of finding an optimal order. With bounded radix, a fixed and w logarithmic in input length, the method is polynomial; more generally the displayed bound supplies the exact quantitative certificate. For binary large radices the small z_t branch alternative retains meaningful scope.

This is different from uniform subgroup-coset counting: it handles arbitrary order contributions, literal Boolean branch correlations even across distinct cyclic factors/primaries, and explicitly nonuniform residue distributions. It also avoids any need to factor the total group order, because a supplied cyclic presentation plus a verified product of radices is enough. A favorable factorization/order/width is conditional.

## 4. Strict improvements and limitations

The previous rank-one exponential residue-state example becomes easy: H=Z/2^m and binary contributions g_i=2^{i−1} for i=1,…,m. One radix-2 digit per item, ordered low to high. Every item purely local, w=0, at most one carry, z_t=1, so this DP polynomial in m despite 2^m distinct possible residue sums in the full convolution. For each target it finds its unique binary representation. This is an exact structural state compression, not merely short group presentation.

Conversely small generator rank and sparse digits do NOT imply small lifetime width or small state count in a fixed digit order. For even m≥2 take H=Z/2^{2m}, binary g_i=1+2^{m+i}, i=0,…,m−1 (each exactly two nonzero digits; g_0 odd generates the cyclic group). Process ordinary base-2 digits low to high. Every item starts at digit0 and lasts through its distinct high digit, so w=m at the cut after the lower m digits. Choose any target whose low m digits encode m/2 (one can choose its high digits according to any fixed m/2 selected items, ensuring feasibility). Since m<2^m, the sum of the low contributions is simply number of selected items, with no overflow into higher half when that lower target satisfied. At that cut all binom(m,m/2) literal assignments of that weight survive, distinct in live-bit state, even though their carry is zero. This demonstrates exponential actual state count for THIS forward digit lifetime DP on such a measured high-width family, not a lower bound on other algorithms (the high digits or direct arithmetic can make this example easy). It refutes automatic small width from rank1 or two-sparse digits alone.

The theorem provides an exact state compression certificate when digit lifetime/unfinished-coordinate/local-sum parameters are favorable, even for correlated binary local choices in large primary exponent. It neither claims arbitrary menus have such a presentation/order nor establishes a general counting complexity lower or upper beyond the explicit bound.
