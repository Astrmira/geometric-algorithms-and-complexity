# Angular relay: adjacent-row transversality without depth decay

Fix integers t≥2, 1≤r≤t−1 and N=k₀>k₁>⋯>k_t. Write

    L=ceil(log₂ N),   D=min_{1≤i≤t} log₂(k_{i−1}/k_i),
    D≥384r,     a=floor(D/(6r)),     k_t≥a.

One set of N distinct rational sites in three dimensions admits t indexed banks of open balls such that:

* The k_i-heavy rows of bank i require Ω(a N/k_i) sample sites to hit, simultaneously with absolute constants.
* Every site belongs to at least half of its incident indexed rows at heavy mass in each bank.
* Every row in bank i takes labels projecting injectively to **each of the preceding min(r,i−1) banks**. Every heavy row therefore visits Ω(a) different fibres in each of those banks.

For the evenly spaced powers from 2/3 to 1/3 of [the width theorem](../c1-braided-width/README.md), one may take tr≤(log₂ N)/1536 for sufficiently large N. Thus the normalized factor is Ω((log N)/(tr)); in particular Ω((log N)/t) with genuine adjacent crossings, even for growing t. At r=1 this matches the elementary *numerical* scale of disjoint budget allocation but with a single shared, heavily participating support. It is optimal up to constants amongst product banks with a level count bounded by depth: the product bound of §5 there gives ∑d_i≤log₂ N+O(t), and the normalized cost for bank i cannot exceed d_i by buying representatives of all fibres of mass ≥k_i/d_i. This does **not** prove the full logarithmic factor on a polynomial band. Nor does it beat the table-injective bound under its hypotheses: here many vertical addresses in one child table can have the same parent.

## 1. Addresses and mass

Use the locally peeled top a levels of each depth-d even-switch table, exactly as in [width §1](../c1-braided-width/README.md). A column fixes an h-bit horizontal index A ending in zero, 1≤h≤a. Its vertical word w is the j=d−h bit vertical index ending in zero padded on the right with zeros to d bits. A cell (u,v) of two d-bit query words takes the labels matching both prefixes of lengths h and j. Recall three facts:

1. Each retained label has at least 2^{d−1} of its 2^d indexed rows carrying b=ceil(a/64) or more retained labels.
2. The retained count m'(d) is between 3a·2^d/16 and a·2^d/4. Given A, retention does not depend on the first d−a−1 vertical bits.
3. In each table, for any selected labels, 2^{d−1} avoiding rows partition the unselected labels, by [note 45 §2](../../../notes/45_joint_sample_threshold_bounds.md) with absent labels ignored.

Take M₀=1 and recursively

    d_i=floor(log₂(N/(M_{i−1} k_i)))−7,   W_i=M_{i−1}2^{d_i},   M_i=M_{i−1} m'(d_i).

Then N/256<W_i k_i≤N/128 and M_i≤aN/(512 k_i). In particular d₁≥D−8, and d_i≥D+1−log₂ a for i>1. All d_i≥4ra. Also q=floor(N/M_t) gives q M_t≥N/2.

Each table has a fixed orientation H; its physical vertical word is z=H XOR w. At the root H=0. In each parent column, write P=j_parent−1 for its free prefix length. For each P-bit mask c create one child table. With ℓ=2a(r−1), assign its child (A,w) to the parent whose physical prefix is

    c XOR (G(A), w[:ℓ], 0,…,0),     G(A)=(A₁,0,…,A_h,1,0,…) padded to 2a bits.

The child orientation is c[2a:2a+ℓ] followed by zeros (zero-based slices). The physical parent tail after P is fixed by its own orientation. Because 2a+ℓ≤d_parent−a−1, for a fixed mask the entire child table attaches to retained parents or to deleted parents. In the first case keep the table and peel it locally. Every retained parent and retained child address determine one mask, so exactly M_{i−1} child tables are used at bank i, and every bank-i label has M_t/M_i terminal descendants.

Two distinct labels in one row of a table necessarily have different h and hence different guards. Their parent physical words differ within the first 2a bits. All these parents are in a single column of a single earlier table, so they share an orientation; the next assignment propagates the difference within the first 4a bits if r≥2. Iterating works to distance r: the next step copies the first ℓ bits, enough to propagate a difference within 2a(r−1). There is **no** requirement to recover the rest of a child's vertical address at an earlier bank.

Clone each terminal label q or q+1 times to total N. A b-label row takes ≥b q M_t/M_i≥4k_i sites. Each heavy row needs ≥k_i M_i/(2N)=Ω(a) labels since each carries ≤2N/M_i. Fewer than M_i/2 selected sites miss whole fibres of mass >q M_t/2. The W_i/2 avoiding rows from fact 3 partition that missed mass, giving one row of mass ≥q M_t/W_i≥k_i. This proves all counts once the traces are realized.

## 2. Angular suffixes below an ancestor's resolution

The main issue in dropping table-wide injectivity is that a child column must still resolve **all** its vertical bits to the next chart, even though the parent stores only ℓ of them. We encode the rest at a scale below the parent's last digit. All quantities are defined on the untrimmed finite hierarchy before deleting labels.

Put K=2^{8L+20}. Use positive dyadic place weights v_{i,j} and let x_i(z) denote their weighted sum on the d_i-bit word z. Start at i=t with v_{t,j}=K^{−j}. In reverse order, given child bank i>1, put

    B=4096 K/v_{i,d_i}²,      λ=B^{−2a−1}.
    v_{i−1,j}=B^{−j}                           (1≤j≤2a),
    v_{i−1,2a+j}=λ v_{i,j}                     (1≤j≤ℓ).

Fill the remaining parent positions successively by dividing by 16. All successive ratios are at most 1/16. Moreover the first 2ar weights of every bank drop by factors ≥K (starting at 1), by backwards induction. In particular when ℓ>0 the child weight after position ℓ is at most v_{i,ℓ}/K.

For each terminal site define its actual coordinate y_i at every ancestor, starting with y_t=x_t(z_t). Recursively put

    y_{i−1}=x_{i−1}(z_{i−1}) + λ (y_i − x_i(z_i[:ℓ],0,…,0)).

For every bank 0≤y_i−x_i(z_i)≤v_{i,d_i}/1024. Indeed for ℓ>0 the child suffix including its own inherited perturbation is at most 2v_{i,ℓ}/K, whereas the last parent weight is ≥λ v_{i,ℓ}16^{−L}. For ℓ=0 the suffix is ≤1, and the last parent weight is ≥B^{−2a}16^{−L}; here λ/B^{−2a}=1/B≤1/K. This proves the induction.

In a fixed child mask and column A, let X_A be the parent sum omitting positions 2a+1,…,2a+ℓ. Those omitted digits are exactly z_i[:ℓ], and all others are constant in that column. Therefore

    y_{i−1}=X_A+λ y_i

**exactly**, including all deeper variation. In a query replace G(A) by (u₁,0,…,u_a,0) in X_A to define X_u, retaining the same XOR mask and fixed tail. For U=B^{−2h}, a horizontal match has ||y_{i−1}−X_u|/U−1|≤1/(B−1) by the remaining base-B digit sum and λ y_i≤λ. A mismatch has |y_{i−1}−X_u|≥(B−2)U. Different columns A,A' in this mask have |y'_{i−1}−X_A|≥max(U,U')/2 by their first distinct guard or selection bit. For vertical tests at T=1+x_i(H XOR v), T_w=1+y_i, V=v_{i,j}, a vertical match has |T−T_w|≤(1/15+1/1024)V; a mismatch has |T−T_w|≥(14/15−1/1024)V.

## 3. Realization

Apply the [affine window and meridian lift, §§3–5](../c1-braided-depth/README.md) with x=y_{i−1}, X_s=X_u and the **site-dependent** T_w=1+y_i above. To make explicit why the change works, for each mask use δ=B^{−8d_parent}, b_c=integer(c)δ^{−2}, β=b'−b_c and H_c=δ(2b'b_c−b_c²). Give each terminal site the line

    F(b')=H_c+U²[2T_w−β(T_w²−V²/4)].

A direct test at β=1/T subtracts δ b'²+T(x−X_u)². On horizontal match the gap multiplied by T/U² is V²/4−(T−T_w)² with error at most 8/B+δ/U²<V²/16, giving strict signs by §2. Horizontal mismatch excludes. On −2≤β≤−1 substitute 1+(x−X_A)/λ for T_w in the line, obtaining a quadratic subtraction that exposes every site over A exactly, not only one representative per parent. On another column in the mask the substituted quantity has absolute value ≥max(U,U')/(3λ)≥B/3, giving a bracket ≥half its square, while the other site's contribution above H_c is ≤12U'². Foreign masks are excluded as H_foreign=δ b'²−δ(b'−b_foreign)² and the phase distance is ≥δ^{−2}/2, dominating the line's remaining ≤4+4|b'−b_foreign| and the target subtraction's possible shortfall ≤4δ+2.

Consequently the exact same strictly guarded affine rescaling of times and small perturbation of lines and quadratic subtractions in §4 of that proof works on the child coordinate y_i=(x−X_A)/λ. No score needs to be common to sites in one label: equality to the continuation in its own column and strict direct signs are what the induction uses. The bank-one circular placement uses y₁ rather than nominal x₁ for each terminal site's direction. The chord bounds of [the first placement §2](../c1-braided-transverse/README.md) still hold: on match the chord is ≤2(1/15+1/1024)V, and on mismatch it exceeds 1.8V by the stereographic distance formula, since the arguments lie in [0,.07]. Thus the old angular loss is <.01V² versus >1.6V². Axial centers and radii are unchanged; the final local lift in each bank-one circle and rational cloning preserve all strict signs.

The negative logarithms of the smallest weights start at O(L²) and increase by at most a factor O(L) plus O(L) at each reverse step. Appending a suffix uses dyadic additions and products, so its height is bounded by a constant times the sum of the corresponding weight heights and phase-independent scaling heights. The time-window composition and physical lift obey the same bounded-number-of-operations per step estimate as [width §3](../c1-braided-width/README.md), giving L^{O(t)} bits. This is finite, not a practical coordinate claim.

Run python3 -B check.py for exact relay controls, including coincident parent labels with distinct recovered suffixes, and threshold budget checks. These are algebraic controls, not computational evidence for the asymptotic lower bound.
