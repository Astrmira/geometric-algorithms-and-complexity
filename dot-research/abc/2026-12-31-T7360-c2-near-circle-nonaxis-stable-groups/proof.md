# C2: quantitative near-circle stability through separated carriers and nonzero restricted power

This is a geometric sufficient condition for the approximate-carrier sublogarithmic theorem in c2_full_circle_trace_sublog_nets. It turns its two otherwise abstract assumptions (small cross-carrier intersections and small order-arc Hamming error) into explicit tests on actual three-dimensional circle tubes and actual ball powers. The nonzero restricted-score condition is essential, especially for the thin inverse theorem's circles on their own query spheres.

## 1. A degree-one angular sublevel lemma

For a real trigonometric polynomial
\[
                 f(t)=a+b\cos t+c\sin t,\qquad
                 H(f)=\max\{|a|,\sqrt{b^2+c^2}\},
\tag{1}
\]
take H(f)>0. For any 0<theta<=1, if s>=0 satisfies
\[
                             s/H(f)\le\theta^2/128,            \tag{2}
\]
the subset |f(t)|<=s on the circle is contained in at most two connected arcs, each of angular length at most theta (points are allowed for s=0).

To prove it write f=a+L cos(t-phi). If |a|>2L, then |f|>=|a|-L>H/2 and the indicated set is empty. Otherwise L>=H/2, except for the nonzero constant case just handled. The cosine preimage of an interval of value width <=2s/L has at most two monotone-branch intervals on a full circle. For 0<=u<=v<=pi,
\[
     \cos u-\cos v
       =2\sin((u+v)/2)\sin((v-u)/2)
       \ge 2\sin^2((v-u)/2)
       \ge 2(v-u)^2/\pi^2 .
\]
Thus each preimage branch interval has angular length <=pi sqrt(s/L)<=pi sqrt(2s/H)<theta under (2), also at an extremum where the square-root dependence is necessary. The intervals may be cyclic rather than nonwrapping; a single circular arc is used. No lower bound on derivatives individually is needed.

## 2. Geometric premises on the actual stock

Let k,R=N/k->infinity. Take an arbitrary real stock of N distinct physical labels and a family of actual open-ball traces of exactly k hits. For each row choose a true carrier circle C with center o_C, radius r_C>0 and unit normal n_C, a specified physical stock subset S_C, and a nonnegative tolerance Delta_C. The S_C and Delta_C are fixed for that carrier key across all rows using it. Every p in S_C has Euclidean distance <=Delta_C from C. Fix one nearest projection q_C(p) onto C with any deterministic ties. Its angular order is a cyclic order on the distinct physical labels (ties broken deterministically); labels projecting to the same angular position retain separate identities. The actual row is allowed at most eta k hits outside its designated S_C, where eta=eta_N->0 uniformly. Choose a common 0<theta<=1, also permitted to vary with N. The following explicit additional conditions suffice.

(A) Angular occupancy: for each used carrier C, every angular arc of length <=theta on that C has at most eta k physical labels of S_C whose chosen projections lie in it. This includes point arcs and tied projections. If a carrier has too many tightly clustered projected labels, the condition is intentionally not satisfied.

(B) Cross-carrier separation: for each two distinct carrier keys C,D, in at least one direction C->D or D->C the following test holds. Write q_C(t)=o_C+r_C(u_C cos t+v_C sin t), and define the actual residuals of D restricted to C,
\[
 \begin{aligned}
 P_{CD}(t)&=n_D\cdot(q_C(t)-o_D),\\
 S_{CD}(t)&=\|q_C(t)-o_D\|^2-r_D^2 .
 \end{aligned}                                                 \tag{3}
\]
Both are of the degree-one form (1), since the squared norm of a point on C relative to its own center is constant. Put d=Delta_C+Delta_D. For at least one of these residuals with H>0 require respectively
\[
   \frac{d}{H(P_{CD})}\le\frac{\theta^2}{128}
       \quad\hbox{or}\quad
   \frac{(2r_D+d)d}{H(S_{CD})}\le\frac{\theta^2}{128}.            \tag{4}
\]
No condition on a residual that is identically zero is used. If the carrier circles coincide geometrically, do not regard them as distinct keys satisfying (B); they need one common stock/ordering group or a separate argument. If the circles are distinct, at least one residual in (3) is nonzero, because otherwise C is contained in the intersection of D's plane and D's sphere and thus equals D. Condition (4) requires quantitative rather than just qualitative distinction when the tolerances are positive. It is valid for arbitrarily large ratios of the actual circle radii as long as the displayed test holds.

(C) Restricted true ball power: for each actual ball B of center c_B and radius R_B with its assigned C, consider its true positive-inside squared power on the projected C,
\[
       G_B(t)=R_B^2-\|q_C(t)-c_B\|^2 .                          \tag{5}
\]
This is again of the degree-one form (1). Require H(G_B)>0 and
\[
         \frac{(2R_B+\Delta_C)\Delta_C}{H(G_B)}
                               \le\frac{\theta^2}{128}.        \tag{6}
\]
This is the nonzero restricted-power/scale condition, not merely a Euclidean tube condition. A ball may have projection power dominated by a constant, in which case the lemma gives the correct empty near-zero set. A near-axis ball with very small total restricted score may fail (6); a query sphere containing the carrier exactly has G_B identically zero and always fails it.

Under (A)–(C), the actual trace family's strong transversal is o(R ln R). The hypotheses are on chosen row carrier stocks and actual physical membership; they are more specific than fitting each row by an arbitrary approximate circle.

## 3. Why the geometric tests give the incidence premises

For any p in S_C intersect S_D, let q=q_C(p). Then dist(q,D)<=Delta_C+Delta_D=d, by the triangle inequality and the actual proximity of p to both carriers. Thus
\[
         |P_{CD}(q)|\le d,\qquad
         |S_{CD}(q)|\le (2r_D+d)d .
\]
The first is the distance bound to D's plane; the second follows by comparing q to any nearest point of D on its radius-r_D sphere. Under the applicable direction and residual in (4), the angular sublevel lemma puts all common labels' projections in at most two arcs of length theta on that direction's carrier. By (A),
\[
                                 |S_C\cap S_D|\le2\eta k .     \tag{7}
\]

For a row with ball B and carrier C, test its actual membership on each p in S_C against membership of its nearest q_C(p) under the **same actual ball**. If their strict hit/nonhit signs differ, the radial distances of p and q to c_B are within Delta_C, and R_B lies between them, so
\[
          \big|\|q_C(p)-c_B\|-R_B\big|\le\Delta_C,\quad
          |F_B(q_C(p))|\le(2R_B+\Delta_C)\Delta_C .
\tag{8}
\]
This also holds for exact boundary equalities. By (6) and the angular lemma all such projection-mismatch labels lie in at most two arcs of width theta. Condition (A) bounds their number by 2 eta k. Let T_I be the label set of S_C whose projections are in the true open ball. Since G_B is affine trigonometric, its positive set is an empty, full or contiguous circular arc, so T_I is a single contiguous arc in the fixed induced label order (ties sharing one projected position have identical sign). Taking the out-of-carrier hits into account,
\[
                              |I\triangle T_I|\le3\eta k .
\tag{9}
\]
In particular |T_I|>=k-3eta k. For large N use the common integer k'=floor((1-4eta)k), positive and (1-o(1))k. Replace T_I by any contiguous subarc A_I of its induced order of length exactly k' (the empty case is excluded by the size bound). Removing at most |T_I|-k'<=7eta k+1 labels gives
\[
                             |I\triangle A_I|\le10\eta k+1=o(k).
\tag{10}
\]
These intended arcs have a common length k' asymptotic to k, even though the original actual true traces all have size k. No new actual query is asserted to realize the modified intended arc; actual incidence comparisons always use I.

## 4. Finish by the approximate-arc incidence and net argument

Use the representative start-selection and constant coloring of c2_full_circle_trace_sublog_nets on the intended cyclic arcs A_I, at their common length k'. Retain the corresponding actual ball rows I as representatives. Each actual original row overlaps its assigned actual representative in at least k'/2-o(k)>=k/4 for large N, using (10). Within any one global color, intended arcs on the same carrier are disjoint, so the actual representatives intersect in o(k) physical labels by (10); distinct carrier projections have underlying physical stock intersection o(k) by (7), and the actual extra labels in (10) add only o(k). Thus actual same-color overlaps are o(k), independent of the comparison exponent eps.

The precision-free R-exponent relative incidence theorem bounds the total number of selected actual representatives by O_eps(R^{1+eps}) for every fixed eps, once eta is sufficiently small and k sufficiently large. As in the approximate theorem, every unselected actual row intersects its representative in at least k/4 actual labels. Independently sample physical labels at p=min(1,c ln R/k). If p=1 the entire stock is within this budget. Otherwise for each representative stock A (size exactly k), the sampled restriction is a generic relative 1/4 epsilon-net for actual ball traces except with probability poly(ln R) exp(-c_1 p k) by the finite without-replacement relative sampling bound and binomial size conditioning proved in the earlier packet. Repair a failed representative by a constant-size generic relative 1/4 net on its actual physical labels. For eps<c_1 c/2 the expected repair sum is o(R), leaving cR ln R+o(R) expected cost. Let c be arbitrarily small to obtain o(R ln R).

The statement intentionally keeps exact-size original rows; it does not claim arbitrary shrinking would preserve (A)–(C) for a heavy row at its new query parameters.

## 5. Actual scope and limiting obstacles

The two residual tests (3) and (5) are actual sphere/plane/ball polynomials, not approximate angle-score replacements. The square-root tolerance is unavoidable near tangencies of a degree-one trigonometric test. Conditions (4) and (6) quantify the pair-circle and query-axis degeneracies that must be controlled before the exact circular argument can be transferred to near carriers.

In particular two circles can be distinct but nearly concentric/coincident with a thick shared stock, violating (4) even if the geometric absolute tolerances are very small. Also alternating small inward/outward perturbations of points on a query sphere yield arbitrary large sign mismatch from a carrier on that sphere, because (5) is identically zero there. Thus our thin actual-circle inverse theorem does not by itself provide these premises for an unrestricted expensive family. Establishing a useful structural decomposition that either achieves (A)–(C) or gives a separate cheap net for those degenerate/clustered cases is the remaining challenge. No unrestricted C2 strong-net or C1 all-scale result is inferred here.


The exact rational replay has 485 genuinely radially/normal-perturbed physical labels assigned to four true circles, with nearest projections verified by exact positive radial decomposition. Six distinct-carrier separation checks exercise both plane and sphere residual branches and all real shared tube labels. It verifies 222 angular sublevel run tests and 220 short-arc chord comparisons. For 216 actual ball tests it checks 26,352 physical/projected power-sign pairs, including 216 projected exact-boundary cases and all 108 genuine mismatch labels, which satisfy the intended narrow residual predicate. Two explicit physical adverse cases show the hypotheses are substantial: a true sphere on its own carrier has identically zero projected power but 61 genuine inward-perturbed hits, and 122 physical labels simultaneously lie in two near-concentric distinct carrier tubes for which the coefficient separation test fails. No noisy geometric membership or numerical asymptotic inference is substituted for the proof.
