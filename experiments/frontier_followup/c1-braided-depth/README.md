# Arbitrary fixed depth of pairwise transverse exchange banks

Let t≥2 be **fixed**, 1=γ₀>γ₁>⋯>γ_t>0 fixed, and k_i=ceil(N^{γ_i}). For all sufficiently large N one sample of N distinct rational points in three dimensions admits t indexed banks of open balls with the following properties.

* Each bank requires Ω_{t,γ}((N/k_i) log(N/k_i)) sites to hit its k_i-heavy rows. Every site belongs to at least half of its incidence degree in heavy indexed rows of **each** bank.
* Before and after the common-core restriction, the labels of **any one deeper table** map injectively to labels in **every** earlier bank. Thus every heavy row crosses Ω_{t,γ}(log N) distinct fibres at every earlier level; this is not a nested arrangement of small independent copies within one coarse label.
* Rational site coordinates, centers and squared radii can use O_{t,γ}((log N)^{t+1}) bits per scalar.

There is no uniform constant in t, and no conclusion for all thresholds in a band. Even disjoint budgets give the first size bound for fixed t without the additional structure. The point is the simultaneous transversal structure and heavy participation. This extends [the three-bank exposure](../c1-braided-transverse/README.md) with [depth padding](../c1-braided-padding/README.md).

## 1. Parameter and address budgets

Let L=log₂ N, M₀=1, J=ceil(log₂(64t)). In order set

    p_i=floor(log₂(N/(M_{i−1}k_i)))−J,   d₁=p₁,   d_i=min(p_i,floor(d_{i−1}/2)) for i>1,
    C_i=2^{p_i−d_i},   a_i=floor(d_i/8),   m_i=a_i·2^{d_i−2},    M_i=M_{i−1}C_i m_i.

Writing W_i=M_{i−1}C_i 2^{d_i}, we have N/2^{J+1}<W_i k_i≤N/2^J and M_i=W_i a_i/4. Induction gives p_i∼(γ_{i−1}−γ_i)L and d_i,a_i=Θ_{t,γ}(L), so d_{i−1}−a_{i−1}−1≥2a_i+d_i eventually. Each bank has M_{i−1}C_i depth-d_i exchange tables, each with m_i labels at levels j=d_i−a_i,…,d_i−1. An eligible label has even horizontal and vertical block indices A,w of lengths h=d_i−j and j, respectively; pad w on the right with zeros to d_i bits. The horizontal word includes its length and determines the column. By [note 45 §2](../../../notes/45_joint_sample_threshold_bounds.md), each label belongs to 2^{d_i} indexed rows, and 2^{d_i−1} avoiding rows partition the labels outside any selection. Keeping just our specified levels preserves this partition property.

Bank one has one table. Within each table a fixed d_i-bit orientation mask H (zero initially) records the angular word actually used: H XOR w. For a parent column with P=j_parent−1 free vertical bits, its P physical bits are the prefix of its actual angular word, while all remaining bits are fixed. Use one child table per P-bit mask c and copy 0≤f<C_i. The child label (A,w) belongs to the parent whose P physical bits are

    c XOR (L_i(A), w, 0,…,0),   L_i(A)=(A₁,0,…,A_h,1,0,…) padded to 2a_i bits.

Thus the child inherits as H the d_i bits of c immediately following its first 2a_i bits. L_i determines h by its last flipped guard, then A; w gives the rest. The map is injective within each table and hence by composition into all previous banks: each deeper table lives in a single table of each earlier bank. For each parent label, each child address and copy has exactly one such c. This proves the table counts and M_t/M_i terminal descendants per label. The fixed parent tail, which need not be zero, is retained in physical calculations.

## 2. Mixed-place fractions that survive all changes of chart

Use positive rational weights w_{i,l}, 1≤l≤d_i, and let x_i(z) be their binary weighted sum on z. At i=t take w_{t,l}=16^{-l}. In reverse order, to define the parent weights from level i>1 put

    s_i=w_{i,d_i},  B=4096/s_i²,   b₀=2a_i,   λ=B^{−b₀−1}.
    w_{i−1,l}=B^{−l} for l≤b₀,      w_{i−1,b₀+l}=λ w_{i,l} for l≤d_i.

Continue the remaining weights by dividing by 16 at each step. These are reciprocals of powers of two, and each is at most 1/16 of the preceding one. Under an XOR mask, a first difference at l gives an absolute difference between 14/15 and 16/15 times the place value. A common prefix through l leaves a difference ≤1/15 of that value.

At a parent column write x for x_{i−1} of the physical angular word. For child mask c and column A, let X_A be the contribution of the first b₀ bits and the fixed tail after b₀+d_i. Then

    x=X_A+λ x_i(H XOR w).

Consequently the child horizontal variable x_i(H XOR w) is recovered by an affine transformation of x on its entire column. For query horizontal word s, replace L_i(A) in X_A by the b₀-bit string (s₁,0,…,s_{a_i},0) to define X_s. If A matches s then ||x−X_s|/U−1|≤1/(B−1), where U=B^{−2h}. This follows by summing the first b₀ digit tail plus λ/15 (the unused tail in X_A and X_s agrees). If not, |x−X_s|≥(B−2)U. For a different horizontal label A' in the same mask and copy, |x'−X_A|≥max(U,U')/2 by the first differing guard or selection bit. All these estimates hold independently of the inherited orientation.

## 3. Affine kinetic charts and exposure

A chart uses one affine line F(b)=r+bz per site and one real time b and quadratic Q(x) per test, membership given by F(b)−Q(x)>0. We construct strict finite charts bottom-up. At a node issuing bank-i tables, i>1, set

    δ=B^{−8d_{i−1}},   b_c=(C_i integer(c)+f)δ^{-2},   β=b−b_c,
    H_c(b)=δ(2bb_c−b_c²),    V=w_{i,j},    T_w=1+x_i(H XOR w).
    F(b)=H_c(b)+U²[2T_w−β(T_w²−V²/4)].

Here c indexes mask and copy jointly for phase quantities only. For a vertical query word z' put T=1+x_i(H XOR z'). Test at β=1/T with Q=δ b²+T(x−X_s)². In the intended mask and copy, multiplying the gap by T/U² gives

    V²/4−(T−T_w)² + T²(1−(x−X_s)²/U²) − δ/(T U²).

On horizontal match the last two errors total <V²/16 since T≤16/15, 1/B=s_i²/4096 and U≥B^{−2a_i}; the first two terms have opposite strict signs for vertical match and mismatch with magnitude >V²/8. Horizontal mismatch excludes immediately. When testing a different mask or copy at |β_target|≤2, the foreign line is below δ b²−10: H_foreign=δ b²−δ(b−b_foreign)², the phase gap is ≥δ^{-2}/2 and the bracket costs at most 4+4|b−b_foreign|.

For **all** β∈[−2,−1], subtract instead

    G(b,x)=H_c(b)+U²[2T(x)−β(T(x)²−V²/4)],     T(x)=1+(x−X_A)/λ.

This is quadratic in x at each time and exposes exactly column A in the target table as its zero set, with strict negative gaps everywhere else. Indeed its bracket is ≥−2 by square completion, so foreign phases are excluded. On another A' in the same phase, |T(x')|≥max(U,U')/(3λ)≥B/3. The bracket is at least T(x')²/2, so its contribution is ≥B²U'²/18, whereas the competing line contributes ≤12U'². This is the reason for reversing the sign of β and leaving one scale of slack before the vertical digits.

## 4. Composition without a new coordinate

Suppose a column has already been equipped with a strict descendant chart F'_v(t), Q'_r(y) in y=(x−X_A)/λ, with times t_r. Choose T₀=1+max_r |t_r|, and set t=2T₀(β+3/2). This maps the open exposure interval onto (−T₀,T₀), so every descendant time has a preimage. In the parent chart give terminal site v in this column the score

    F(b)+ε F'_v(2T₀(b−b_c+3/2)),

still affine in b. A descendant test r uses its preimage b, subtracting

    G(b,x)+ε Q'_r((x−X_A)/λ).

Within the target column its gap is exactly ε times the descendant gap. Outside, the unperturbed gap is strictly negative by §3. Previously constructed direct tests at this node keep their strict signs. More explicitly choose one ε for the node: let m be the least absolute zeroth-order gap over direct tests and foreign-column comparisons for descendant tests, and E be the maximum absolute coefficient of ε on those same comparisons (using the correct own-column rescaling of each site, even when tested elsewhere). Any 0<ε<m/(2+2E) works. No lower bound on foreign gaps for a continuum of b is required. Every site has one owner column within its chart; different columns may reuse the same time windows. Repeating this step to bank two yields one finite chart per bank-one column, with signs for every further bank. In particular no higher-degree polynomial in x was introduced.

## 5. Actual balls and precision

Initialize the first table on the circular columns of [the triple construction §2](../c1-braided-transverse/README.md), using its mixed-place proof with H=1/w_{1,d₁}, W=4096H², R=H W^{2d₁}, and s_j=w_{1,j}. Explicitly the block at horizontal lower endpoint u has first coordinate [u]_W+(W^j/16)(1−s_j²/4), radial distance (W^j/16)²/(2R) and transverse direction v(x)=(1−x²,2x)/(1+x²) at x=x₁(w). Test (s,z') has center ([s]_W,Rv(x₁(z'))) and radius R. The same estimates apply since consecutive weights drop by factors ≥16. The five-radius column neighborhoods are disjoint.

Scale the final local chart times into [−1,1], multiplying slopes inversely, and use the [meridian transfer](../c1-kinetic-fan/README.md) in each such circle. For completeness, in the normalized circle with axis first, write −Q=A+Dx+Cx², e=(A+C)/2 and v₀=((A−C)/2,D/2). Place a site at (ηz/(1+x²),(1−ηr/(1+x²))v(x)), center at (b,ηv₀), squared radius 1+||center||²+2ηe. The power multiplied by (1+x²)/(2η) is the chart gap minus η[(r²+z²)/(2(1+x²))+r v₀·v(x)]. Choose η as in §4 for these finitely many signs and small enough that all first tests remain strict: a position displacement σ changes any old power by ≤2σ times the old distance plus σ². The local balls lie within the four-radius neighborhood for η small. The first-bank signs hold on each full descendant fibre; terminal labels are distinguished by their deepest tests.

The negative logarithm of the smallest weight at bank i is O_t(L^{t−i+1}) by the backwards recurrence. Every mixed fraction is dyadic with that height bound, as are the integer phase indices up to O(L) extra bits. R has O_t(L^{t+1}) bits. All local gap and error quantities have height O_t(L^{t+1}) by bounded-depth rational operations: extrema select single values, and the composition depth is fixed. Thus at each step a dyadic choice with this bit bound suffices. Distinct rational cloning preserving all final strict signs and separations adds O(log N) bits up to constant factors.

## 6. Heavy participation, lower bounds, and the scale cost

Start with q=floor(N/M_t) copies per terminal label; eventually q M_t≥N/2. Iteratively delete a terminal label whose incidence in any bank is less than half heavy, charging that bank's currently nonheavy rows. Empty any earlier fibre with ≤1/(8t) of its terminal labels remaining. Each row in bank i can be charged at most k_i/q times since its first charge occurs after it drops below threshold. Therefore the first rule removes ≤(2/q)Σ_i W_i k_i≤M_t/16 labels; the earlier fibre partitions cost <M_t/8 more. Surviving labels number >3M_t/4. Balance N points among them by cloning, each receiving between q and 2(q+1) points. Every site lies in ≥2^{d_i−1} heavy indexed rows of every bank. Every retained earlier fibre intersects at least C_{i+1}m_{i+1}/(8t) child tables by injection and descendant capacity (for a bank-i fibre).

Selecting fewer than M_i/4 points touches fewer than M_i/4 bank-i labels and covers through their entire fibres at most M_t/4 terminal labels. More than M_t/2 surviving terminal labels remain outside these fibres. The W_i/2 avoiding paths partition them, so one row takes at least qM_t/W_i≥k_i sites. Thus the strong-net lower is Ω_{t,γ}((N/k_i)log(N/k_i)). A heavy row takes at least k_i M_i/(2(q+1)M_t)=Ω_{t,γ}(log N) labels, necessarily distinct in every earlier bank.

The method pays for depth: Σ_i log₂(C_i m_i)=log₂ M_t≤log₂ N, and its transverse horizontal codes also require 2a_i+d_i≤d_{i−1}−a_{i−1}−1. Neither the proof nor the constants above give a full logarithm on an unbounded number of polynomially comparable thresholds.

Run python3 -B check.py for five iterative affine chart compositions on reduced two-column controls (10,664 strict predicates over the five levels), 2,176 mixed-tail recovery checks and exact capacity checks through t=7. These controls isolate the algebra of the induction; they are not large instances of the asymptotic exchange rosters.
