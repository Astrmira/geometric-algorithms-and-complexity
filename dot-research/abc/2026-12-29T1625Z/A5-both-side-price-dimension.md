# A5 | Prescribing target-side prices changes dimension fundamentally: exact compatibility and linear lower family

Followup to A5-prescribed-source-price-dimension. In main `19-incidence.tex` R19I, incidence-only dimension is determined by signrank of augmented table, and our candidate-only price theorem costs at most one real dimension. Here prescribe distances to source of **both** designated candidate and designated target labels. Extra geometric conditions are genuinely different: target-side radii can force dimension growing linearly even for a two-dimensional incidence-only table. This remains a finite designated candidate-target first-step problem, not an optimization/global-navigation or complexity-class claim.

Source at 0, candidate length r_i>0, target length s_j>0, all labels distinct (candidate and target lists disjoint). Write q_i=r_i u_i, t_j=s_j w_j with directions u_i,w_j unit. The strict desired sign is
\[
||q_i-t_j||<||t_j||\quad\Longleftrightarrow\quad
u_i\cdot w_j>\theta_{ij}:=r_i/(2s_j).
\]
A positive entry necessarily has theta<1. Is there any other feasibility obstruction independent of dimension?

## Theorem 1: exactly the individual radius incompatibilities, with explicit finite-dimensional construction

For any finite sign table and prescribed positive real candidate/target radii, a realization in some Euclidean dimension exists **if and only if** every required positive pair satisfies r_i<2s_j. All negatives can be made strict (including equality radius r_i=2s_j). If d_0 is the incidence-only dimension, one can realize in dimension at most
\[
d_0+\min\{\#\text{distinct candidate radii},\#\text{distinct target radii}\}+2.
\]
More precisely d_0+rank(K)+2, for the shifted exponential cross-kernel K specified in proof; if all pairwise radius comparisons are feasible (max r_i<2 min s_j), K has rank one and bound becomes d_0+3. Exact rational realization at this upper dimension exists for prescribed positive rational squared prices (dimension at least four by padding if needed).

### Proof: baseline dot products strictly inside the unit ball

Let a_i=r_i/2 and b_j=s_j so theta=a_i/b_j. Choose c>1 such that c² a_i<b_j for **every** pair with a_i<b_j (finite strict inequalities, possible by c sufficiently close to one). If no such pairs choose any c>1. Set positive levels x_i=c a_i, y_j=b_j/c. There are unit vectors g(x) in a finite Euclidean space, one for each distinct level, with
\[
g(x)\cdot g(y)=\frac{\min(x,y)}{\max(x,y)}.
\]
Explicit construction: sort distinct levels l_1<...<l_L, take g(l_1)=e_1 and recursively g(l_k)=(l_(k-1)/l_k)g(l_(k-1))+sqrt(1-(l_(k-1)/l_k)^2)e_k. Each new orthogonal coordinate gives exactly unit norm, and any earlier inner product telescopes. This is the usual exponential kernel in log-coordinate, no probabilistic construction or hidden model needed.

Define baseline \(U_i=g(x_i)/c, W_j=g(y_j)/c\), with norms 1/c<1. Its cross dot product K_ij equals theta_ij for feasible pairs a_i<b_j:
\[
c^{-2}\frac{c a_i}{b_j/c}=\theta_{ij}.
\]
For infeasible radius pairs a_i>=b_j, it instead equals 1/(c⁴ theta_ij), harmless as these entries must be negative. The finite strict slack in the baseline norms is crucial; an exactly unit exponential kernel by itself leaves no independent coordinates for realizing prescribed signs.

Start with any incidence-only witness v_i,t_j in dimension d_0 (inversion convention of R19I); positives satisfy v_i·t_j>1, negatives strict <1 after harmless contraction. For sufficiently small delta>0 form partial direction vectors
\[
\begin{aligned}
u'_i&=(\sqrt{1-\delta}\,U_i,\ \sqrt\delta\,a_i v_i),\\
w'_j&=(\sqrt{1-\delta}\,W_j,\ \sqrt\delta\, t_j/b_j).
\end{aligned}
\]
All norms strictly less than one by baseline slack and finiteness. Finish u_i with its positive norm-completing filler in one new dimension and zero in a second, and w_j with zero in the first and its positive filler in the second. Dot product unaffected by fillers. At every feasible radius pair,
\[
u_i\cdot w_j=(1-\delta)\theta_{ij}+\delta\theta_{ij}(v_i\cdot t_j)
=\theta_{ij}+\delta\theta_{ij}(v_i\cdot t_j-1).
\]
Hence signs exactly the requested ones. Infeasible pair theta>=1 is strictly negative: two unit directions have dot<1 since their distinct orthogonal positive filler coordinates forbid equality. Return q_i=r_i u_i and t'_j=s_j w_j. Different radii already distinguish labels; equal radii within a list preserve distinctness through the nonzero scaled witness blocks. Candidate versus target always distinct by filler axes, and origin is separate.

The baseline dimension can be reduced to exactly rank(K) while preserving cross inner products and not increasing norms: project W_j onto the span of U_i, then project U_i onto the span of the projected W_j. The latter span dimension equals rank of the cross matrix because the map z->(U_i·z)_i on the original U span is injective; its image of projected W_j spans columns of K. Both final sets in that span, norm no larger than 1/c. K rows/columns coincide at equal respective radii, so rank bounded by minimum distinct radius counts. If all pairs feasible, K is the rank-one matrix theta. This proves dimension claim.

For rational squared prices use rational density on each positive-radius sphere in ambient dimension >=4 (four-square rational existence plus line retraction from a rational sphere point, previous A5 price note). Final candidate/target positions have prescribed exact radii and strict finite signs, so independently approximate on their respective spheres by rational points without changing table or distinctness. No efficient numerical dimension optimization or general bit bound claimed here; fixed-radius threshold separations may be tiny. The finite examples with rational radii have direct exact controls below.

## Theorem 2: exact separation, d_inc=2 but prescribed-both-price dimension ceil(m/2)

For any m>=3, use m candidates and m targets with identity sign table (only matched pair improves). Incidence-only minimum is 2: all singleton subsets can be realized in plane (e.g. distinct unit-circle candidates, select each separately by a target along its direction with threshold between its own projection and the largest other); a line permits at most two different positive singleton sets (prefix/suffix).

Set L=m⁴, epsilon=1/(2m⁸), prescribe rational positive lengths
\[
r_i=2L^i,\qquad s_i=\frac{L^i}{1-\epsilon},\qquad i=1,\ldots,m.
\]
Thus theta_ij=(1-epsilon)L^(i-j), matched positives feasible. The exact minimum realizing dimension with BOTH lists' lengths is
\[
\boxed{d_{both-price}=\lceil m/2\rceil}.
\]
Same minimum in rational coordinates; all prescribed lengths and squared costs have O(m log m) bits. This linear gap does not conflict with candidate-only additive-one theorem, because target prices also restrict directions.

**Lower bound.** In any realization, matched positives give u_j·w_j>1-epsilon, so ||u_j-w_j||<sqrt(2epsilon)=1/m⁴. For i<j the cross entry is negative, hence u_i·w_j<=theta_ij<=1/L=1/m⁴. Therefore every distinct candidate pair satisfies by symmetry
\[
u_i\cdot u_j\le2/m^4=\gamma.
\]
Let G be their Gram matrix. Diagonal one. Denote by S_+ the sum of positive off-diagonal entries over unordered pairs, and S_- the absolute sum of negatives. Then S_+<=gamma*m(m-1)/2, and from ||sum u_i||²>=0 we have S_-<=m/2+S_+. Since any g_ij in [-1,0] has square <=-g_ij, and positive squared entry <=gamma*g_ij,
\[
\|G\|_F^2\le m+2(S_-+\gamma S_+)\le2m+\gamma(1+\gamma)m(m-1).
\]
The PSD trace/Frobenius Cauchy inequality yields rank(G)>=m/[2+gamma(1+gamma)(m-1)]>m/2-1/2 for m>=3. Integer rank hence >=ceil(m/2), and ambient dimension >=rank.

**Upper bound.** Let d=ceil(m/2), take m distinct directions from the orthoplex ±e_1,...,±e_d, assign each matched candidate and target the same direction u_i=w_i. Dot is one on diagonal and zero or -1 off diagonal; all entries satisfy strict desired inequalities since thresholds positive and matched threshold<1. Candidate and target labels on same direction have different prescribed lengths (r_i/s_i=2(1-epsilon)>1), all other directions distinct; origin separate. Coordinates rational. Exact dimension attained.

We can rescale all radii by a common factor without affecting this example. This does not rely on preserving any extra inter-candidate edge lengths, nor on signrank lower bounds for high-girth tables, and carries no complexity-class implication. It says both-side radial price constraints alone are enough to encode a dimension obstruction.

## Exact independent controls

A5-both-side-price-dimension-replay.js/-data.json. Twenty heterogeneous radius/table banks (rational radii, including infeasible negative and exact-threshold negative entries). Kernel and lift directions first approximated in floating arithmetic only to select directions; then independent rational stereographic retraction (unit direction) yields exact rational candidate and target positions. Exact squared-radius and signed-comparison checks: 550 entries, including 291 radius-impossible negative pairs, 42 exact-threshold negative pairs, 105 feasible negative pairs (rest feasible positives). Distinct labels all checked. This numerical construction is a finite sanity control, not assumed for arbitrary small margins. Orthoplex exact rational families m=3,4,5,8,16,32,64: 5,490 table comparisons and exact arithmetic rank-bound threshold checks, dimension d as proved. Proof covers continuum radii and all finite sign tables; this is a new pure geometric A5 contrast, not a full navigation graph with additional prescribed comparisons.
