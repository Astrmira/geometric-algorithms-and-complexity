# C1: an exact Denjoy–Carleman regularity-class threshold on strictly nonfocal fixed-radius center surfaces

Companion to the general curve threshold (182), tame nonfocal surface upper (186), and focal-circle/wild-surface separations (187). This is a short new corollary joining the three by an established model-theoretic theorem. It concerns actual radius-r balls, arbitrary finite data in R³, and one fixed compact center surface independent of N,k. No original common-all-threshold C1 stock, generic C2 short-bit lower, or fixed-law result is asserted.

## 1. Statement

Let M=(M_j) be positive, M_0=1, nondecreasing, and strongly logarithmically convex: m_j=M_j/j! is log-convex. In multidimensional Roumieu C^{\{M\}}, local derivative estimates are sup_K |∂^α f| ≤ C_K h_K^{|α|} M_{|α|} on each compact K of an open domain for some C_K,h_K>0. In Beurling C^{(M)} the estimates hold for every h_K>0 with its own C. These conventions include the factorial in M. Write R=N/k.

Fix any r>0. Consider compact embedded C² center surface pieces given by C^{\{M\}} parametrizations of compact rectangles extending as regular charts to open neighborhoods (finitely many such pieces also allowed). Require strict nonfocality at every allowed center point: both principal curvatures have magnitude different from 1/r.

(a) If ∑_{j≥1} M_{j−1}/M_j=∞, every such fixed compact nonfocal surface satisfies the bound of 186
\[
     O_{\Sigma,r}(R[1+\ln B_s(cR)])=o(R\ln R),\qquad R\to\infty,
\]
where fixed s,c depend on Σ,r. This is uniform in all actual finite data and k, restricted to actual balls of radius r with centers on Σ. Here B_s is the fixed-order Davenport–Schinzel envelope overhead of 179/186.

(b) If ∑_{j≥1} M_{j−1}/M_j<∞, there exists a single compact embedded regular surface with C^{(M)} coordinate parametrization extending across the compact rectangle, such that every principal curvature is arbitrarily small in magnitude (in particular strictly nonfocal), and radius-r balls centered on that surface attain the full unrestricted ordinary 3D pointwise leading profile
\[
                 (1+o(1))N(1-e^{-\ln R/k})
\]
as R→∞, with the existing compact positive critical k/ln R simultaneous window. The surface can be made arbitrarily close in any prescribed finite C^m graph norm to a fixed plane. All hard data can lie in an arbitrary neighborhood of the same fixed point. The construction is allowed to depend on M,r and the chosen finite closeness requirements, but not on N,k.

Accordingly, for these regularity classes the Denjoy–Carleman sum gives a sharp threshold for *possibility* of full logarithmic fixed-radius center-surface hardness even when focal curvature is categorically absent. This is not a classification of all surfaces in the nonquasianalytic class; even within that class a plane has low complexity. The strong logarithmic convexity and monotonicity assumptions are needed here for a convenient precise external theorem on the upper side, not claimed necessary in general.

## 2. Quasianalytic class: model theory supplies the missing geometric tameness

Strong log-convexity of M implies log-convexity of M itself, since j! is log-convex. The classical Denjoy–Carleman criterion therefore says that the divergent sum in (a) makes the class quasianalytic. In more than one variable this same criterion applies: an all-jet-zero germ restricts to an all-jet-zero germ on every line through its point, and directional derivatives retain the required local estimates (multinomial expansion contributes a fixed exponential factor). One-dimensional quasianalyticity makes the function vanish in a small ball, and the same local argument propagates over a connected open domain. No multivariate composition-closure proof is needed here.

Use Rolin, Speissegger, Wilkie, "Quasianalytic Denjoy–Carleman classes and o-minimality", JAMS 16 (2003), 751–777, DOI 10.1090/S0894-0347-03-00427-2, https://eprints.maths.manchester.ac.uk/934/. Its theorem under exactly the increasing, strongly logarithmically convex, quasianalytic derivative-weight hypotheses has the convenient restatement in Rafał Pierzchała, "Polynomial inequalities, o-minimality and Denjoy–Carleman classes", Advances in Mathematics 407 (2022), 108565, Theorem 2.11, https://doi.org/10.1016/j.aim.2022.108565 ; full article https://www.sciencedirect.com/science/article/pii/S0001870822003826 (section 2.3). This established theorem supplies one polynomially bounded o-minimal expansion containing the entire restricted class on compact boxes. We use only o-minimality, not polynomial boundedness.

Each coordinate of our compact-box parametrization is a restricted class function and hence definable in that same structure. By existential projection its image is definable. Its local C² embedded graph functions are also definable: choose a fixed coordinate plane giving a nonsingular projection of the regular tangent plane and shrink a definable chart neighborhood where it is locally one-to-one. The inverse graph is definable by swapping coordinates, and the graph function follows by composing with the third coordinate. At an allowed box boundary use the extended chart on a slightly larger compact box still inside the original open extension. Compactness permits finitely many such local graph neighborhoods. No closure of the ultradifferentiable class under inverse is being asserted or used.

Consequently Σ has precisely the tame nonfocal C² geometry required by theorem 186, which proves (a). Note that this conclusion is for fixed radius. It would fail even in the analytic case if a radius interval were freely available to curved center surfaces, by 177.

## 3. Nonquasianalytic class: planar ruled extension avoiding any inverse-class theorem

Rescale to r=1 first. The general curve theorem 182 applies because M is positive log-convex and its Denjoy–Carleman sum converges. It constructs a single compact regular embedded center curve
\[
                  \gamma(t)=(X(t),Y(t),Z(t)),\quad 0\le t\le T<\pi/4
\]
in the stronger Beurling class C^{(M)}, extending across the interval, arbitrarily close in every prescribed *finite* derivative tolerance to the planar arc \((\sin t,1-\cos t,0)\). At actual finite interpolation nodes the physical radius-one ball centers exactly equal γ(t); all the old strict switch comparisons persist, giving its stated full profile. The class-sensitive all-order interpolation was proved in 182 via Beurling-small compact bumps, not via an assumption of an analytic or composition-closed class.

Choose the tolerances so X′>c>0, X″ uniformly bounded, and Z′,Z″ uniformly as small as desired, on a slightly extended interval. Take a compact interval J with all Y(t) in its interior. Use the generalized cylindrical surface parametrization
\[
                       H(t,u)=(X(t),u,Z(t)),\qquad
                              (t,u)\in[0,T]\times J .
\]
All three components are Beurling C^{(M)} in two variables directly from the one-variable bounds: any mixed derivative vanishes, and the linear u component has only its zero and first order derivatives. This observation is independent of any theorem about nonlinear composition or inverse regularity. The parametrization extends as such a chart to a neighborhood of the compact rectangle. Since X′>c, H is a regular embedding, and every exact hard center γ(t) equals H(t,Y(t)) on this one surface.

Let L²=X′²+Z′². An upward unit normal is n=(-Z′,0,X′)/L. The first fundamental form is diag(L²,1); the signed second fundamental form (for n and shape operator −dn) is diag((X′Z″−Z′X″)/L,0). Thus the principal curvatures are exactly
\[
                   0,\qquad
                   \frac{X′Z″-Z′X″}{(X′²+Z′²)^{3/2}} .
\]
The second is arbitrarily small in magnitude because X′ is bounded below, all X derivatives up to second are bounded, and the Z derivatives tend to zero with the prescribed tolerances. This gives strict nonfocality everywhere, including the formerly exceptional endpoint. The surface is a graph over (x,u) in the ordinary C∞ sense, with height f(x)=Z(X^{-1}(x)). Repeatedly applying (1/X′)d/dt to Z yields any fixed-order graph derivative as a finite rational expression with denominator a power of X′ and with each term containing a derivative of Z. Hence the graph can be made arbitrarily close to the plane in any fixed finite C^m norm. This ordinary smooth graph statement does not assert an all-order inverse estimate in M; the coordinate chart H above is already of the required ultradifferentiable class.

All exact bank centers and actual data from 182 survive without any change on this surface, making its pointwise profile and compact critical window identical to those of the containing unrestricted ball family. Upper follows from the existing ordinary free 3D theorem (main paper/geometric-transversals/chapters/09-switch.tex, thm:profile b=1). For any r>0 multiply both centers and data by r. All distances, radii and exact trace signs scale appropriately, curvature divides by r, and the Beurling derivative estimates merely change their constants. This proves (b).

## 4. Explicit logarithmic weights and the scope

In particular take \(M_j=j!(\ln(e+j))^{b j}\), b≥0. The normalized log is b times x ln ln(e+x), whose second derivative is
\[
  \frac{(2e+x)\ln(e+x)-x}{(e+x)^2(\ln(e+x))^2}>0 .
\]
Hence the integer sequence is strongly log-convex and M_0=1, M nondecreasing. The successive ratio obeys \(M_j/M_{j-1}=\Theta_b(j(\ln(e+j))^b)\): split the log ratio into ln ln(e+j) and the bounded difference (j−1)[ln ln(e+j)−ln ln(e+j−1)], by the mean value theorem. The DC sum thus diverges exactly for b≤1. Equivalently in this explicit scale the full-log fixed-radius center-surface phase boundary is b=1, with direct analytic or near-analytic tame upper on one side and arbitrarily near-planar everywhere nonfocal hard constructions on the other. This also includes the analytic class b=0 on the upper side and Gevrey derivative weights (j!)^σ, σ>1, on the nonquasianalytic side.

Tameness and curvature interact nontrivially: the analytic revolution example of 187 has full logarithmic order from a genuine focal fiber, so the upper cannot drop nonfocality; the wild smooth example of 187 shows curvature control alone is insufficient, and the present result pinpoints that regularity-class separation in a much stronger scale. None of these settles the conjecture on tame focal maps with only finite fibers, which remains independent.

Native control is algebraic only, checking the exact parametrized-cylinder metric/curvature identities and containment of the generating curve with rational finite jets (no floating-point sign inference and no claimed constructive mesh of the infinite hard curve). Actual physical finite unit-ball banks have their existing exact controls in packets180–182. This packet's new proof is the model-theoretic consequence and the ruled-surface extension.
