# A growing number of transverse powers; sharp width loss in the exchange product

Let L=floor(log₂ N), 2≤t≤√L/64 integer, and set

    γ_i=2/3−(i−1)/(3(t−1)),       k_i=ceil(N^{γ_i}),   1≤i≤t.

There is a **single** sample of N distinct rational sites in three dimensions with t indexed banks of open balls such that, with an absolute constant,

    τ_i ≥ Ω((N/k_i)L/t²)     simultaneously for all i.

Here τ_i is the minimum number of sample sites hitting the k_i-heavy rows of bank i. Thus the lower bound also applies to all balls at each k_i. Each site lies in at least half its incident indexed rows at heavy mass in every bank, and the labels of any deeper table inject into every earlier bank. In particular each heavy row visits Ω(L/t²) earlier labels in each earlier bank. Rational height in bits is L^{O(t)}, not asserted polylogarithmic for growing t. This is a structured reuse result; disjoint budgets alone can give a larger numerical lower at growing t without these structural properties.

**Conversely** the t² loss is necessary for the minimum normalized cost of the designated banks in the dense exchange-product model of §5. This does not upper-bound the sample's other balls and it does not resolve the free polynomial-band question.

## 1. Local peeling by invariant address types

Take a=floor(L/(64t²))≥64. At a depth d≥4a exchange table use all its even-index labels at levels j=d−a,…,d−1. A label identifies an h=d−j bit horizontal index A ending in zero and a j-bit vertical index ending in zero. Every label initially has degree 2^d among the 4^d indexed cells. Set b=ceil(a/64). In **simultaneous rounds**, delete every label having fewer than 2^{d−1} incident rows with at least b currently retained labels. Stop when no more are deleted.

On deleting a label, charge all of its incidences to rows currently smaller than b, more than 2^{d−1} such incidences. Each row receives less than b charges over all rounds: from the first round charging it, even simultaneous charges are for different labels still present at that round's start. The final count m'(d) satisfies

    a·2^d/4 ≥ m'(d) ≥ (a/4−2b)2^d ≥ (3a/16)2^d.

Call the type of a label its h,A and vertical bits at positions d−a,…,j−1 (positions numbered from one). Retention is constant on types. Indeed if this holds at the start of a round, row size depends only on the first a horizontal bits and vertical bits d−a,…,d−1: they determine each level's eligibility and type. Among rows through a particular label the distribution of those bits depends only on its type (bit j is fixed zero). This proves the induction. In particular the status of a parent label is invariant when changing its **first d−a−1 vertical bits** arbitrarily. Unlike repeated global peeling, this takes the constant loss before calibrating the next table count.

## 2. Budgets

Let M₀=1. Sequentially choose

    p_i=floor(log₂(N/(M_{i−1} k_i)))−7,
    d₁=p₁,     d_i=4a(t−i+1) for 2≤i≤t,    C_i=2^{p_i−d_i},
    W_i=M_{i−1} C_i 2^{d_i},     M_i=M_{i−1}C_i m'(d_i).

The p_i are sufficient. We have N/256<W_i k_i≤N/128, so M_i≤aN/(512 k_i). For i≥2, log₂(k_{i−1}/k_i)≥L/(3t)−1 by rounding. Thus p_i≥L/(3t)−log₂ L−10, also valid at i=1. This is ≥L/(16t)≥4at under L≥4096t² (use log₂ L+10≤√L for L≥16384). All d_i≥4a and

    d_{i−1}−a−1 ≥ 2a+d_i     for i≥2.

In particular C_i are positive integers. M_t≤aN/(512 k_t) gives q=floor(N/M_t) with q M_t≥N/2. The actual m'(d_i), not the original untrimmed count, is used in the recursion.

## 3. Why the trimmed hierarchy fits and remains geometric

Use [the affine-window construction §§1–5](../c1-braided-depth/README.md) with the parameters just specified and actual widths a. To be explicit, in a parent column with P=j_parent−1 free vertical bits, take one table per P-bit mask c per copy f=0,…,C_i−1. Its label with horizontal index A and padded d_i-bit vertical word w is assigned using the physical parent prefix

    c XOR (L_i(A),w,0,…),      L_i(A)=(A₁,0,…,A_h,1,0,…) padded to 2a.

The parent physical word is its vertical address XOR a fixed table orientation, so the variable part affects only the first 2a+d_i≤d_{i−1}−a−1 vertical bits. By §1 the entire child table is either attached to surviving parents or attached to deleted parents. In the former case trim the child table by its own retention rule. For any retained parent label and any retained child address per copy there is exactly one compatible mask. Hence each retained parent has exactly C_i m'(d_i) child labels. The number of actual active tables is M_{i−1} C_i: count child addresses or note that the free P-bit parent prefixes all host the same number of masks as labels by the type invariance. Each bank-i label has M_t/M_i terminal descendants. Injection within a table follows from the final guard in L_i and the full vertical address; all ancestor injections follow by composition.

For the geometry one can first realize **untrimmed** tables with the precomputed d_i,a,C_i, then delete the unwanted sites and inactive tests. The placement proof needs only the address inequality, d_i≥4a, the assigned phase gaps, and finite depth. Indeed all digit tails are bounded by 1/15 of the last place, U≥B^{-2a} and δ=B^{-8d_{i−1}} in the exposure test, so δ/U²≤B^{-8d_{i−1}+4a} is still negligible compared with the minimum squared vertical weight. The affine descendant scores use one finite positive scale per node and the final physical lift uses one per initial column; no lower bound uniform in t on any such scale is required.

For precision, let h_i denote minus the binary logarithm of the last place value in the mixed address at depth i. Since the next horizontal radix has logarithm 12+2h_i, the recurrence gives h_t=4d_t, h_{i−1}≤(4a+3)h_i+O(L). Thus all height inputs, including initial radii and the phase offsets, use L^{O(t)} bits. At each composition the new comparison bounds, affine rescaling, and selected positive perturbation use an absolute constant number of rational operations on previous coefficients per scalar (evaluate quadratics from their coefficients; extrema select a single value), hence increase the maximum bit size by at most a constant factor plus the source height. The guard m/(2+2E) of that proof permits a dyadic of this size. Over t levels and the final rational cloning, the height remains L^{O(t)}.

## 4. Every actual site participates

Allocate q or q+1 points to each surviving terminal label, totaling N. Each of the locally certified b-label rows in bank i now has at least

    b q M_t/M_i ≥ a N/(128 M_i) ≥ 4 k_i

points; every site belongs to at least 2^{d_i−1} such indexed rows. Conversely a label carries at most 2N/M_i points, so a heavy row uses at least k_i M_i/(2N)=Ω(a) different labels and hence as many distinct earlier labels in every earlier bank.

With fewer than M_i/2 selected sites, project them to bank-i labels and apply the even-switch path partition of [note 45 §2](../../../notes/45_joint_sample_threshold_bounds.md) separately to each active table, treating all deleted labels as absent. W_i/2 avoiding rows partition the unselected label fibres of total mass >qM_t/2. One has mass ≥qM_t/W_i≥k_i, proving τ_i≥M_i/2=Ω(aN/k_i).

## 5. Matching bottleneck for the dense, column-injective product

The following restrictions concern **the prescribed tests**, irrespective of geometry. Suppose bank i partitions N sites into M_i nonempty fibres labelled by tables, each a subset of the a_i contiguous top internal levels j=d_i−a_i,…,d_i−1 in the even-index exchange construction. Every active table retains ≥c a_i 2^{d_i−2} labels for some fixed 0<c≤1. A row takes the full fibres of the labels of its grid cell in a single table. Require:

* M_i≥M_{i−1} c a_i 2^{d_i−2}, starting at M₀=1 (the product replication condition).
* Each occupied column of bank i<t receives at least one entire active bank-(i+1) table injectively into its labels.

No equal weights, particular masking map, allocation of tests per threshold, or bit constraints are needed. Then

    min_i (k_i τ_i/N) ≤ O_c(1+log₂ N/t²).

Indeed a heavy row takes at most a_i fibres and therefore contains one with mass ≥k_i/a_i; buy one representative from each such fibre. This costs at most a_i N/k_i. Let A=min_i a_i. In each active table, some occupied column has h≥c a_i, since a level can carry at most 2^{d_i−2} labels. Such a column contains at most 2^{d_i−h−1} labels, so injectivity implies

    c a_{i+1} 2^{d_{i+1}−2} ≤ 2^{d_i−h−1},    d_i−d_{i+1} ≥ cA−1−log₂(1/c).

The product condition gives Σ_i d_i≤log₂ N+t(2+log₂(1/c)). Summing the depth drops with weights i=1,…,t−1 yields (cA−1−log₂(1/c)) t(t−1)/2≤Σ_i d_i, proving the bound. The constructed banks satisfy these conditions with c=3/4. This explains the cost of preserving **table-wide**, not just row-wise, injection inside columns. Other architectures and the remaining arbitrary-ball rows are not ruled out.

Run python3 -B check.py for simultaneous type peeling on reduced tables (deliberately nontrivial toy cut b=2) and exact integer endpoint tests at both extremal trimmed densities through t=16. These check the new combinatorial steps; the geometric lifting is inherited from the fixed-depth proof.
