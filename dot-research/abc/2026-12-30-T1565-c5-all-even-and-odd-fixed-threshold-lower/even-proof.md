# Exact alternating scalar rank profile and an improved all-even fixed-threshold physical lower coefficient

For every fixed even k≥22, ordinary strict ball traces on two fixed distinct parallel planes can satisfy

  **b_k ≥ ((k+1)/4)n² − O_k(n).**

At k=20 the same method gives b20≥(41/8)n²−O(n), i.e. ((20+1/2)/4)n². These improve the earlier k/4 lower for every even threshold in the stated range. This is an actual physical construction and a uniform formula for fixed k, not a matching upper or a growing-k asymptotic.

## 1. Full exact normalized profile of alternating weights

For integer locations i, take scores f_i(x)=(x−i)^2+w_i with even integer W≥2, and w_i=0 on even indices, W on odd. Let v_r(W) be the infinite rank-r crossing count per label, as defined previously: half the number of (positive integer gap d, starting parity p) with rank r. For finite consecutive N-label tables this is the leading normalized number of strict lowest-r sets, because each relevant crossing changes the rank set and each set is realized on at most one interval.

Let s=floor(sqrt W). Define R_d(W)=2 floor((W/d+1)/2) for odd d≤s. The claim is

  v_r(W) = 1 − (1/2) 1_{r≤s}
               + Σ_{d odd,1≤d≤s} 1_{r=R_d(W)}
               − (1/2) 1_{s odd and r=s+1},      r≥1.       (1)

In particular δ_r=v_r−1 has value −1/2 exactly at indices 1..s, is nonnegative thereafter, and its positive values are the unit spikes at R_d, with possibly one half-spike at s+1. It vanishes beyond W and sums to zero.

We prove this exactly. At a gap d crossing the candidate coordinate is x=i+d/2+W(q−p)/(2d) where q=(p+d) mod 2, and the score difference of another label i+h is

 h(h−d)+W[((p+h) mod 2)−p]−Wh(q−p)/d.

There are no triple ties: any triple contains two same-parity labels, whose midpoint is integral, and the squared-distance difference with an opposite-parity label there is odd whereas W is even. A third same-parity label cannot tie two distinct equal distances on a line.

Odd d. By reflection take p=0,q=1. Put z=W/d; it cannot be an odd integer. At even h the difference factors as h(h−d−z), at odd h as (h−d)(h−z). Write d=2a+1 and let t=floor((z+1)/2), the positive odd-integer count below z. If z<d there are a+t lower even labels and a−t lower odd labels; hence rank d. If z>d the counts are a+t and t−a−1, hence rank 2t. The equality z=d is excluded by parity. Thus for d>s odd there is one crossing contribution at rank d; for odd d≤s it is shifted to R_d(W). The shift is above s: if s is odd then W>s², so z≥W/s>s gives R_d≥s+1; if s is even then odd d≤s−1, so z≥s²/(s−1)>s+1 (with s≥2) and R_d≥s+2. The shifted ranks are distinct: for consecutive odd d,d+2≤s their unrounded z differ by 2W/[d(d+2)]>2, so rounding to the nearest even cannot merge them. For odd s the last odd gap d=s has s<z=W/s<s+2 (use even W≤(s+1)²−2), hence R_s=s+1. All shifted ranks are at most W.

Even d=2h. At its integral midpoint, exactly h−1 same-parity labels are lower. The additional lower opposite-parity offsets l have parity opposite to h and satisfy l²<h²−W for even (low-weight) endpoints, or l²<h²+W for odd (high-weight) endpoints. Thus the rank equals h plus the count of such offsets.

For low-weight endpoints h≤s this count is zero and the rank equals h, giving exactly a half contribution at each 1..s. For low-weight endpoints h>s and for all high-weight endpoints the count t≥1 has the same parity as h (if offsets are odd the count is even; if offsets even, zero is included and the count is odd). Therefore these crossing ranks r=h+t are even. The count equals t iff

 (t−1)^2 < h²±W < (t+1)^2,

where + is high and − low. The inequalities are strict because either equality contradicts the parity of h and t±1. Substituting t=r−h, the rank r determines an open interval for the integer h:

 high: L_o=(r−1)/2−W/[2(r−1)] < h < U_o=(r+1)/2−W/[2(r+1)];
 low:  L_e=(r−1)/2+W/[2(r−1)] < h < U_e=(r+1)/2+W/[2(r+1)].

When r≤s even, U_o<1 (if r+1≤s then ≤0, otherwise r=s and use W≥s²), so no high h≥1; low h>s cannot contribute. Hence exactly the low h=r half-contribution at every r≤s.

For even r>s, r²−1>W because W and r² are even and r²>W. All four interval endpoints are nonintegral: for an integer endpoint one would need W to equal a product of two odd integers. By AM–GM L_e≥sqrt W, so its integer h automatically exceeds s, and U_e<r, so t≥1. The high upper U_o<r and U_o>0. Its lower endpoint is nonnegative except r=s+1 with s odd; in that case −1<L_o<0 using W≤r²−2, so exactly h=0 must be discarded. Now L_e=(r−1)−L_o, U_e=(r+1)−U_o. The two integer-interval counts before discarding h=0 sum to

 (floor U_o−floor L_o)+(floor U_e−floor L_e)=2,

because floor L_e=(r−2)−floor L_o and floor U_e=r−floor U_o. Thus the total even-gap contribution to each even rank r>s is one except it is one half at r=s+1 when s odd. At odd r>s the even-gap contribution is zero, but the odd gap d=r supplies one. Combining the shifted odd gaps proves (1). The fractional subtraction at s+1 when s odd always lies on R_s=s+1, so is indeed a positive half-spike rather than a new deficit.

## 2. Align two distinct positive spikes at every sufficiently large even threshold

Let k be even. For k≥22 write k=8h+r for r∈{0,2,4,6}. Choose two even weights by

  r=0: W_A=W_B=6h,
  r=2: W_A=W_B=6h+2,
  r=4: W_A=6h+2, W_B=6h+4,
  r=6: W_A=W_B=6h+4.

For these thresholds W_A,W_B≥16. By direct rounding,

 R_3(6h)=2h, R_3(6h+2)=2h, R_3(6h+4)=2h+2.

Thus W_A+R_3(W_B)=W_B+R_3(W_A)=k. Both spikes R_1(W)=W and R_3(W) are full unit positive δ spikes for every W≥16 even: d=1 and d=3 are distinct odd gaps strictly smaller than s if s odd, and no fractional spike applies. If s even all shifted spikes are full. Also R_3(W)≥s+2, by the position/distinctness argument in Section 1, and W_A,W_B differ by at most two, so their square-root floors differ by at most one. Consequently

 k−W_A=R_3(W_B)>s_B,  k−W_B=R_3(W_A)>s_A,

and in particular k>s_A+s_B. This ensures that neither profile's low negative indices overlap a reflected nonzero support of the other profile in the convolution; both-positive matches are the only nonzero contributions from the deviations' product.

Since each deviation sums to zero and is supported in ranks≤W≤k−1,

 Σ_{j=1}^{k−1} v_j(W_A)v_{k−j}(W_B)
     = k−1 + Σ_{j=1}^{k−1} δ^A_j δ^B_{k−j}
     ≥ k−1+2 = k+1.

The two distinct contributions use j=W_A and j=R_3(W_A). For k=20 instead choose W_A=14,W_B=16. Their R_3 values are 4 and 6; square-root floors 3 and 4. The same support nonoverlap holds, but the A R_3 spike is a half-spike (s_A=3), so the two products total 3/2 and convolution is at least k+1/2.

No claim that other parameter choices or other scalar profile families cannot do better is made.

## 3. Actual ordinary finite 3D realization

For these fixed weights and threshold k, the infinite crossing formulas give for each table's finite i=0..N−1 strict lowest-j sets c_j≥v_j N−O_k(1), for every j≤k−1. To justify finite truncation, only gaps up to max(W,k−1) can contribute to these ranks (larger d has rank d from the displayed formula); every comparison that lies below such a crossing is within bounded offset. Thus each residue/gap rank count loses at most O_k(1) crossings at the two ends. The strict sets occur on intervals, cannot recur, and their witnesses can be chosen between consecutive relevant crossings in [0,N−1] on a fixed fine rational grid, with positive rank gaps. All constants may depend on fixed k.

Use the earlier proven actual tensor map for independent affine score catalogs: place first N points P_i=(i,H+w_i^A/(2H),0) and second N points Q_i=(H+w_i^B/(2H),i,1). Take H linear in N with sufficiently large constants depending only on the fixed grid and weights. Projected squared-distance rank errors w_i²/(4H²)−y w_i/H and its counterpart become uniformly too small to alter any strict score gap at the chosen simultaneous independent witness coordinates x,y. Choose strict projected squared disk thresholds u,v and form the true sphere with z=(1+v−u)/2, R²=u+z²=v+(z−1)². Every selected pair of rank sets is a literal ordinary exact-k ball trace, unique as a set of labels. Hence

 b_k≥N² Σ_{j=1}^{k−1} v_j(W_A)v_{k−j}(W_B)−O_k(N).

With n=2N the claimed leading coefficient follows. Odd n can be obtained by appending one distant point, and the construction transfers by similarity to any fixed distinct parallel planes. This is stronger than the prior even-k lower but does not settle general near-ball upper bounds or the full scalar tensor optimization.

## 4. Exact controls

The profile replay independently enumerates both parities and all gaps d≤W by exact integer score differences over every necessary interior and exterior offset. It compares against the closed formula (1) for W=2,4,...,200, testing 1,626,016 integer difference signs. It also checks the analytic aligned-weight formula at every even k=20,...,1000 and calculates the exact convolution. These high-k tests concern rank profiles only.

The separate physical replay uses five actual rational double-parallel-plane stocks at k=20,22,28,36,50 with the stated weights. It reconstructs actual finite rank catalogs, checks all simultaneous projected-rank strict margins, and verifies every requested literal physical sphere power. Thus the actual-k trace lower is backed by true finite witnesses as well as the analytic asymptotic proof. These controls are not a claim that finite small stocks exceed the bare asymptotic expression before its O_k(n) loss.

No external (P), unrestricted finite H16 result, all-odd threshold improvement, or growing-k uniform estimate is assumed.
