# Exact external λ-sink plateau for the ternary Golay code on a regular-simplex product

The binary Golay/Steiner result extends beyond binary cube geometry. Here the stock is the full Cartesian product of eleven regular triangles, where an external query gives two arbitrary nonnegative mismatch costs at each coordinate, not a single binary-coordinate weight. We give an exact finite threshold using the ternary perfect code, labeled local block designs, and a small convex weight optimization.

## Statement

Let v_0,v_1,v_2 be the unit vertices of a regular triangle centered at the origin, with pair dot products −1/2. Let

Y = { (v_{x_1},...,v_{x_{11}})/√11 : x∈{0,1,2}^{11} } ⊂ R^{22}

and take source 0. All stock sites have equal norm one. For fixed λ>1, require the same original external λ-sink condition as proof.md (for every actual q better than source by factor λ, some chosen neighbor strictly improves). In the Hamming-radius-two corner-direction regime

11/5 ≤ λ < 11/2,

the exact minimum degree is 729 **if and only if**

δ=1−λ^{-2} ≥ δ_* = 6√23/[11(46−9√23)].

Equivalently λ≥λ_*=(1−δ_*)^{-1/2}≈3.578296. Degree 729 is impossible below this threshold in that regime, despite perfect radius-two Hamming coverage. The chosen threshold is exact with equality allowed. Any perfect ternary radius-two code is admissible from this threshold onward; we do not claim optimality once Hamming radius-three coverage becomes available, nor quantify the gap above 729 below the threshold. This is a single regular-simplex product stock, not a general d-dimensional spherical-code or ANN result.

## 1. Corner Hamming lower and perfect code existence

The radial formula from proof.md applies to any unit stock: for query unit direction u with full support h, exact local requirement is h_S≥[h+√(h²−δ)]/2 whenever h²>δ. At a direction that is itself a stock site, h=1. Sites differing in j ternary coordinates have dot product 1−3j/(2d), d=11, so the corner acceptance cutoff j≤(d/3)(1−λ^{-1}) gives radius two precisely on the stated interval. A radius-two Hamming ball over three labels has size 1+2·11+4C(11,2)=243=3^5. Covering all 3^11 corners requires at least 3^6=729 vertices, and equality forces a perfect radius-two code because its balls have no overlap. In particular its minimum Hamming distance is ≥5 (two centers at distance≤4 would have a common word within two).

An explicit ternary Golay code is given by the GF(3) polynomial multiples of g(x)=2+x²+2x³+x⁴+x⁵ with multiplier degree≤5, giving length 11 and dimension 6. This generator is also documented by the GUAVA code package at https://docs.gap-system.org/pkg/guava/doc/chap5_mj.html. Our finite exact algebraic replay enumerates all 3^6 products, checks distinctness and minimum nonzero weight five, and proves the 243 error masks of weight≤2 (each changed coordinate has two nonzero labels) have all distinct polynomial remainders, exhausting the 3^5 syndromes. Thus perfect existence is certified independently of requiring a software library. No uniqueness or classification theorem of ternary Golay codes is needed.

## 2. Labeled Steiner-system lemma for arbitrary q-ary perfect codes

Use alphabet size s≥2 in length d, and any perfect radius-t code (possibly nonlinear). Fix a non-code sign corner x and its unique leader c at Hamming distance k∈{1,...,t}, with changed-coordinate set I. Each coordinate of I has one distinguished leader alternative label. Set ℓ=t−k+1 and L=2t−k+1.

Choose ℓ outside coordinates V⊂[d]∖I and specify an alternative non-source label at each. The resulting word v has distance k+ℓ=t+1 from c, hence is uniquely covered within radius t by some codeword y≠c. Let F be the set of positions y changes from x, j=|F∩I|, and j_same the number of those positions where y's label equals c's label. Then the codeword distance property gives |F∖I|+k−j_same≥2t+1, i.e. |F|≥L+j+j_same. On the other hand dist(v,y)≥|F|−ℓ and is at most t, so |F|≤t+ℓ=L. Thus equality holds, j=0, F is an outside L-coordinate set containing V and y matches every specified alternate label on V. Conversely any such selected labeled outside L-block covers every one of its ℓ-labeled subblocks, and perfect uniqueness ensures each labeled ℓ-subset is covered exactly once.

Consequently the outside L-blocks form a labeled design: each outside coordinate-label pair occurs in the same number of blocks, by counting labeled ℓ-subsets containing that pair. The count per pair is C(d−k−1,ℓ−1)(s−1)^{ℓ−1}/C(L−1,ℓ−1). Thus for arbitrary nonnegative costs of each alternative label on each outside coordinate, the average selected outside block cost equals L/[(s−1)(d−k)] times their total. This is the labeled analogue of the binary Steiner design, and is proved for arbitrary perfect codes by packing alone.

## 3. Exact weighted directional geometry for ternary stock

For any projected unit query direction, choose a maximizing sign word x. In each triangle coordinate plane, let a_i,b_i be the two nonnegative score losses incurred by choosing alternative labels instead of x_i. These losses may be freely specified as nonnegative numbers: the two differences from the maximizing triangle vertex form a basis of its plane. The three scores in that plane sum to zero, so the maximizing score is (a_i+b_i)/3 and the others are that score minus a_i or b_i. The triangle unit vertices satisfy sum_j v_j v_j^T=(3/2)I, giving squared Euclidean query norm contribution (4/9)(a_i²−a_i b_i+b_i²). Therefore, setting W=sum_i(a_i+b_i)>0 and Q=sum_i(a_i²−a_i b_i+b_i²), the full unit-normalized cube support satisfies

h²=W²/(4d Q).

The least absolute label-loss cost among selected words is w, say, and their maximum support is h_S/h=1−3w/W. Put z=w/W. By the same radial criterion, if z≤1/6 the directional requirement is δ≥h²(12z−36z²); if z≥1/6 the only way to be covered is that bad radii do not exist, δ≥h². This piecewise function of z is nondecreasing, exactly analogous to the binary threshold. We use the branch z≤1/6 throughout this specific code calculation.

Fix a non-code x with leader distance k∈{1,2}. Divide all weights by W, so total normalized mass is one. Let X be the total loss weights of the distinguished leader alternatives on I, Z the total weights of the other inside alternatives (one for each), and Y the total weight of both alternatives over all d−k outside coordinates. Hence X+Z+Y=1. The two available types of codeword masks (leader and outside labeled design blocks) give

z≤m=min(X,L Y/[2(d−k)]).

Writing n_0=d−k, Cauchy/convexity of the positive-definite quadratic in (a,b) yields

Q ≥ Q(X,Z,Y)=(X²−XZ+Z²)/k + Y²/(4n_0).

For the inside coordinates equality means every distinguished leader weight equals X/k and every other weight equals Z/k. For outside coordinates equality means both labels at each coordinate have weight Y/(2n_0). This is attainable by a real query direction. At these balanced weights the mismatch bound is also equality: the leader costs X and the design blocks cost L Y/(2n_0); any other codeword has at least L outside changes by the distance argument above and thus costs no less, regardless of additional inside choices. Hence for every sign of leader distance k the exact critical δ is

max_{X,Y,Z≥0, X+Y+Z=1} 3m(1−3m)/(d Q(X,Z,Y)),

where m=min(X,cY), c=L/(2n_0). The maximum possible m is L/(2n_0+L): for k=1, L=4, n_0=10 this is 1/6; for k=2, L=3,n_0=9 it is 1/7. Thus every actual z≤m≤1/6, justifying the nonconstant formula above.

No approximation of arbitrary label loss by equal label loss was assumed a priori; group balancing is rigorously extremal because it simultaneously maximizes h for fixed totals (minimizes Q) and attains the upper bound on least codeword mismatch cost.

## 4. Exact convex weight minimization and two quadratic branches

For fixed m in [0,m_max], minimize the positive-definite quadratic Q over X≥m, Y≥m/c, Z=1−X−Y≥0. This also gives the exact critical δ after maximizing over m: for any actual groups their m fixes a feasible point; conversely if an optimizing point has actual min(X,cY)>m, the nondecreasing numerator only improves the bound. We compute the minimum explicitly.

Let m_0=k/(2d), the uniformly balanced threshold. For 0≤m≤m_0, all individual costs equal 1/(2d) are feasible; they give the global Q minimum 1/(4d) by convexity (or h²≤1), and the directional requirement increases with m up to m_0. No larger maximizer lies in this initial branch.

For m≥m_0 put D=4n_0+k. The minimizer has X=m and

Y=max(Y_0,m/c),     Y_0=2n_0(2−3m)/D,     Z=1−m−Y.

To verify this, with X=m the derivative of Q with respect to Y vanishes at Y_0, so its constrained minimum occurs at max(Y_0,m/c). For Y=Y_0, Z=[k+(2n_0−k)m]/D≤m when m≥m_0 (equality at m_0), and for larger Y, Z only decreases. Both Y_0 and the permitted Y m/c are ≤1−m in their relevant branches, with Z≥0. For the variable X at fixed Y, derivative of Q is 3(X−Z)/k, nonnegative at the proposed solution. For Y the derivative is zero if Y=Y_0, otherwise nonnegative at its active lower bound Y=m/c. The full problem in X,Y has a convex quadratic objective and linear constraints; these derivative signs prove global minimality (with both possible active bounds and nonnegative Z). Thus no branch is selected by numerical optimization.

The switch occurs at m_1=2L/(4n_0+k+3L). On [m_0,m_1] substitute Y=Y_0 and simplify:

Q_1(m)=[1−3m+(3d/k)m²]/D.

The directional objective is (3D/d)·m(1−3m)/[1−3m+(3d/k)m²]. Its derivative sign is that of 1−6m+(9−3d/k)m², with sole positive critical point in the relevant m≤1/6 range

m_a=1/(3+√(3d/k)).

For k=1, d=11, n_0=10, L=4: D=41, m_0=1/22, m_1=8/53, and m_a=1/(3+√33) lies strictly between them. Substituting gives local maximum value Δ_1=123/[11(3+2√33)]. To check no later branch is larger, for m≥m_1 set Y=m/c, Z=1−B m with B=1+2n_0/L=6. Then Q_2=1−13m+(349/8)m². The objective derivative sign is 1−6m−(37/8)m², strictly decreasing and already −31/2809 at m_1=8/53. Thus this second branch only decreases.

For k=2, d=11, n_0=9, L=3: D=38, m_0=1/11, m_1=6/47, and m_a=1/(3+√(33/2))>m_1, so the first branch increases up to m_1. In the second branch B=7, hence Q_2=(1−15m+59m²)/2; objective is (6/11)·m(1−3m)/(1−15m+59m²). Derivative sign is 1−6m−14m². Its positive root is

m_b=1/(3+√23)=(√23−3)/14,

strictly between m_1 and m_max=1/7: m_b>6/47 follows from 29²>36·23, and m_b<1/7 from √23>4. Thus this is the unique local maximum, with exact value

Δ_2 = (6/11)√23/(46−9√23) = δ_*.

This exceeds Δ_1: √33>5.7 implies Δ_1<123/(11·14.4)<0.78, while evaluating the k=2 first branch at m=1/8 already gives a value >0.9 by exact rational substitution. Every perfect code has signs of both leader distances (flip one or two coordinates of a fixed codeword, which remains their unique radius-two leader). Hence the worst overall δ is exactly Δ_2.

For reference δ_*=6(46√23+207)/2783≈0.921900647. It lies strictly between radius-two onset 96/121 and radius-three onset 117/121, e.g. the rational bounds 4.795<√23<4.796 suffice by monotonic evaluation. Therefore the exact degree729 plateau is nonempty in the prescribed regime and excludes all small-λ perfect-cardinality selections.

This result is a finite regular-simplex product example in ambient dimension22, separate from the binary cube-specific theorem. The labeled-block structure accounts for unequal alternative weights at each coordinate, so the proof does not replace real external queries by unweighted ternary distances. It gives the exact full-query threshold for any ternary perfect code of these parameters, not a general optimal ANN structure or all λ outside the stated interval.
