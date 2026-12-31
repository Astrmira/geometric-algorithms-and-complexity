# A5 — Closing the remaining odd multipartite core-span thresholds

This supplements A5-multipartite-core-span-sharp-transition in exactly the same full equal-radius association model: c≥2 dominant parts of equal size M≥3 and one further part of size two, at the true global sharp angular margin
 a=(M−1)/(2M−1), b=M/(2M−1).
The minimum dimension is d0=1+c(M−1) or d0+1. The preceding proof established the sharp even-M transition and every M≥9, leaving only M=3,5,7. We now close these three cases:
 - M=3: core span sufficient exactly for c≥29;
 - M=5: core span sufficient exactly for c≥6;
 - M=7: core span sufficient exactly for c≥3.
At smaller c the minimum dimension is d0+1, by the preceding extra-axis construction. These results together fully determine this restricted multipartite class. General unequal part sizes and multiple small parts remain separate questions.

## 1. A convenient true coordinate model for the small pair

The core is rigid at the maximum margin as previously proved. In the g-th zero-sum M-coordinate contrast space its vectors are x_{g,i}=sqrt b e + sqrt b (e_{g,i}−1_g/M). For each of the two smaller vertices choose normalized contrast vectors p_g and q_g in R^M with coordinate sum zero and every coordinate ≥−1. For positive parameters y,z define the actual vertices
 Y=sqrt b (1+y)e+sqrt b y sum_g p_g,
 Z=sqrt b (1+z)e+sqrt b z sum_g q_g.
Their cross-core dots are b+b y(1+(p_g)_i) and b+b z(1+(q_g)_i), all at least b. Unit norms are equivalent to
 (1+sum_g ||p_g||²)y²+2y=a/b,
 (1+sum_g ||q_g||²)z²+2z=a/b.
Each coefficient is positive, hence there is a unique positive algebraic root for each equation. Conversely any proposed smaller pair entirely inside core span has this form, since its centroid components exceed sqrt b (proved before).

Their within-part dot divided by b is
 (1+y)(1+z)+yz sum_g (p_g·q_g),
which must be ≤a/b. These are actual full-table unit vector coordinates, not merely abstract score rows. All vertices are distinct: the smaller centroid components exceed sqrt b, and our two constructed vertices differ in their contrast patterns.

## 2. Strict asymmetric construction for M=3, c=29

Take in each of the 29 blocks
 p=(-1,1/2,1/2),
 q=(2,−1,−1).
Then ||p||²=3/2, ||q||²=6 and p·q=−3. Required positive roots obey
 (89/2)y²+2y=2/3,
 175 z²+2z=2/3.
The exact rational brackets
 1019718/10^7 < y < 1019719/10^7,
 562710/10^7 < z < 562711/10^7
follow by evaluating these strictly increasing quadratics at the bracket endpoints. The smaller-pair dot divided by b equals 1+y+z−86 yz. With these brackets, its upper bound is
 1+1019719/10^7+562711/10^7
   −86(1019718/10^7)(562710/10^7)
 =1661925641073/2500000000000 <2/3.
This is a strict exact algebraic witness with all unit norms and full-table margins maintained. The 29 core blocks span dimension already d0.

For any c>29 append the extra dominant simplex-core blocks orthogonal to the original deviations, retaining exactly these two vectors. Their cross dots to new blocks are sqrt b times their centroid component, strictly greater than b. Core-core tables remain exact. Thus feasibility in core span is monotone increasing with c in this sense. The same monotonicity is used below for exclusions in the reverse direction.

## 3. Sharp three-coordinate quadratic inequality

Let p,q∈R³ each have coordinate sum zero and every coordinate ≥−1. They lie in the equilateral triangle with vertices permuting (2,−1,−1). Then
 p·q+(||p||²+||q||²)/4 ≥−9/8.                 (Q)
A complete elementary minimization proof follows. Minimize the quadratic continuously over the product of the two compact triangles. Choose a minimizer in the relative interiors of its minimal faces. If at least one face is a vertex we are in the case below. Otherwise both tangent spaces contain a nonzero direction. If they share a nonzero tangent direction h (includes both interiors, interior+edge and same/parallel edges), the perturbation (h,−h) has negative quadratic second term −||h||²/2, so the quadratic cannot attain a local minimum in the relative interiors of those faces. The remaining case is two distinct nonparallel triangle edges. Their tangent directions make 60° or 120° angles. For unit directions and scalar displacements r,s, the quadratic second term is (r²+s²)/4 ±rs/2=(r±s)²/4, positive semidefinite with a nonzero null direction. First derivative along the null direction vanishes at a relative-interior minimizer. It is therefore constant on that line; follow it within the compact product of those two edges until a boundary endpoint is reached, still at the same minimum. This gives a minimizer with at least one vertex. This argument handles singular Hessians without assuming an isolated stationary point.

By symmetry, take q=(2,−1,−1). For fixed p_1∈[−1,2], p·q=3p_1; the smallest possible ||p||² is 3p_1²/2 at p_2=p_3=−p_1/2, feasible throughout this interval. The objective is at least 3p_1+3p_1²/8+3/2, strictly increasing on [−1,2] as its derivative is ≥9/4. Its minimum at p_1=−1 is −9/8, attained by p=(-1,1/2,1/2). This proves (Q) sharply.

## 4. Exact impossibility at M=3, c=28 (hence all smaller c)

Assume the smaller pair lies in core span for c=28. Use the normalized coordinates from Section 1. Let S=y+z and P=yz (both positive), and V(u)=2/3−2u−u². The unit equations give sum_g ||p_g||²=V(y)/y² and similarly for q,z.

Because p_g and q_g each have entries ≥−1 and sum zero, p_g·q_g≥−3: add one to each coordinate and use the nonnegative inner product of the shifted vectors. The within-part condition therefore requires
 (1+y)(1+z)−3c yz≤2/3,
 i.e. P≥(1/3+S)/83.
Of course P≤S²/4. The unit-vector angular constraint from the preceding theorem gives y+z≤2(T/sqrt b−1)=2(sqrt(7/6)−1)<161/1000. For completeness this follows from t+t'≤2T applied to t=sqrt b(1+y), t'=sqrt b(1+z), and 1+161/2000=2161/2000 whose square is strictly greater than 7/6.

Sum (Q) over the 28 groups. Then
 sum_g p_g·q_g ≥−9c/8−(V(y)/y²+V(z)/z²)/4.
Inserting into the within condition and multiplying by positive yz yields the necessary inequality
 yz[(1+y)(1+z)−2/3]−(9c/8)(yz)²−[z²V(y)+y²V(z)]/4≤0.
With c=28 and S,P this is exactly
 F(S,P)=(2/3+3S/2)P−30P²−S²/6≤0.

For fixed S, F is a concave quadratic in P. The necessary interval [(1/3+S)/83, S²/4] is either empty (already impossible) or its endpoint values bound F below. At P=S²/4, the expression becomes 3S³(1−5S)/8>0, as 0<S<.161<.2. At P=(1/3+S)/83, the expression is a concave quadratic in S with leading coefficient −3161/20667. On the larger closed range [0,161/1000], its value is strictly positive at both endpoints:
 at S=0, value 136/62001;
 at S=161/1000, value 1522657/62001000000.
Concavity therefore makes this endpoint expression positive throughout. Both P endpoint evaluations are positive, contradicting F≤0. Hence no realization fits in the 28-block core span. If a smaller c≥2 had such a realization, append orthogonal core blocks to 28 as in Section 2; all full-table comparisons hold and the pair would remain in the enlarged core span, contradiction. Together with the strict 29-block construction this closes M=3 exactly.

## 5. Exact constructions closing M=5 and M=7

For odd M=2h+1, let e in [0,1/h] (here e is a scalar deformation, not the common unit axis). In each block choose p and q with h coordinates (1+e,−1) respectively, h coordinates with these swapped, and a final coordinate both −h e. Both sum to zero, every entry is ≥−1, and their equal norm² and inner product are
 S_0=2h(1+e)+h(h+1)e²,
 P_0=−2h(1+e)+h² e².
Choose the same positive root y=z defined by (1+cS_0)y²+2y=a/b. The actual unit pair dot is 1−c b y²(S_0−P_0) by the unit equation. Thus the target y²≥1/[c(S_0−P_0)] is sufficient and necessary for this construction. With J=c(S_0−P_0)>0 and K=1+cS_0, it is equivalently
 L=a/b−K/J ≥ 2/sqrt J
because the defining quadratic is strictly increasing for y≥0. Check with exact rational nonnegative signs and squares.

For M=5,c=6,e=7/50 we obtain L=46558/171735 and 4/J=2500/34347; L>0 and L²>4/J. For M=7,c=3,e=1/8 we obtain L=5834/18207, 4/J=256/2601; again L>0 and L²>4/J. These give strict within bounds in their actual core spans. The previous general necessity c≥H_M rules out every smaller c for M=5 (integer threshold six) and M=7 (integer threshold three). Appending orthogonal core blocks handles all larger c exactly as before. Thus both remaining thresholds are closed.

## 6. Exact replay and full state

The replay independently checks all 49 triangular-face combinations for (Q) by rational stationary equations, including singular-case treatment explained in the general proof. Twenty-five feasible stationary candidates occur, six face equations are singular, the precise minimum is −9/8; 12,000 additional rational triangular-grid pairs confirm the inequality. It verifies the exact F endpoint values and leading sign by rational arithmetic, and the rational isolating brackets and strict small-pair upper bound for M=3,c=29. It checks the M=5,c=6 and M=7,c=3 exact squared inequalities, plus actual coordinate-norm equations, cross-core signs and all core-pair dots for these three true stocks (144 points, 4,809 pair checks). The lower bound applies to actual vectors, including asymmetric choices of the two centroid components and arbitrary independent contrast patterns across blocks. Floating exploration used to motivate the constructions is not part of the certificate.

Combining this supplement with the original even-case proof, the exact core-span threshold for c≥2 is now all M≥3: M=3 →29, M=4 →9, M=5 →6, M=6 →4, M=7 →3, M=8 →3, and every M≥9 →2. Larger thresholds need exactly one extra dimension when unmet, as already established. This is the complete dimension transition for c equal dominant parts and one size-two part at the maximal full-table angular margin. No claim for general multipartite unequal dimensions, arbitrary margins below the threshold, or multiple small parts is inferred.
