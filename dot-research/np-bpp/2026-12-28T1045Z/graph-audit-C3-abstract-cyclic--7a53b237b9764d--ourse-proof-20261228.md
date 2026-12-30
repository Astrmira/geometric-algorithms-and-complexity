# Exact monochromatic energy and sharp nearest-cube Hamming recourse in the cyclic Latin tripartite chart

Pure combinatorial addendum to C3's verified complete tripartite Latin full-cut chart and the Graph six-cube classification. It gives a stronger exact count identity and nearest-target formula on that particular chart, independent of its large minimum derivative rank. No arbitrary raw/legal target proximity or generic chart acquisition is claimed.

## 1. Pairwise Latin marginals determine the whole odd defect count

Use the verified base graph materials and actual triangle rows R(i,j,t), i,j∈Z/m, t=0,1,2, with p vertex bits and x_{uv}=1+p_u+p_v as before. For each part write its sign labels a_i,b_j,c_k∈{−1,+1}; e.g. sign +1 for potential bit 1. Let S_A,S_B,S_C be the sums of signs in their respective parts, and p_A,p_B,p_C their one-densities, so S_A=m(2p_A−1), etc.

For any three signs a,b,c the monochromatic indicator is

1_{all equal}(a,b,c)=(1+ab+ac+bc)/4.

Indeed all equal gives three pair products +1 and indicator one; otherwise one pair agrees and two disagree, giving zero. In ONE actual Latin bank t, the pair projections (i,j), (j,k=i+j+t), (k,i) each run bijectively over all m² pairs. Therefore exact summation gives

Q3_t=(m²+S_A S_B+S_A S_C+S_B S_C)/4.

This is an identity of actual row counts, not a statistical independence assumption on the three indices. Expanding the normalized expression yields

Q3_t/m²=δ := p_A p_B p_C + (1−p_A)(1−p_B)(1−p_C).

All three row banks have this same count, so actual total Q3=3m² δ=N0 δ. Every row is odd in the verified cut chart, so its sole nonexact type is count three, exactly the monochromatic rows. In particular δ=0 iff both nonnegative products in this formula vanish, i.e. one part is entirely zero and another entirely one. This provides an alternative one-line exact proof of the six-cube classification (indeed pairwise Latin coverage alone suffices).

## 2. Exact nearest cube in phase Hamming distance

Sort the three one-densities p_1<=p_2<=p_3, and write l=p_1, u=1−p_3, q=p_2, t=l+u<=1. In any target cube two distinct parts are fixed to opposite colors; the third part's potentials are arbitrary. For fixed choices the nearest phase vector leaves the free part unchanged and flips all wrong bits in the fixed parts. For a pair with one-densities p<=p', orient lower-density part to zero and higher-density part to one, costing m(p+1−p')<=m. The reversed orientation costs its complement 2m minus that, so no smaller (also represents the same target choices modulo global potential complement). Choosing minimum and maximum densities minimizes both summands. Thus the exact minimum potential Hamming distance, minimized over target potential representatives (global complement allowed), is

H_phase,min = m(l+u)=mt.

The nearest phase target fixes the least-dense part to zero, the most-dense to one, and retains every bit of the middle part. This is an explicit exact target, not a randomized repair.

## 3. Exact nearest physical material Hamming distance

The same extreme-pair map also minimizes actual material Hamming distance, which is not generally identical to phase distance. Consider any fixed opposite part pair, oriented as in §2, with changed fractions a=p and b=1−p'. Then a+b<=1. The changed material edges between these two parts are exactly those with one changed endpoint, count m²(a+b−2ab).

For any free vertex on the remaining part, keeping its old potential changes precisely m(a+b) incident edges to the fixed parts. Flipping it changes m(2−a−b) instead. Since a+b<=1, keeping it minimizes the cost (ties allowed). Different free vertices have disjoint incident edge sets to the fixed parts. Thus the exact best material Hamming distance among this cube is

m²(a+b−2ab)+m²(a+b)=2m²(a+b−ab).

Reversing both fixed colors replaces (a,b) by (1−a,1−b); the between-pair mismatch is unchanged, and the free-vertex choice is complemented, so total optimum is the same physical cost. On the oriented range a+b<=1, the displayed cost is nondecreasing in each of a,b (each incremental coefficient is 1 minus the other). The extreme pair a=l,b=u simultaneously minimizes both among all ordered opposite-color choices, hence minimizes over the entire exact six-cube target set. Consequently

H_material,min/N0 = (2/3)(l+u−lu),

and the same exact target from §2 attains it. In particular H_material,min<=2m H_phase,min, but the displayed equality is stronger.

## 4. Sharp quantitative relation to the monochromatic fraction

With sorted densities and l,u,q as above, q∈[l,1−u] and direct substitution gives

δ=l q(1−u)+(1−l)(1−q)u = u(1−l)+q(l−u).

For fixed l,u this linear function of q is minimized at q=l if l>=u, or at q=1−u if l<=u. Let a=max(l,u), b=min(l,u), so a+b=t and a∈[t/2,t]. Then

δ >= a²+b−2ab = 3a²−(1+2t)a+t.

The convex quadratic on that interval has its unconstrained minimum at a*=(1+2t)/6. This point lies above or at t/2 for every 0<=t<=1, and lies at or below t precisely for t>=1/4. Thus minimization over the permitted interval gives the exact continuous lower envelope

δ >= F(t), where
F(t)=t²                       for 0<=t<=1/4,
F(t)=1/4−(1−t)²/3            for 1/4<=t<=1.

There is no missing sign case; equal l=u allows either q endpoint with same value. Every permitted continuous (a,b,q) choice used in the minimization corresponds to sorted densities, so this envelope is exact in the continuous model. The discrete m-grid may restrict attainment but preserves the lower bound.

In particular F(t)>=t²/4: for the second interval the difference is (1−t)(7t−1)/12>=0, and the first interval is immediate. Hence t<=2 sqrt(δ) globally. Also F is strictly increasing for t<1, with F(1/4)=1/16, so if δ<=1/16 then t<=1/4 and t<=sqrt(δ). We obtain

H_phase,min <= 2m sqrt(δ) globally, and <=m sqrt(δ) when δ<=1/16;

H_material,min/N0 <= (4/3)sqrt(δ) globally, and <=(2/3)sqrt(δ) when δ<=1/16.

The small-defect constant in the physical bound is exact: take two parts of one-density α in [0,1/4] on the available m-grid and the third part entirely one. Then l=α,u=0,q=α, δ=α², and H_material,min/N0=2α/3. For m growing and α=1/m this gives arbitrarily small nonzero defect with exact square-root distance, so no uniform linear-in-δ target-distance bound on this chart. These are explicit possible phase words within the same deterministic base family, not additional sampled physical stocks. The claim is only a proximity bound for odd chart words, not an unrestricted legal-word proximity or general solver lower bound.

## 5. Exact repetition scope

On the verified rank-preserving typed cover previously proved for this family, each raw odd chart word is exactly a base word repeated L times and each actual base row has L copies. Thus Q3 and physical Hamming distance multiply by L, the target cubes lift bijectively, and normalized identity and bounds are unchanged. This uses the actual repeated chart and known base-fiber mapping. It does not assert proximity for arbitrary even-parity or nonrepeated binary words, gap-NO preservation, or automatic recognition on unverified input. The easy exact solution structure coexists with the mother's unbounded minimum full/private derivative rank.
