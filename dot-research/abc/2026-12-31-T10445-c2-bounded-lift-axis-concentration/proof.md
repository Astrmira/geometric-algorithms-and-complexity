# Automatic compactness and the sharp axis-line concentration alternative for bounded exact dense ball lifts

This is a consequence of 147/148 and the Lorentz rank classification 146. It does not assume that the physical finite maps already have a continuous limit or any equicontinuity. It identifies the only possible local instability of a bounded exact lifting sequence after homogeneous normalization.

## 1. Statements

Let U⊂R² be connected open, P_n locally dense finite source stocks, and let distinct actual \(X_n:P_n\to\mathbb R^3\) realize the exact full family of genuine axis ellipses compactly contained in U by ordinary actual balls. Assume \(|X_n(p)|\le B<\infty\) uniformly; arbitrary finite maps can always be brought to such a bound by a physical similarity preserving exact ball traces (e.g. normalize diameter and translate one label). No genericity of the original source stocks is needed, by 148.

Then every subsequence has a further subsequence with one of two alternatives:

* **Regular or one-coordinate compactness:** the physical maps converge locally uniformly on actual source labels to a finite continuous limit. This limit is a positive-two-axis-scaled planar Möbius/anti-Möbius chart or an original single-coordinate fractional chart on a line/circle, as in 146/145. (A constant limit is accounted for in the rank-one branch below.)
* **Rank-one concentration:** there is a fixed physical point X_* and a nonzero axis polynomial \(d(x,y)=a+bx+cy+e x^2+f y^2\) nonnegative on U such that \(X_n\to X_*\) locally uniformly away from its zero set. Moreover this zero set within U is either empty or contained exactly in **one vertical or horizontal line** (intersection of that line with U). No isolated interior point or other curved exceptional set is possible. For every compact source K⊂U, every δ>0 and every neighborhood of that exceptional set within K, all actual labels of K with \(|X_n-X_*|\ge\delta\) lie in that neighborhood for large n. Thus the only possible failure of uniform convergence on compact source sets is concentration in a shrinking vicinity of one original coordinate line. If d has no zero in U the rank-one alternative gives a constant locally uniform limit.

Assume additionally the original source empirical probabilities \(\mu_n=|P_n|^{-1}\sum_{p\in P_n}\delta_p\) converge weakly, as probabilities on the plane, to a probability μ supported on U, with μ assigning zero mass to each horizontal and vertical line (in particular any planar absolutely continuous probability is allowed). Then the rank-one alternative forces the **whole original physical empirical variance**
\[
        V_n=\frac1{|P_n|}\sum_{p\in P_n}|X_n(p)-\bar X_n|^2,\qquad
                \bar X_n=|P_n|^{-1}\sum_{p\in P_n}X_n(p),
\]
to tend to zero along that subsequence. Hence if \(\liminf V_n>0\) for the uniformly bounded physical similarity normalization, every subsequence has a further locally-uniform convergent subsequence of the first class. No assertion of such nonconcentration follows merely from having normalized physical diameter one; the sharp example below has macroscopic diameter but concentrated physical mass.

The line exception is genuinely attainable. On a dense grid sequence, even on U=R², there are bounded exact actual lifts for which all non-axis labels collapse to one point while labels on x=0 approach a distinct point. This supplies a discontinuous pointwise-on-line limiting behavior and shows why full local uniform compactness without a nonconcentration condition is false.

## 2. Common positive normalization and Lorentz rank

By 147 and its all-original-label positive-denominator refinement 148, choose invertible N_n so the dehomogeneous source values
\(\Phi_n(p)=N_nG_n(p)/(N_nG_n(p))_0\) converge locally uniformly on original actual labels to \(\phi=(1,x,y,x^2,y^2)\), with dehomogeneous denominator strictly positive on each fixed compact source subset for all sufficiently large n. Here \(G_n=(1,X_n,|X_n|^2)\). We use the displayed order φ, swapping the last two source coordinates in 147 if needed.

Normalize \(M_n=N_n^{-1}\) to real operator norm one by positive scalar. Given any subsequence pass further to \(M_n\to M\ne0\). The exact identity on actual labels is
\[
                   M_n\Phi_n(p)=d_n(p)G_n(p),\quad
                          d_n(p)=(M_n\Phi_n(p))_0>0                \tag{1}
\]
locally eventually. Put \(d(p)=(M\phi(p))_0\), a polynomial of the stated axis form. Locally uniform source convergence and matrix convergence give \(M_n\Phi_n\to M\phi\) uniformly on actual labels of compacts, and density then implies d≥0 on all U. Because G_n are uniformly bounded, at any fixed source p where d(p)=0 we also have \(M\phi(p)=0\): approximate p by actual labels staying on a compact region and apply (1). If d were the zero polynomial, Mφ would vanish on all U and independence of the five coordinate polynomials would give M=0. Thus d is nonzero.

For the physical Lorentz form \(Q(z)=z_0z_4-z_1^2-z_2^2-z_3^2\), every actual G_n is null. Equation (1) implies \(Q(M_n\Phi_n)=0\). Passing along labels approximating each point of U gives \(Q(M\phi)=0\) identically even without any prior physical convergence. The polynomial kernel calculation of 146 therefore yields
\[
               Q(Mz)=\lambda(z_0z_3-z_1^2)
                          +\mu(z_0z_4-z_2^2),\qquad \lambda,\mu\ge0.
\]
The nonnegative coefficient requirement is exactly the positive-index-one inertia argument of 146. If at least one coefficient is positive, the restriction of Q to im M is nondegenerate because it contains a strictly positive vector (the null-radical argument of 146). Thus rank M is three or four, and its kernel is exactly the pulled-back pencil radical. In either case \(M\phi(p)\ne0\) for every p (its zeroth source coordinate one survives in the rank-three/four canonical forms). As shown above any d=0 would force Mφ=0, so d>0 everywhere on U. From (1),
\[
                    G_n(p)=M_n\Phi_n(p)/d_n(p)
                       \longrightarrow M\phi(p)/d(p)
\]
uniformly on each compact's actual labels. The limiting physical coordinates are continuous; their final lift coordinate has the actual norm-square identity by convergence. The classification of 146 applies and gives exactly the first alternative, with rank four globally injective and rank three a single-coordinate fractional chart.

If both coefficients vanish, im M is totally isotropic for real Lorentz Q, so rank M=1 by its index-one Witt bound (or the explicit Cauchy–Schwarz proof of 146). As d is nonzero, the single homogeneous image ray has nonzero first coordinate; normalize it to \(G_*=(1,X_*,|X_*|^2)\). The last coordinate form follows from nullness. Equation (1) gives uniform convergence to G_* on any compact away from the zero set of d, and bounded actual X_n there ensures X_* itself lies in the bounded physical region. More quantitatively, for every compact K and any η>0, on \(K\cap\{d\ge\eta\}\) convergence is uniform. Thus any δ-separated outliers on K must lie in arbitrarily small d-neighborhoods of its zero set.

The remaining task is to classify that exceptional zero set more sharply than an arbitrary axis quadratic. This uses positivity of **ordinary ball** duals, not merely un-oriented projective hyperplane incidences.

## 3. A positive dual cone from all actual genuine ellipse witnesses

Fix any one genuine ellipse E compactly contained in U, with source coefficient row \(q_E\) in φ order, negative inside and positive outside. Let \(w_{n,E}\) be the coefficient row of any actual ordinary sphere-power witness, normalized to have its physical quadratic coefficient exactly +1:
\[
                          w_{n,E}G_n=|X_n-c_n|^2-r_n^2 .
\]
Define the transformed source coefficient vector \(u_{n,E}=w_{n,E}M_n\). By (1), its evaluation on \(\Phi_n\) has the true ball sign multiplied by positive d_n on all labels of fixed compact subregions. Normalize \(u_{n,E}\) to norm one by **positive** scalar. Every subsequential limit of these normalized rows is nonzero, has correct weak signs at all interior source points and exterior-to-closure points of E by density and \(\Phi_n\to\phi\), and vanishes on the entire genuine ellipse boundary by continuity from both sides. The φ boundary rows have rank four (independent trigonometric modes \(1,\cos\theta,\sin\theta,\cos2\theta\)). Thus the limiting row is proportional to q_E, and the weak signs on the nonempty open inside and outside, where q_E has strict opposite signs, force its **positive** orientation. Consequently
\[
                        \frac{u_{n,E}}{\|u_{n,E}\|}
                           \longrightarrow q_E/\|q_E\|.           \tag{2}
\]
This is not an assumed exact limiting boundary interpolation: it follows from dense strict signs of actual witnesses, positive normalization and unique source boundary kernel.

Let e₄ denote the fifth physical coordinate basis (the \(|X|^2\) feature). Define
\[
                    \nu_n=\frac{M_n^{-1}e_4}{\|M_n^{-1}e_4\|}
\]
and pass further to a unit vector limit ν. Directly,
\[
 \frac{u_{n,E}}{\|u_{n,E}\|}\cdot\nu_n
     =\frac{w_{n,E}e_4}{\|u_{n,E}\|\,\|M_n^{-1}e_4\|}
     =\frac{1}{\|u_{n,E}\|\,\|M_n^{-1}e_4\|}>0 .
\]
Using (2) yields the cone constraints
\[
                  q_E\cdot\nu\ge0
                   \qquad\text{for every genuine compact ellipse }E.  \tag{3}
\]
There is no uncountable subsequence problem: the single chosen ν subsequence is fixed, and (2) converges for every fixed E along that same subsequence. The cone (3) expresses the compulsory positive physical quadratic coefficient of ordinary interior balls.

In the rank-one branch, e₄ is not in im M, since that image's physical null ray has first coordinate nonzero, whereas e₄ has first coordinate zero. Thus \(\|M_n^{-1}e_4\|\to\infty\): otherwise a bounded subsequence of these inverse vectors would converge to a vector mapped by M to e₄, contradiction. Hence \(M_n\nu_n\to0\) and \(M\nu=0\). In particular
\[
                              d_{\rm row}\cdot\nu=0,              \tag{4}
\]
where \(d_{\rm row}\) is the first row of M.

## 4. The only interior exceptional zeros are on a single axis line

Since d is nonnegative on open U, if it has a zero \(p_0\in U\), it has a local minimum there. Translate source coordinates so p₀=(0,0). This changes φ by an invertible homogeneous linear transform, and changes the coefficient rows and ν contragrediently so (3),(4) remain exactly valid; ν is still nonzero, not necessarily unit in the translated coordinates. The axis-quadratic Hessian at a minimum has its two diagonal coefficients nonnegative, the gradient vanishes and the constant is zero. Thus
\[
                               d(x,y)=A x^2+B y^2,\quad A,B\ge0,
                                       \quad A+B>0 .              \tag{5}
\]
There is a small source disk about the origin contained in U.

For any fixed a,c>0 take genuine centered ellipses with powers \(a x^2+c y^2-r^2\) and r>0 so small their closure is in that disk. Condition (3) and r↓0 give \(a\nu_3+c\nu_4\ge0\) for every a,c>0, hence \(\nu_3,\nu_4\ge0\). If A,B are both positive, (4),(5) force \(\nu_3=\nu_4=0\).

Choose now tiny centers (h,k) in the disk, with true ellipses
\(a(x-h)^2+c(y-k)^2-r^2\) for any independently prescribed a,c>0, taking r>0 sufficiently small for compact containment. Send r↓0 in (3), then vary the positive ratio a/c arbitrarily, to infer
\[
             -2h\nu_1+h^2\nu_0\ge0,\qquad
             -2k\nu_2+k^2\nu_0\ge0
\]
for each h,k sufficiently near zero. Choosing either sign of arbitrarily small h and k forces \(\nu_1=\nu_2=0\). Then a nonzero h implies \(\nu_0\ge0\). But any sufficiently small true centered ellipse of strictly positive r gives, with the other coordinates zero, \(-r^2\nu_0\ge0\), hence \(\nu_0\le0\). This would give ν=0, contradiction. These coefficient tests use genuine ellipses with independent arbitrary positive semiaxis coefficients and only their radius-level shrinking, not degenerate line/point ranges.

Consequently A and B cannot both be positive. By (5) exactly one is positive, and the d-zero set is one original coordinate-axis line after translation. Translating back, the exceptional set on all U is the intersection with that single horizontal or vertical line. If d has no zero in U there is no exception. This proves the sharper concentration alternative.

## 5. Empirical variance and compactness for diffuse stock laws

In the rank-one alternative suppose the full original empirical source probabilities converge weakly to probability μ supported on U and giving zero mass to every horizontal/vertical line. Then μ({d=0}∩U)=0. Fix ε>0 and choose a relatively compact open source O⊂U with μ(O)>1−ε (by tightness and inner regularity), with compact closure K in U. Portmanteau gives \(\limsup \mu_n(\mathbb R^2\setminus K)\le\epsilon\). For any η>0 the source set \(K\cap\{d\le\eta\}\) is compact, and its μ-mass tends to zero as η↓0 by continuity from above. Portmanteau gives corresponding upper limits for its \(\mu_n\)-masses. On \(K\cap\{d\ge\eta\}\) the actual physical values converge uniformly to X_*.

Thus for every δ>0 the fraction of original actual labels with \(|X_n-X_*|\ge\delta\) tends to zero: outside K contributes at most ε asymptotically; the small-d compact set contributes arbitrarily little by choosing η small; the remaining source labels eventually have distance <δ. Send ε↓0. With the global physical bound B, the mean squared distance to X_* tends to zero (bound it by δ² plus \(4B^2\) times this bad-label fraction). The variance about the actual empirical mean is no greater than that mean squared distance, so \(V_n\to0\). This uses the original-label normalization of 148; we did not assume a possibly tiny generic substock maintains empirical distribution or variance.

Consequently if \(\liminf V_n>0\), any subsequence's matrix limit extracted above cannot have the rank-one branch. There is always a further locally uniform convergent subsequence of the rank-three/four class. Weak convergence and support on U are relevant when U is unbounded or labels may escape toward its boundary: they supply the compact K with high limiting mass. Without them, or if μ places mass on the exceptional axis line, this empirical deduction is not claimed.

## 6. Sharp actual finite line-spike construction

Here is a true ordinary-ball example showing rank-one axis-line concentration is possible, including when U=R². Take for instance the increasing finite rational grids in \([-n,n]^2\) with mesh 1/n, so they become locally dense and have many actual labels on x=0 and off it. They may be replaced by any desired dense stock sequence with such labels; we give a concrete one. For each n choose one genuine compact source ellipse representative for each realized finite trace, strictifying finite boundary labels as in 141. This is a finite bank even though the source domain is unbounded.

Let B_n bound the absolute y-coordinates of all original labels and of the full compact closures of all these representative ellipses. Choose an escaping positive number \(L_n\ge n(B_n+1)\) with \(L_n\to\infty\). Thus the source pole \((0,L_n)\) is strictly outside every representative ellipse (their y-projections miss it) and outside all labels. Choose a small \(\epsilon_n>0\) so that \(\Delta_n=\epsilon_n L_n\to0\), and if desired \(\Delta_n\) is o(the smallest nonzero |x| among actual source labels). For instance on the grids take \(\Delta_n\le1/n^3\). First use positive axis scaling and translation
\[
                  (u,v)=(x,\epsilon_n(y-L_n)).
\]
The scaled representative ellipses remain genuine axis ellipses and strictly exclude the origin. For all actual scaled labels v<0, with \(|v|\ge\Delta_n(1-1/n)\).

Use actual 3D thin sites \(Z_n=(u,v,t_n v^2)\), where t_n>0 is chosen sufficiently small (and ≤1/n) for all strict finite source trace representatives. For any representative normalized power \(q(u,v)=u^2+C v^2+D u+E v+F\), its actual true sphere power
\[
                  |Z|^2+D Z_1+E Z_2+(C-1)Z_3/t_n+F
\]
evaluates on this lift as \(q(u,v)+t_n^2 v^4\). All finite strict signs are retained for sufficiently small t_n and every sphere has true positive radius² (e.g. the power remains strictly negative at the lifted center of its genuine ellipse). Its power at the physical origin equals q(0,0)=F>0 because the representative excludes the scaled pole. Therefore ordinary actual 3D inversion about the origin sends every such actual ball to another actual ball with the same inside/outside membership (as in 141's substitution formula). Finally scale physical space by Δ_n>0. The distinct actual sites are
\[
             X_n(p)=\Delta_n\,
                 \frac{(x,\epsilon_n(y-L_n),t_n\epsilon_n^2(y-L_n)^2)}
                 {x^2+\epsilon_n^2(y-L_n)^2+
                               t_n^2\epsilon_n^4(y-L_n)^4}.        \tag{6}
\]
They realize every finite trace of the original full ellipse family via the finitely chosen exact representatives, not just a predetermined few ellipses. There is no inversion at a pole-containing representative: the escaping L_n was chosen **after** the finite compact bank.

They are uniformly bounded for large n because \(|Z_n|\ge|v|\ge\Delta_n(1-1/n)\), so \(|X_n|=\Delta_n/|Z_n|\le1/(1-1/n)\). For x fixed away from zero, actual sites uniformly on those compact subsets have norms \(\le\Delta_n/|x|\to0\). On the actual x=0 labels, v=-Δ_n(1-y/L_n) with \(|y|/L_n\le1/n\) even globally on the stock, and \(t_n\Delta_n\to0\). Thus (6) gives uniform convergence on those true axis labels to \((0,-1,0)\): divide numerator/denominator by v² and use \(\Delta_n/v\to-1\) and \(\Delta_n t_n\to0\). If Δ_n is chosen much smaller than the smallest nonzero |x|, all the off-axis labels even globally collapse uniformly to zero. The maps therefore retain macroscopic physical diameter while losing continuous local uniform compactness across that coordinate line. All true finite sphere witnesses remain valid.

One may instead use dense uniform grids in bounded U, e.g. (-1,1)², with the same construction (escaping pole automatically excludes every compact representative there for large L_n). The limiting empirical source law is then planar uniform area probability, the fraction of axis labels tends to zero, and the actual physical variance tends to zero while the diameter stays macroscopic. This is consistent with, and sharp for, the empirical nonconcentration criterion above. Symmetric interchange of x and y gives a horizontal line spike as well.

## 7. Scope and controls

The concentration alternative follows from the full original-label positively oriented normalization of 147/148, exact finite ordinary-ball traces and the Lorentz reduction. It is not a quantitative convergence-rate theorem; the axis exceptional set is about subsequential compactness with a global physical bound. We do not characterize finer blown-up behavior within shrinking neighborhoods of that line, nor infer similar constraints for arbitrary approximate trace correspondence.

Native controls verify actual finite scaled/inverted sphere witnesses for the escaping-pole line-spike examples, actual axis-versus-off-axis bounds and strict source trace signs, together with exact cone tests demonstrating why a putative positive-definite isolated zero cannot annihilate a nonzero dual-positive ν. The proof above supplies the universal restriction and full-family representative construction.