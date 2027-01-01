# C4: densely recurrent smooth contact, cubic universality, and continuously tunable escape

## Scope and statement

This is a sufficient geometric criterion for a *fixed* smooth carrier to realize every finite strict cubic point-under-graph comparison table by actual ordinary axis-aligned ellipses. It is not a necessary-and-sufficient characterization of arbitrary smooth carriers. It strengthens the earlier specially glued carrier constructions (monograph 38jz and the parabolic-escape packet) by removing the need to encode the tables into bumps. In particular, one elementary analytic-on-the-punctured-interval flat oscillation works for every table. The elliptic and parabolic versions have a continuous prescribed-bucket tuning property.

For a continuous real function F on [0,t_*], call it **densely sign recurrent at zero** if there are windows [u_m,u_m+h_m] with u_m≥0, h_m>0, u_m+h_m→0, such that for each z∈(0,1) the two distances

    inf{|t-u_m-h_m z|/h_m : u_m≤t≤u_m+h_m, F(t)>0},
    inf{|t-u_m-h_m z|/h_m : u_m≤t≤u_m+h_m, F(t)<0}

both tend to zero. An empty infimum is infinity. No lower amplitude bound is part of this condition.

Let F be C∞, flat at zero, and densely sign recurrent. Consider the following two fixed arcs, on a sufficiently short positive initial interval:

    elliptic:  (X(t),Y(t)+F(t)),
    X(t)=(1+2t−t²)/(1+t²),  Y(t)=(1−2t−t²)/(1+t²);

    parabolic: (1+t,−(1+t)²+F(t)).

Both are strictly concave decreasing graph arcs with nowhere vanishing curvature there. Then:

**E.** Every finite strict cubic comparison table is realized on *each* positive initial subarc of the elliptic carrier, by ellipses with parameters arbitrarily close to the reference circle of radius √2 at the origin; all ellipses contain the origin. In particular any ratio bucket with 1 in its interior permits the realization. Diagonal coordinate stretching gives this statement for every fixed reference ratio.

**P.** Every finite strict cubic comparison table is realized on *each* positive initial subarc of the parabolic carrier by true axis-parallel ellipses with a/b arbitrarily small, both axes tending to infinity, and b/a²→2. All contain (1,−2). This is a genuine parabolic escape, not realization by a degenerate query.

**Continuous bucket tuning.** Fix a table, an initial subarc and 0<ε<1/4.

* For the elliptic carrier there is δ>0 such that for every r with 0<|r−1|<δ the table has a realization with all axis ratios within |a/b−r|<ε|r−1|. All shapes can lie in any specified neighborhood of the reference circle by further decreasing δ.
* For the parabolic carrier there is δ>0 such that for every 0<r<δ the table has a realization with |a/b−r|<ε r. The escape conditions and common interior anchor above are preserved. Thus the relative span of the bucket can be made arbitrarily small, at every sufficiently small center, not merely a selected sequence of centers.

This does not prescribe exact individual ratios from a discrete list.

For every fixed q>0, an explicit example is

    F(t)=exp(−1/t²) sin(t^(−q))   (t>0),   F(t)=0  (t≤0).

It is real analytic on (0,t_*). In the parabolic example the fixed arc has no infinite-order contact with any genuine axis-parallel ellipse anywhere on [0,t_*], nor with any horizontal-opening parabola; only the reference vertical parabola has the contact at zero. On every positive compact subinterval all intersections with the normalized family of axis-aligned conics have a uniform finite count (by analytic finite-dimensional zero bounds, since no nonzero polynomial in that family vanishes identically). Thus nonlinearity can accumulate at a single smooth nonanalytic endpoint without any true elliptic contact.

## 1. Sampling lemma: amplitude is completely free below a positive threshold

A finite strict cubic table consists of rows (x_i,y_i), columns p_j of degree at most three, and the signs of y_i−p_j(x_i), none zero. By an affine horizontal rescaling and sufficiently small independent horizontal perturbations assume all x_i are distinct in (0,1). The finite minimum absolute margin is positive. Adding any common cubic q_0(x) to every p_j and its value q_0(x_i) to each y_i preserves all signs.

Choose a number η>0 so that the neighborhoods |z−x_i|<η are disjoint, inside (0,1), and perturbing a row's horizontal coordinate by η changes its evaluation by less than a chosen small fraction of the margin. The recurrence condition says that in each such neighborhood on all sufficiently late windows there are both a positive and a negative value of F. For a chosen window take one witnessing t_i^+,t_i^− in each neighborhood. There is a number A_*>0 such that for every 0<A≤A_* each A y_i lies strictly between F(t_i^−) and F(t_i^+): choose A_* smaller than the minimum witness magnitude divided by 1+max_i |y_i|. Continuity and the intermediate value theorem give a row parameter t_i(A) between the two witnesses with F(t_i(A))=A y_i. Write z_i(A)=(t_i(A)−u)/h; then |z_i(A)−x_i|<η, uniformly for all such A. The parameters are distinct.

We can therefore make A as small as desired *at one fixed window*, independently of the horizontal pattern. This is the reason no amplitude-versus-frequency quantitative assumption is needed. In particular require A≤h^4 whenever useful.

## 2. Elliptic carrier: four Taylor coordinates with a uniform inverse

The unperturbed carrier satisfies X²+Y²−2=0. The four analytic functions

    B=(X², X, Y, 1)

have an invertible third-order Taylor jet matrix at t=0. Indeed their coefficient columns through degree three are

    X²=(1,4,0,−12), X=(1,2,−2,−2),
    Y=(1,−2,−2,2), 1=(1,0,0,0).

The determinant is nonzero. Hence the jet matrix at u has a uniformly bounded inverse for all sufficiently small u. For a column p_j(z)=sum_{k=0}^3 p_{jk} z^k, choose coefficients c_j=(c_{j0},...,c_{j3}) such that the third-order Taylor polynomial at t=u of c_j·B(t) is

    −2Y(u) p_j((t−u)/h).

They exist uniquely. For our fixed table, |c_j|≤C h^(−3). On the whole window Taylor's remainder and bounded analytic fourth derivatives give

    c_j·B(t) = −2Y(u) p_j((t−u)/h)+O(h) .

The constant is uniform in u and h for the fixed table. For 0<A≤min(A_*,h^4), use the actual polynomial

    Q_j(x,y)=x²+y²−2+A[c_{j0}x²+c_{j1}x+c_{j2}y+c_{j3}].

Its two quadratic coefficients are 1+A c_{j0}>0 and 1. It is negative at the origin for sufficiently small h. Thus {Q_j<0} is the interior of a true axis-aligned ellipse. Its parameters tend to those of the reference circle as h→0.

On the chosen rows evaluate y=Y(t_i)+A y_i and x=X(t_i). Dividing by A exactly gives

    Q_j/A = 2Y(t_i)y_i + A y_i² + c_j·B(t_i)+A c_{j2} y_i.

Since Y(u)→1 and Y(t_i)−Y(u)=O(h), this equals

    2Y(u)[y_i−p_j(z_i(A))]+O(h).

The error bound is uniform for 0<A≤min(A_*,h^4) and the fixed table. First choose η small for the strict margins, then choose the window sufficiently late. Every sign holds simultaneously. Since F is flat, the first and second derivatives of the carrier at zero are the reference derivatives; X'(0)=2, Y'(0)=−2 and determinant X'Y''−X''Y'=−16. Strict monotonicity and curvature follow on a sufficiently short interval by continuity. The ratio is exactly a/b=(1+A c_{j0})^(−1/2). These prove E.

For the bucket tuning, inspect the leading Taylor-coordinate coefficient. As u,h→0,

    h³ c_{j0} → p_{j3}/4.

Indeed the rescaled target jet tends to (0,0,0,−2 p_{j3}); solving the displayed matrix, zero first/second derivative imply c_1=−c_0 and c_2=c_0, and cubic derivative coefficient is −8c_0. The limit follows by continuity of the inverse. This remains true after replacing all columns by p_j+K z³ for a fixed signed K (and all row ordinates by y_i+K x_i³). Choose K of sufficiently large magnitude relative to all original leading coefficients, independently for either sign, so the limiting c_{j0} are all of that sign and nearly equal relative to K. On a sufficiently late fixed window, writing c_*=K/(4h³), one has |c_{j0}/c_*−1|<ε/4 for every j, all margins hold, and the previous upper restriction A≤A_0=min(A_*,h^4) remains positive.

For any r close enough to 1 on the side where r^(−2)−1 has the sign of K, choose

    A=(r^(−2)−1)/c_*.

It is positive and tends to zero, so it satisfies A≤A_0. The ratios are (1+(r^(−2)−1)c_{j0}/c_*)^(−1/2). By the mean value theorem for f(v)=(1+v)^(−1/2), for |v| sufficiently small the ratio of the largest to smallest derivative magnitude on the involved interval is <2. Thus their distances from r are <(ε/2)|r−1|. This is the claimed tuning. Use the other sign construction on the other side, then take the smaller allowed δ. No approximate or freely varied individual axis ratio has been inserted into the table: it is computed from this actual Q.

## 3. Parabolic carrier: true positive ellipse coefficient and escape tuning

Now write X(t)=1+t, Y(t)=−(1+t)², so X²+Y=0. The four analytic functions

    B=(Y², X, Y, 1)

have an invertible third-order jet matrix at every small u: the first function is (1+t)^4 with cubic coefficient 4(1+u)>0, and the last three span polynomials of degree at most two. Before fitting add the same term −K z³ (K>0 sufficiently large) to all columns and its row values to all ordinates, so every p_{j3}<0. Choose c_j by matching the third-order Taylor polynomial of c_j·B(t) at u to −p_j((t−u)/h). Then

    |c_j|≤C h^(−3),
    c_{j0}=−p_{j3}/[4(1+u)h³]>0,
    c_j·B(t)=−p_j((t−u)/h)+O(h).

Use the actual conic polynomial

    Q_j(x,y)=x²+y + A[c_{j0}y²+c_{j1}x+c_{j2}y+c_{j3}].

Both quadratic coefficients are positive (the second is β_j=A c_{j0}>0), and Q_j(1,−2)→−1. It is a genuine nonempty ellipse. Its evaluation on the sampled row, divided by A, is exactly

    y_i + c_j·B(t_i)
        + A(2c_{j0}Y(t_i)+c_{j2}) y_i
        + A² c_{j0}y_i².

Uniformly for A≤min(A_*,h^4) this equals y_i−p_j(z_i(A))+O(h). The same strict margin argument proves the table. The actual carrier's strict curvature and monotonicity near zero follow from flatness and the strictly concave reference parabola.

Write the equation as x²+β_j y²+M_j x+L_j y+N_j=0. Then M_j,N_j→0, L_j→1 and β_j→0 along shrinking windows with the amplitude restriction. Completing squares gives semiaxes

    a_j=√K_j,  b_j=√(K_j/β_j),
    K_j=M_j²/4+L_j²/(4β_j)−N_j>0.

Thus a_j/b_j=√β_j→0, β_j K_j→1/4, both semiaxes diverge and b_j/a_j²=1/√(β_j K_j)→2. This proves P. In a fixed late window one may moreover send A→0, so the same limits hold with all rows moving by a small amount inside their fixed neighborhoods.

For continuous tuning, choose the common −K z³ so |p_{j3}/(−K)−1|<ε/4, writing now p for the shifted columns. In a sufficiently late fixed window put c_*=K/[4(1+u)h³]. For every r>0 sufficiently small choose A=r²/c_*≤A_0. The actual ratios are r√(c_{j0}/c_*); their deviations from r are <ε r. All strict signs hold uniformly in this range. This argument also shows that for any prescribed positive width tolerance and ratio cap, the witness family can be placed in a multiplicatively bounded bucket entirely below the cap. It does not give a single fixed nonzero bucket valid for every increasing threshold R.

## 4. One natural punctured-analytic contact, all finite tables

For q>0 every derivative of F(t)=exp(−1/t²)sin(t^(−q)) on t>0 is a finite combination bounded near zero by constants times t^(−M)exp(−1/t²) for some M depending on the derivative. All such quantities tend to zero, yielding the stated flat C∞ extension. Real analyticity for t>0 holds also for noninteger q by composition of analytic functions there.

For any sequence u→0 take h=u^(1+q/2). Throughout [u,u+h], the derivative of the phase t^(−q) has magnitude at least (q/2)u^(−q−1) eventually. Every subwindow of any fixed normalized relative length η therefore has phase variation at least

    (q η/2) u^(−q/2) → infinity.

It contains times with sine +1 and −1. The amplitude is positive at every positive t. This verifies densely sign recurrent, however tiny that amplitude is. The sampling proof works equally for other continuous dense sign oscillations and makes no comparison between their amplitude and their local wavelength.

No nonzero axis-aligned conic equation can vanish identically on either modified positive arc. Otherwise real analyticity extends the identity to all positive t near zero. Flatness implies all jets of that polynomial on the *unperturbed* arc vanish at zero. The latter analytic germ therefore satisfies the same identity. For the circle, the only axis-aligned conic vanishing identically is a scalar multiple of x²+y²−2 (use the trigonometric polynomial on the circle, or its rational parametrization). For the parabola, substituting y=−x² into A x²+B y²+C x+D y+H forces B=C=H=0 and A=D, so only scalar multiples of x²+y survive. Neither reference identity vanishes on the entire modified positive arc: in the first case the discrepancy is F(t)(2Y(t)+F(t)), in the second it is F(t), and F is nonzero arbitrarily close to zero. For sufficiently short intervals 2Y+F>0. Infinite-order contact with a conic at any positive t would imply the excluded analytic identity. At zero, flatness gives the same uniqueness of the reference conic. In particular there is no genuine elliptic or horizontal-parabolic infinity-order contact in the parabolic example.

For completeness the finite analytic zero-count statement on any compact subinterval away from zero follows by coefficient normalization. Normalize the coefficient vector (A,B,C,D,H) to norm one, so it is compact. For any limiting nonzero coefficient vector the restricted analytic function is non-identically-zero by the preceding paragraph, hence has finitely many zeros on a slightly enlarged compact interval; around each zero its first nonzero derivative has fixed sign in some neighborhood. Close coefficient vectors preserve this derivative sign and have at most that derivative order many zeros there by Rolle. On the compact complement the original function is bounded away from zero. A finite cover of the parameter sphere gives a uniform count. Each trace on the ordered carrier then has at most J interval components for a constant J. For primal nets, any k-heavy trace has a component containing at least k/J rows, and an ordered grid of every floor(k/J)-th row hits all such components (choose all rows if k<J). For dual nets, replace the n original shapes by their at most Jn component intervals. Every k-deep point lies in at least k component intervals. The ordinary dual interval net has size O(Jn/k): take the leftmost as-yet-unhit k-deep point, choose among intervals containing it one extending farthest to the right, and charge the k intervals there; no charged interval contains any later chosen point. Select the original shapes of the chosen intervals. On an arbitrary continuum of query points use one representative of every finite interval membership type and the same ordered argument, with strict endpoint distinctions preserved. This is a local positive compact statement only; near zero the uniform count and the net bound can fail.

## 5. Consequences for the monograph's remaining carrier question

Use the previously established finite strict cubic hard tables in monograph Chapter 4 / 38jn–38jo and their primal/dual threshold constructions. Every such finite table, including separate copies with their required margins when needed, is transferable by E and P. Thus on every fixed initial segment of the explicit elliptic carrier there are ordinary ellipse primal and dual net lower bounds of orders R(1+α(R)) and R log(2+α(R)), respectively, in any ratio bucket with the reference ratio in its interior. The corresponding bounded-ratio upper theorem is already in the monograph, so these orders are sharp there. For the parabolic carrier the same lower orders hold under any upper cap a/b<h (h>0), despite the absence of every genuine elliptic infinite-order contact; for each R the witnessing ellipses can even lie in any sufficiently small chosen center bucket of any fixed positive relative tolerance, by the tuning theorem. For the entire unbounded ratio tail, these are lower bounds, not a claim of matching upper bounds.

The results also show that nonlinearity for a fixed smooth carrier is not a phenomenon requiring deliberate table-by-table bump encoding. A one-term flat oscillation of any positive inverse-power phase exponent suffices. Densely sign recurrence is a sufficient condition rather than a characterization: sparse sign changes, one-sided flat perturbations, and a simultaneous prescribed smooth shape law remain genuinely different problems.

## 6. Reproducible finite controls

check.py is independent of the proof's qualitative choices and uses only Python's standard library. It checks 64 actual circle/parabola perturbation banks with q=6, window h=u^4, u=1/10,1/12,1/16,1/20, and A=exp(−1/u²). Approximate phase root location is only a proposal for rational t. All values are then certified by exact integer outward-rounded intervals at scale 10^50:

* Machin's formula with alternating rational arctangent bounds encloses π;
* range-reduced sine Taylor through degree 81 and positive exponential Taylor through degree 65 have explicit rigorous remainder bounds;
* the actual normalized F/A at each rational t is bounded to within 10^-5 of its intended ordinate;
* the jet solves and unperturbed coordinates use exact Fraction arithmetic;
* A is rigorously enclosed by 0<A<2^(−u^(-2)); the normalized actual Q/A formulas above are checked for their strict signs over that entire enclosure;
* both positive quadratic coefficients and the common interior anchor are independently checked for every column.

This is not a floating-point assertion about an underflow-scale conic. Floating-point only chooses candidate rational t, all tested signs follow from the rational interval bounds. The exact output is results.txt. The theorem and the universal quantifiers follow from the analytic proof, not this finite bank count.
