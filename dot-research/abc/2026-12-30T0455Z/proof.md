# A5 shared-site dimension: several neither-cliques and freely chosen arbitrarily close radii

## Result and quantifiers

The shared-site comparison is the literal Euclidean condition \(\|p_i-p_j\|<\|p_j\|\), where all physical vectors \(p_j=r_j u_j\) have \(r_j>0\) and unit directions \(u_j\). No comparison equality is permitted. For each unordered pair with distinct radii, the possible prescribed states are both, neither, or middle (only the smaller-radius site improves the larger-radius target).

Partition the labels into \(q\ge0\) both-groups (possibly singletons) and \(k\ge1\) neither-groups of sizes \(m_1,\ldots,m_k\ge2\). All pairs within a both-group are both, all pairs within a neither-group are neither, and every pair between groups is middle. Assume \(q+k\ge2\). The radii are freely chosen, pairwise distinct, in an arbitrarily small window \(\max r_i/\min r_i<1+\delta\). In particular, the direction of each middle entry follows from that choice; we are not prescribing an independent fixed total radius order.

Let
\[
 a_d(m)=\min_{v_1,\ldots,v_m\in S^{d-1}}\max_{a<b}\langle v_a,v_b\rangle,\qquad
 d_m(c)=\min\{d\ge1:a_d(m)\le c\}.
\]
These extrema are attained for fixed \(m,d\). Define
\[
 M_i=q+\sum_{j\ne i}m_j,\quad
 D_0=1+q+\sum_{i=1}^k\lceil m_i/2\rceil,\quad
 D_i=M_i+d_{m_i}(1/(M_i+2)).
\]
Then for all sufficiently small \(\delta>0\), the minimum dimension of a realization with freely chosen radii in that window is exactly
\[
 \boxed{\min\{D_0,D_1,\ldots,D_k\}.}
\]

The upper constructions work in every positive window, however small. The lower bound holds uniformly over every choice of distinct radii within a sufficiently small window. The threshold need not be explicit; the proof is compactness plus a finite Gram-matrix rank calculation. The non-strict inequality in the spherical code \(d_m(c)\) is intentional: separated radius bands open even a code exactly at equality.

When \(q+k=1\) and the only group is a neither-group, there are no middle entries to supply this mechanism; the limiting minimum dimension is instead \(\min\{d:a_d(m_1)<1/2\}\). When all groups are both-groups (\(k=0,q\ge1\)), the limiting answer is \(q\). For the single neither-group and single both-group case the main formula reduces to \(1+d_m(1/3)\). For isolated neither pairs and both groups, the formula recovers the previously proved matching dimension.

## Lower bound: neutral compactness and a unique negative block

Choose one representative from each both-group, keeping all labels of each neither-group. This only takes a principal Gram submatrix, hence cannot increase the dimension. Let \(n=q+\sum_i m_i\) denote the reduced number of labels.

Suppose below the stated minimum dimension a realization exists for arbitrarily small \(\delta>0\). Fix that dimension as a common upper bound along a sequence. Its reduced direction Gram matrices have unit diagonal, entries in \([-1,1]\), are positive semidefinite, and have rank at most that dimension. By compactness take a convergent subsequence; the PSD cone and the rank upper-bound condition (vanishing minors) are closed. In the limit, all between-group dots equal \(1/2\), since every physical middle dot lies in \((1/(2t),t/2)\) where \(1<t<1+\delta\). All within-neither dots are at most \(1/2\). Therefore the limit is
\[
 G=\tfrac12 J+S,
\]
where \(S\) is block diagonal: \(q\) one-by-one positive blocks \([1/2]\) for both representatives, and \(k\) blocks \(S_i\) with diagonal \(1/2\) and off-diagonals \(\le0\) for neither-groups.

### Elementary PSD block lemma

If a symmetric PSD matrix \(T\) has diagonal \(1/2\) and nonpositive off-diagonals, its rank is at least \(\lceil m/2\rceil\) in size \(m\). Moreover if singular, it has a nonzero nonnegative kernel vector with positive coordinate sum.

Indeed, connect two coordinates when their off-diagonal entry is strictly negative. The connected components split \(T\) into blocks. For any kernel vector \(x\) in a connected block, \( |x|^T T |x|\le x^TTx=0\), so \(|x|\) is a kernel vector. If any coordinate of a nonzero nonnegative kernel vector were zero, the kernel equation at that coordinate forces all its graph neighbors to have zero coordinate, spreading to the whole component. Thus \(|x|\) is strictly positive. The kernel of a connected block has dimension at most one: if two independent kernel vectors exist, subtract a suitable multiple of the positive kernel vector from another to make a nonzero kernel vector with a zero coordinate, a contradiction by the absolute-value argument. Singleton blocks are positive definite. Each singular component therefore uses at least two coordinates and contributes exactly one nullity. There are at most \(\lfloor m/2\rfloor\) such components, proving the rank bound and the nonnegative-kernel assertion.

### All blocks PSD

If \(S\) is positive definite, \(\operatorname{rank}G=n\ge D_0\), since \(k\ge1,m_i\ge2\). Otherwise the PSD block lemma supplies a kernel vector of \(S\) with nonzero sum. For PSD matrices,
\[
 \ker(S+J/2)=\ker S\cap \mathbf1^\perp.
\]
Hence \(\operatorname{rank}G=\operatorname{rank}S+1\ge D_0\).

### One negative block

There can be at most one negative eigenvalue of \(S\): a negative two-dimensional subspace would meet \(\mathbf1^\perp\), contradicting \(G\succeq0\). If \(S_i\) is the unique non-PSD block, every other block must be positive definite. Otherwise choose a negative vector \(x\) in the \(i\)-block and a nonnegative kernel vector \(y\) of another singular PSD block. If the sum of \(x\) is zero, \(x^TGx<0\) already; otherwise add a multiple of \(y\) to cancel the sum without changing the negative quadratic value. This is again impossible.

Let \(T\) be the positive definite outside block submatrix of \(S\), of size \(M=M_i\ge1\). It satisfies \(\mathbf1^T T\mathbf1\le M/2\). By the Cauchy-Schwarz inequality in the positive definite inner product,
\[
 L:=\mathbf1^T T^{-1}\mathbf1\ge\frac{M^2}{\mathbf1^TT\mathbf1}\ge2M.
\]
The outside Gram is \(A=T+J/2\), positive definite. Its common cross column into the exceptional block is \(b=\mathbf1/2\). Sherman-Morrison, or direct multiplication by \(A\), gives
\[
 \tau=b^TA^{-1}b=\frac{L}{2(L+2)}\ge\frac{M}{2(M+1)},\qquad \tau<1/2.
\]
The exceptional residual Gram is its principal Gram minus \(\tau J\). Its diagonal is \(1-\tau>0\), and normalized off-diagonal entries are at most \((1/2-\tau)/(1-\tau)\le1/(M+2)\). Therefore its rank is at least \(d_{m_i}(1/(M+2))\). The rank addition formula for a positive definite principal block gives \(\operatorname{rank}G\ge D_i\).

The two exhaustive cases imply \(\operatorname{rank}G\ge\min_i D_i\) with \(D_0\) included, contradicting the assumed sequence. This proves the uniform lower bound for all sufficiently small windows.

## Upper bounds: strict radius bands

Choose \(t=1/2-\eta\) with arbitrarily small \(\eta>0\).

### The \(D_0\) construction

Use a common pole \(e_0\), \(q\) mutually orthogonal residual axes (one for each both-group), and independent residual subspaces of dimension \(\lceil m_i/2\rceil\) for the neither-groups. All residual spaces are pairwise orthogonal and orthogonal to \(e_0\). In a neither-group choose \(m_i\) distinct signed coordinate vectors \(v\) from the orthoplex of its subspace. Both-groups have a single shared unit residual vector for all their labels. Give each label direction
\[
 u=\sqrt t\,e_0+\sqrt{1-t}\,v.
\]
Its norm is one. All between-group dots are exactly \(t\); within a both-group the dots equal one; within a neither-group the off-diagonal dots are at most \(t<1/2\). The dimension is at most \(D_0\).

### The \(D_i\) construction

Fix a candidate exceptional group of size \(m_i\). Take \(M=M_i\) outside directions, one representative from each both-group and one per each other neither label, each distinct as a direction. Their Gram is \(A(t)=(1-t)I+tJ\), positive definite in dimension \(M\). Copies of a representative serve its whole both-group. Let
\[
 w=\frac{t}{1+(M-1)t}\sum_{\ell=1}^M u_\ell,\qquad
 \tau(t)=\|w\|^2=\frac{Mt^2}{1+(M-1)t}.
\]
Each outside direction has dot \(t\) with \(w\). In an orthogonal residual space take a unit spherical code \(v_1,\ldots,v_{m_i}\) in dimension \(d_{m_i}(1/(M+2))\) with all off-diagonal dots at most \(c=1/(M+2)\). Its existence follows directly from the compact definition. Give the exceptional labels directions \(w+\sqrt{1-\tau(t)}\,v_j\). Their norms are one and their cross dots to outside labels equal \(t\). Every inside exceptional dot is at most
\[
 \tau(t)+(1-\tau(t))c<\tau(1/2)+(1-\tau(1/2))c=1/2.
\]
The strict inequality holds because \(\tau(t)\) is strictly increasing for \(0<t\le1/2\); its derivative has positive numerator \(M[2t+(M-1)t^2]\). Thus an exactly critical spherical code is opened strictly. Other neither-groups have all off-diagonal dots \(t<1/2\); both-groups have all dots one. The dimension is at most \(D_i\).

### Choosing actual physical radii

Both constructions have one inter-group dot \(t=1/2-\eta\), all both dots one, and all neither dots strictly below \(1/2\), with a strictly positive finite minimum neither margin \(b\). For \(0<\eta<1/4\), choose distinct multiplicative bands for the \(q+k\) groups:
\[
 r\in[(1+8\eta)^g,(1+8\eta)^g(1+\omega)],\qquad
 g=0,\ldots,q+k-1,
\]
where \(0<\omega<\min\{\eta,2b\}\). Choose pairwise distinct radii within each group in its band, possible for every finite number of labels. Between groups the ratio is at least \((1+8\eta)/(1+\omega)>1+4\eta\) for small \(\eta\) (indeed \(1+8\eta>(1+4\eta)(1+\eta)\) for \(\eta<3/4\)). The lower middle threshold is therefore below \(1/[2(1+4\eta)]<1/2-\eta=t\); the upper middle threshold is above \(1/2\). Within-group ratios are at most \(1+\omega\), so their lower neither threshold is at least \(1/[2(1+\omega)]>1/2-b\). All neither dots are strictly below it. Dot one gives both when the ratio is less than two. The full ratio is at most \((1+8\eta)^{q+k-1}(1+\omega)\to1\) as \(\eta\to0\). This proves strict physical realizations in every positive radius window, including critical codes.

The lower bound then forces the overall minimum dimension exactly as stated.

## Concrete critical code and distinct quantifier

For \(q=1,k=1,m_1=9\), take the following unit code in dimension three. At azimuths \(0,120,240\) degrees place upper and lower triangles with radial coordinate \(2/3\), heights \(\pm\sqrt5/3\). Put an equatorial triangle at azimuths \(60,180,300\) degrees. Every pair dot is at most \(1/3\): within either elevated triangle it equals \(1/3\); elevated-to-equator dots are \(1/3\) or \(-2/3\); between the elevated triangles same azimuth gives \(-1/9\) and different azimuth gives \(-7/9\); within the equator it equals \(-1/2\). In planar dimension two, nine unit directions have two at circular separation at most \(2\pi/9<\pi/3\), hence dot \(>1/2\). Thus \(d_9(1/3)=3\), and the strict free-radius table has limiting minimum dimension four, not five. The classical equality \(a_3(9)=1/3\) follows from Schütte and van der Waerden, *Auf welcher Kugel haben 5, 6, 7, 8 oder 9 Punkte mit Mindestabstand Eins Platz?*, Math. Ann. 123 (1951), 96–124 ([bibliographic source](https://geodesic.mathdoc.fr/item/MAN_1951__123_160237/)); it is not needed for the strict dimension-four conclusion, only to identify this as a true critical equality rather than merely a code with dots at the threshold.

The theorem does not imply the same exact minimum for every prescribed set or ordering of radii. The near-equal fixed-radius matching and one-neither-clique bounds remain separate. Nor is it a new claim about general graph sphericity or arbitrary directed embeddings: the shared physical source comparison and radius bands are essential.

## Exact controls

The companion standalone Node replay constructs all D0 and Di upper candidates for 436 group/radius cases, totaling 1,552 exact rational direction Gram matrices. It independently performs PSD elimination and exact rank checks, and evaluates 277,808 literal physical ordered signs (3,924 both, 58,640 neither, 215,244 middle). The largest labeled case has 25 sites. It includes rational pentagon codes and the exact 9-site critical-code Gram, with positive radius increments as small as 10^-9. The code minima used in this finite bank are elementary: size two fits dimension one; sizes three/four require dimension two; for five/six with M>=2, planar spacing (maximum dot at least cos(2π/m)>1/4) forces dimension three, attained by orthoplex subsets; size five with M=1 fits a rational near-pentagon; sizes seven through nine with M=1 are covered by subsets of the explicit 9-code, and cannot fit in dimension two by circular spacing. These checks verify the exact constructions and code rank, not compactness of the universal lower proof; the latter is supplied above.

