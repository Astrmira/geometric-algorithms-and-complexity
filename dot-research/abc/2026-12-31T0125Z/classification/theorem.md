# C4 complete shape-palette classification on every real conic carrier

This completes the geometric generalization of the previous positive hyperbola and fixed oval results. Consider any fixed nondegenerate real conic carrier (ellipse, parabola or hyperbola, including both hyperbola branches) and a finite stock P on it. Query ellipses have fixed coordinate axes, variable coefficient r>0:
    r(x-h)^2+(y-v)^2<W, W>0.
The minimum complete trace palette is the smallest set of coefficients that realizes all desired Boolean traces obtainable within the allowed shape set. It is not a point-hitting net.

**Classification.** For every fixed carrier, every realized trace consists of at most two consecutive blocks in its natural linear, cyclic, or separate-branch order. Its legal shape-coefficient set is either the entire positive line (single block, empty trace), empty, or one open interval (two blocks). Thus quota-filtered complete-palette minimization over an allowed coefficient interval is exactly interval piercing, with equal-size packing certificate, in O(n^4 log n) arithmetic. Axis-aligned parabolas and axis-aligned hyperbolas have one common complete palette for all r; axis-aligned ellipses need at most two ratios, and two can be necessary. In sharp contrast, for **every non-axis-aligned conic** and every allowed r interval J of nonempty interior, the worst-case complete-palette size is Theta(n^4), including when only traces of fixed positive heavy density eta<1 are required. This lower bound uses an arbitrarily narrow part of J and one smooth conic branch or arc. Rational parameterizations permit polynomial-bit rational stock. The previous fixed rational oval and rectangular hyperbola examples, and the explicit rotated parabola below, use O(log n+log(2+1/w)) bits even when aspect width is w near circles.

## 1. Parabola: the sum of four root positions

Any nondegenerate parabola can be written X(t)=o+p t^2+q t, t in R, det(p,q)!=0. Translate o to zero. Restrict an ellipse residual to it:
    f(t)=A(r)t^4+B(r)t^3+C t^2+D t+E,
    A(r)=r p_x^2+p_y^2>0,
    B(r)=2(r p_x q_x+p_y q_y).
At fixed r the lower coefficients C,D,E are unconstrained by shape: the linear x,y translation terms span arbitrary t^2,t coefficients, and W adjusts the constant. A desired strictly negative stock value enforces W>0 in the completed-square physical ellipse. Hence the mathematical polynomial and physical sign descriptions agree.

The quartic has positive leading coefficient, so at most two separate negative blocks occur (including the standard zero-multiplicity argument for strict stock traces). For two separated blocks, four real distinct roots must each lie in a corresponding consecutive stock gap. Exterior gaps use minus/plus infinity, and positivity in both far tails forces an exterior root for an endpoint block. If the four root gaps are (l_j,u_j), the exact requirement is
    H(r)=-B(r)/A(r) in (sum l_j, sum u_j).
Necessity is Vieta. Sufficiency follows because independent real choices from four intervals fill their entire open sum interval. Taking their product polynomial with positive leading A(r) matches both top coefficients and realizes the signs. The inequalities become two strict affine inequalities after multiplying by positive A(r), so there is a single open interval in r, possibly empty. For rational stock and rational permitted r, greedily choose the next rational root in the intersection of its gap with the translated required remaining-sum interval; the last root is the exact remainder.

A single block is universally realizable: choose two real boundary roots l,u, then multiply (t-l)(t-u) by the strictly positive quadratic (t-s)^2+1 where 2s=H(r)-l-u, and scale by A(r). This matches the top coefficients at any r and has exactly the desired signs. Empty trace is trivial.

The scalar H(r) is constant exactly when the parabola's axis p is coordinate aligned. Indeed its derivative has nonzero scalar factor p_x p_y det(p,q)/A(r)^2; det(p,q)!=0. Thus for aligned axes every possible trace remains possible at every positive r; one ratio is enough. For a rotated parabola H strictly varies on positive r.

## 2. Hyperbola, including both real branches: the product of four signed roots

Any nondegenerate hyperbola can be written X(t)=o+p t+q/t, t in R excluding 0, with p,q independent. Translate o to zero and multiply the ellipse residual by t^2:
    f(t)=A(r)t^4+B t^3+C t^2+D t+F(r),
    A(r)=r p_x^2+p_y^2>0,
    F(r)=r q_x^2+q_y^2>0.
The lower coefficients B,D are freely controlled by the linear x,y terms (p,q independent), C by W. The physical complete square is valid as soon as a negative stock point is present.

The polynomial is positive at t=0 and both far tails. On each sign branch, order the stock by |t| (reversing one branch has no effect on block count). The total number of negative blocks across the two branches is at most two, not two independently per branch: every separate nonempty block costs two sign-changing roots, and all four roots exhaust the quartic. For two blocks anywhere across the branches, each of their four roots is constrained to a signed gap. Replace its gap by the positive absolute-value interval (l_j,u_j), with exterior endpoints 0 or infinity. Each block contributes two roots of the same sign, so the total product of their signed roots is positive and equals the absolute product. Thus the exact feasible condition is
    K(r)=F(r)/A(r) in (product l_j, product u_j).
Necessity follows from Vieta and sign changes (including t=0 and far tails). Sufficiency follows by choosing four positive magnitudes in those intervals with required product, restoring the prescribed root signs, and forming A(r) times their four linear factors. Taking logs proves the interval fills exactly. Since A>0, the two inequalities in r are strict affine. Rational root reconstruction greedily divides the required product by a rational value chosen inside its gap and with the remaining product still possible, giving an exact final root.

A single block on either branch is realizable at any r: choose real signed roots l,u of the same sign enclosing it, multiply by the strictly positive quadratic t^2+F(r)/(A(r)lu), then scale by A(r). The leading and constant terms match and the signs on the other branch are positive. Empty trace is trivial. Full stock across both branches is counted as a two-block trace, with exterior gaps allowing all positive K.

K(r) is constant precisely when q_x p_y+q_y p_x=0: the derivative numerator factors as (q_x p_y-q_y p_x)(q_x p_y+q_y p_x), with the first factor nonzero. The implicit equation is
    (q_y x-q_x y)(-p_y x+p_x y)=det(p,q)^2,
whose xy coefficient is exactly q_y p_x+q_x p_y. Therefore the constant-shape case is exactly the coordinate-axis-aligned hyperbola, with palette one. This includes all stock distributions across its branches.

## 3. Ellipse carrier and shared exact optimization

The prior phase-window theorem (c4-ellipse-carrier-phase-window-palette-quartic-theorem.md) treats X(theta)=o+p cos(theta)+q sin(theta). Its four boundary roots impose arg V(r)=sum alpha_i/2 (mod 2pi), V(r)=r v_x+v_y, with v_x,v_y the second-harmonic row vectors. The allowed phase arc has length at most pi, so its exact condition is two strict affine determinant inequalities in r. Each one-block trace is universal by multiplying an appropriate first-harmonic sign polynomial by a strictly positive first-harmonic factor. When the carrier axes are aligned, the two second-harmonic possibilities are opposite phases (critical zero has only single blocks), hence two possible palettes, one each side of the critical. A circular stock of four cardinal points proves two necessary over a domain containing both sides. Otherwise the phase varies strictly along an arc shorter than pi.

Across all three conic types, enumerate at most O(n^4) two-block traces, or filter by any desired depth. A trace contributes its exact feasible open interval in r; retain those meeting the allowed interval J. A greedy point piercing by earliest upper endpoint from the preceding hyperbola min-max theorem produces optimal cardinality, equal to a packing of pairwise disjoint windows, floored at one when any trace is needed. This includes strict open endpoints and degenerate intervals. Rational parameterization data give exact rational interval endpoints: for hyperbola/parabola they are linear comparisons with sums/products of four gap endpoints, and for ellipse the rational half-angle determinant comparisons apply. Complexity O(n^4 log n) rational operations, O(n^4) storage, without searching all query ellipses. For prescribed finite candidate ratios, use the same ordered-set interval piercing.

## 4. Every nonaligned conic and every open shape interval has quartic mandatory sampling

Use m ordered two-point clusters with integer power-Sidon labels
    L_j=j+M j^2+M^2 j^3+M^3 j^4, M=8m^4+1.
Their unordered distinct four-sums are injective by no-carry digit extraction and Newton identities. For every quadruple a<b<c<d the trace takes negative blocks between the inner gaps of clusters a,b and c,d, so exactly four roots are forced into those gaps and the trace size is 2[(b-a)+(d-c)]. There are binom(m,4) such traces. Choose t_j=t0+epsilon L_j and cluster stock parameters t_j +/- tau, tau=epsilon/1000, taking epsilon sufficiently small.

* Rotated parabola: H(J) contains a nonempty open interval, since H is strictly varying. Choose t0 with 4t0 in its interior, then epsilon so all sums/gap endpoints remain in it. The mandatory sum windows each have center 4t0+epsilon sum L_j and half-width 4tau. They are pairwise disjoint. By the exact root interval criterion every selected trace is physically realizable inside J, yet no ratio in the entire positive line serves two. For rational p,q and fixed J, choose rational t0,epsilon and tau, with epsilon an appropriately small rational multiple of 1/L_m^2. Thus stock uses O_{carrier,J}(log n) bits.

* Rotated hyperbola: K(J) contains a nonempty positive open interval. Choose t0>0 with t0^4 in its interior and use the positive branch. Center products have expansion t0^4+t0^3 epsilon sum L_j+O_{t0}(epsilon^2 L_m^2); endpoint products change by O_{t0}(tau). In particular if epsilon L_m<=t0/100, the derivative of a four-factor product under simultaneous shifts is at most 4*(1.02 t0)^3, so the half-window width is <5 t0^3 tau. Choose epsilon tiny relative to t0/L_m^2 to keep the residual smaller than .01 t0^3 epsilon, ensuring disjoint windows. Again choose rational data for a rational parameterization and fixed J.

* Rotated ellipse: arg V(J) contains a nonempty open arc shorter than pi. Shift the carrier's parameter origin theta0 so that phase 2theta0 falls in its interior (integer lifts permitted), leaving a small positive relative phase interval. For rational basis and fixed J choose a nearby rational circle unit origin within this open condition. Use positive half-angle parameters t_j=epsilon L_j and t_j +/- tau. The mandatory phases in the shifted basis are sums of four arctan(t), with center separation epsilon-O(epsilon^3 L_m^3) and half-width <=4tau. For epsilon small enough, intervals are pairwise disjoint and lie within the allowed image. Rational stock and physical witnesses are obtained exactly as in the previous oval result.

These arguments produce Omega(n^4) mandatory ratios on each fixed nonaligned conic, throughout any fixed nontrivial allowed interval of positive r, matching the general upper bound. For any fixed eta<1, restricting the four cluster indices to small windows near the beginning, two middle sides, and end makes all selected traces >=eta*n, still with Omega_eta(n^4) choices. Odd stock size is handled by one exterior point without changing the four mandatory internal gaps.

## 5. Explicit near-circle rotated parabola, added exact controls

Set p=(1,1),q=(1,-1). Then H(r)=2(1-r)/(1+r); a positive root sum S forces r=(2-S)/(2+S). Use t0=0, epsilon=w/(10^6 L_m^2), tau=epsilon/1000, 0<w<=1 dyadic. All mandatory sums are tiny positive, so r<1 and aspect sqrt((2+S)/(2-S))<1+w. Four roots at cluster centers are rational and produce the physical witness by the exact parabola criterion. The stock is (t^2+t,t^2-t), using O(log n+log(2+1/w)) bits. Four-sum windows are disjoint by construction. This matches the existing explicit narrow-width rational hyperbola and rotated ellipse examples.

Independent replay verifies all 64 trace masks on 24 six-point rational stocks (12 parabolas, 12 hyperbolas including both branches) with aligned and nonaligned parameterizations. At three coefficients it compares the root-window criterion to Fourier-Motzkin feasibility of the strict physical inequalities. At each nonempty window it constructs rational four roots or a one-block positive quadratic, completes the square, and checks every stock sign. The separate rotated-parabola Sidon suite uses 8 stocks up to n=32, widths 1/8 and 1/65536, all mandatory sum windows and physical signs. All arithmetic is exact Fraction. The prior oval replay covers the ellipse case.

## 6. Scope: not a lower bound on strong point-hitting nets

Every conic has at most two ordered blocks per query trace (two cyclic intervals or two across branches). Hence simply sampling regularly in each relevant stock order gives strong point-hitting epsilon-net size O(1/epsilon): a trace of size >=epsilon*n contains at least one block of size >=epsilon*n/2. Use spacing floor(epsilon*n/2) with endpoint/cyclic corrections, or all points when this spacing is zero. Thus the quartic complete shape palette obstruction is fundamentally different from strong net complexity. The theorem does not assert any larger hitting lower bound or close the general two-dimensional zero-margin C4 problem.
