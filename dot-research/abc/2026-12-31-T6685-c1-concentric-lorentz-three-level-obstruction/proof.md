# C1: three-level concentric Lorentz lifting obstruction for separated horizontal endpoint factors

## 1. Exact model and theorem
Consider the desired dual dyadic rectangle table: labels are pairs (H,V) of horizontal/vertical dyadic intervals at complementary levels, and a query (a,t) must hit exactly those labels with a in H and t in V. This section excludes a specific potentially useful rank-five Lorentz realization mechanism even with arbitrary cross-angle assignments, not arbitrary signs or arbitrary 3D ball realizations.

Assume label coefficient rows are of the form
\[
     (1,U(H),V(H),z(H,V)),\qquad z(H,V)\in\mathbb R^2,
\]
with positive horizontal factors U(H),V(H) depending only on the two horizontal endpoints. The first coordinate is a common normalization. Assume these rows satisfy the exact common Lorentz quadric
\[
       U(H)V(H)-\|z(H,V)\|^2=K,\qquad K\ge0 .
\]
For K>0 this homogeneous quadric has the nonsingular Lorentz signature of a parabolic/inscribed four-dimensional lift. For K=0 the statement below remains an algebraic restriction but the homogeneous form is degenerate. Within each fixed horizontal interval H the vertical vectors can be placed at **arbitrary** distinct angles independently of every other H; neither a common angular code nor a common effective vertical threshold is assumed. Their common radius R(H)=sqrt(U(H)V(H)-K) must be positive whenever that group has multiple distinguishable labels. Any real affine test on the four data coordinates is allowed.

Fix one horizontal query address a for which three successively nested horizontal intervals H_1 subset H_2 subset H_3 share their left endpoint (e.g. the leftmost dyadic leaf). Let
\[
 U(H_i)=U>0,\quad V(H_1)/V(H_2)\ge Q,\quad V(H_2)/V(H_3)\ge Q
\]
with Q>1. Each of these three vertical levels is a partition of the same vertical query leaves into m_i equal nonempty parts. Suppose all m_i>6M for an integer M>=3 satisfying
\[
 \boxed{\quad \cos(\pi/M)>\frac{2}{\sqrt Q+1/\sqrt Q}.\quad}
\tag{1}
\]
Then no choice of real affine halfspace for every query (this a,t) can realize even the requests to select the one appropriate vertical label and exclude all other vertical labels in each of these three horizontal groups.

For example Q=4 and M=6 suffice (cos(pi/6)=sqrt(3)/2>4/5), so three groups with at least 64 vertical labels each already contradict the model. More generally any fixed Q>1 is excluded at sufficiently large vertical level counts. In the dyadic endpoint-exponential rank encoding, factors on different right endpoints have ratios >=Q by construction, so the model fails at three sufficiently large complementary levels with the leftmost horizontal query. No assumption of positive halfspace coefficient signs is needed.

This strengthens the simpler two-circle common-threshold obstruction: the three effective thresholds here **may vary with level according to all horizontal terms of the affine test**, and the vertical angles may even depend on horizontal interval identity. The result does not cover nonlinear endpoint mixtures, a factor U or V depending jointly on the vertical label, different projected circle centers after a different quadric coordinate choice, or general sign realizations on the Lorentz quadric. It is not an impossibility for the full three-dimensional problem.

## 2. A geometric isolation lemma for circle labels
Let m distinct labels lie on one circle radius R>0. For each label let g_-,g_+ be the two consecutive angular gaps before/after it in circular order. Their sum is the angular extent of the arc bounded by its two adjacent labels and passing through it. The sum of all these adjacent-gap sums over the m labels is 4pi. Thus at most 2M labels can have g_-+g_+ >=2pi/M.

A linear halfspace restricted to this circle can be written n·z>T with n unit (the weak convention works identically up to endpoints). If it selects just one specified label, and that label has adjacent-gap sum strictly below 2pi/M, then its selected arc has length strictly below 2pi/M. Indeed any connected open or closed circular arc containing this label but no other label lies inside the arc between its neighbors, with endpoint equality allowed in the length estimate. Degenerate cases selecting the full circle or no label cannot isolate one of m>2; a tangent closed halfspace can isolate a single label at T=R.

Therefore the normalized threshold of any such isolation satisfies
\[
      T/R > \mu:=\cos(\pi/M),
      \qquad T/R\le1
\]
(the upper inequality is strict for open membership). This uses the actual geometric circle; no order approximation. In particular even if a circle is highly nonuniformly populated or rotated, all but at most 2M labels require a threshold close to their own radius for isolated selection.

## 3. One common leaf and the variable effective thresholds
For a fixed horizontal a and a uniform vertical query leaf t, the required vertical label in each of the three horizontal groups is uniform among that group's m_i labels, because its vertical level is an equal partition of the leaves. The angular assignments of individual vertical labels can be arbitrary and unrelated between groups. The probability that its required label has adjacent-gap sum >=2pi/M is at most 2M/m_i. Since m_i>6M for all three, the union of bad events has probability <1. Thus one actual vertical query address t has a required small-gap label simultaneously in all three groups.

Let its proposed affine test be written n'·z > c+alpha U(H)+beta V(H). This is possible for any real affine test by moving the scalar/horizontal terms to the right and orienting its normal; coefficients alpha,beta can be arbitrary real numbers. The vector n' cannot vanish since within a group all horizontal terms are constant and it must distinguish multiple vertical labels. Divide by ||n'||, absorb c and alpha U into c', and get the unit-normal effective thresholds
\[
    T_i=c'+b V(H_i).
\tag{2}
\]
Thus the threshold need not be common. All three radii are R_i=sqrt(U V(H_i)-K)>0. The isolation lemma says for the selected vertical query
\[
   \mu R_i<T_i\le R_i,\quad i=1,2,3.
\tag{3}
\]
The case of a weak tangent isolated hit is covered by the weak upper inequality.

Because U>0, formula (2) makes T_i an affine function of the **squared radius** R_i² (since V(H_i)=(R_i²+K)/U). Thus, as R_1>R_2>R_3, its middle value is exactly the linear interpolation of its two endpoint values:
\[
   T_2=\theta T_1+(1-\theta)T_3,\quad
       \theta=\frac{R_2^2-R_3^2}{R_1^2-R_3^2}\in(0,1).
\]
Using the upper bounds in (3) gives the exact chord restriction
\[
 \frac{T_2}{R_2}\le
 \frac{\theta R_1+(1-\theta)R_3}{R_2}
 =\frac{R_2^2+R_1R_3}{R_2(R_1+R_3)} .
\tag{4}
\]
The central numerator identity follows by multiplying out (R_1²-R_3²)=(R_1-R_3)(R_1+R_3). This expresses the strict concavity of the radius as a function of squared radius, with an explicit sharp ratio.

## 4. Multiplicative separation makes the chord gap fatal
Since K>=0 and the V ratios are >=Q,
\[
 R_1^2 \ge Q R_2^2,\qquad R_2^2\ge Q R_3^2.
\]
(The difference of the two sides is (Q-1)K plus the nonnegative product surplus.) Write a=R_1/R_2>=sqrt Q and b=R_3/R_2<=1/sqrt Q. The ratio on the right of (4) is
\[
   f(a,b)=(1+ab)/(a+b).
\]
It is decreasing in a for b<1, and increasing in b for a>1, because its partial derivatives have numerators b²-1 and a²-1 respectively. Its maximum over the indicated domain is therefore exactly
\[
  f(\sqrt Q,1/\sqrt Q)=2/(\sqrt Q+1/\sqrt Q).
\]
Together with (1) this contradicts T_2/R_2>mu from (3). No assumption about alpha or beta signs, and no equality of T_i, was used. The obstruction is strict even for closed range membership. K>0 only makes the squared radius gaps larger; for K=0 with both ratios exactly Q the analytic chord bound is attained as an equality of the radius endpoints, showing the numerical constant in this interpolation step is sharp.

The theorem's key common-left-endpoint hypothesis is essential to make the entire horizontal contribution affine in R_i². A query whose nested horizontal intervals alternate which endpoint stays fixed need not satisfy this three-level relation. A full dyadic table, however, has the leftmost query and as many successive common-left-endpoint intervals as its depth permits, so any such separated endpoint-Lorentz template with large complementary vertical levels fails for one actual query. Conversely dropping the horizontal factor hypothesis, or permitting nonseparated rank coordinate functions coupled to the vertical labels, escapes the argument and remains a possible construction direction.

This particular obstruction arose from trying to add an independent clone cutoff to the actual unit-ball level guard realization. It connects the Lorentz signature constraint to the elementary concavity of square root and to uniform dyadic leaf incidence. Unlike numerical power-rank comparison, it excludes the stated **sign realization**, not just exact values of a desired power table. It does not treat arbitrary rank-five factorizations or general free ball traces.

## 5. Exact controls
The companion check.js uses true rational points on circles of three radii R_1=4,R_2=2,R_3=1 with 64,128,256 distinguishable vertical labels. Each circle's angular order is checked with exact rational orientations; it counts labels with adjacent-gap extent at least pi/3 using exact cross signs and dot threshold 1/2. The dyadic leaf enumeration finds many leaves with small adjacent gaps in all three groups despite independently permuted circle assignments. Q=4,M=6 means mu=sqrt(3)/2>4/5. Exact rational threshold interpolation and chord tests for many other radii and nonnegative K verify (4) and the 4/5 bound, including the sharp K=0 radius-ratio case. No numerical angular estimate is used to establish the selected small-gap labels.
