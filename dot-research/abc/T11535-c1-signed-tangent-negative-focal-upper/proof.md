# C1: signed tangent-contact criterion, including the negative focal tube branch

A direct but useful strengthening of 186 identifies which focal contacts can possibly support the fixed-radius logarithmic hard behavior. Unlike nonfocality, this condition allows persistent matched principal-curvature patches and positive-dimensional focal fibers on the negative curvature branch. It therefore separates the latter from the positive tube lower (185). No claim about the still-unknown tame finite-focal-fiber conjecture.

## 1. The strengthened bound

Let Σ be a fixed compact tame C² embedded center surface locus with the same finite definable chart hypotheses as 186. Fix actual ball radius r>0. At every allowed point, choose either unit normal, write S for its shape operator with eigenvalues κ₁,κ₂, and form the two symmetric tangent operators
\[
                          I-rS,\qquad I+rS .
\]
Assume **neither** is positive-semidefinite singular. Equivalently each is positive definite or possesses a strictly negative direction. This allows a zero eigenvalue paired with a negative eigenvalue; the two simultaneous conditions are invariant under reversing the normal.

Then for arbitrary physical finite N-label data in R³ and any k, centers restricted to Σ and radius r exactly, strong nets obey precisely the sublog bound of 186:
\[
                       O_{\Sigma,r}(R[1+\ln B_s(cR)])
                            =o(R\ln R),\qquad R=N/k\to\infty.
\]
Here s,c are fixed and B_s is the fixed-order Davenport–Schinzel overhead.

For comparison, in terms of ordered principal curvatures κ₁≤κ₂, the two excluded cases are exactly κ₂=1/r with κ₁≤1/r, or κ₁=−1/r with κ₂≥−1/r. Thus when κ₁=1/r<κ₂ the positive focal normal is permitted because its tangent power has a strict negative direction; similarly κ₁<−1/r=κ₂ is permitted. The sphere case with both κ_i=1/r is not covered by this bound (its separate linear result was established in 177).

## 2. Proof by inspection of the geometric ingredients

Scale to r=1. At each local center chart point, rotate and translate so the center graph is c(x)=(x,f(x)), f(0)=0, Df(0)=0. As in 186 §3, exact data site p=(p_T,p_n) gives the true power
\[
 F_p(x)=|x|²+f(x)²-2p_T\cdot x-2p_n f(x)+|p|²-1.
\]
For the only two potentially nontransverse boundary data p_±=(0,0,±1), the actual tangent power Hessians are 2(I∓S). By hypothesis each tangent sign has either a strictly positive definite Hessian or a strictly negative directional second derivative. This is exactly the input used in 186 §3: nondegeneracy of the entire Hessian was not used after making that dichotomy.

For a positive sign, continuity gives uniform local Hessian ≥cI, and near-tangent data cap containment inside the larger chart as in 186 §3. The proof of true pseudo-disks in §4 uses only this definite Hessian, the graph's C² bounds and the small-chart intersection graph. It is unchanged and yields O(R) selections for that sign.

For a negative sign, choose one fixed unit tangent direction e with eᵀHess F_{p±}(0)e<0. Continuity gives ∂²_eeF_p≤−c<0 on one enlarged chart for all p in a sufficiently small neighborhood of that tangent data point. The other tangent direction may have zero curvature in the power Hessian and **no property of it is needed**. At fixed transverse coordinate x, the superlevel set {y:F_p(x,y)≥0} in the outer interval is closed and convex by strict concavity along e. Thus the cap is the complement of a single interval in that line, expressible as at most two one-sided graph pieces, including empty/full endpoint cases. This is exactly 186 §5. Definable uniform graph decomposition and shifted pairwise crossing counts remain valid, hence the partial-envelope net theorem gives the same sublog bound.

All other data are either inside all balls on the smaller patch, excluded from all, or have a uniformly transverse first derivative sign after partition into at most four groups; the proof of this in 186 §3 uses only the graph chart C² bounds and distance from the two tangent sites, independent of their Hessian ranks. Those transverse groups retain the same one-sided graph upper bound. Add the finite class nets using the heavy threshold divided by the fixed number of classes, and cover the fixed compact surface by finitely many of these patches, exactly as in 186. Each local strict positive or strict negative lower derivative bound may depend on the chart point; compactness provides a finite cover so no new uniform gap assumption is required. Radius r rescales back. This proves the strengthened claim.

## 3. Consequence for the actual tube branch

At a regular local genuine radius-r tube about a spine, choose the inward normal n=−V. For completeness one principal curvature equals 1/r in the angular direction; the other obeys \(1-rκ_{\rm other}=1/g\), with \(g=1-rκ_{\rm spine}\cdot V\ne0\). This follows in any rotation-minimizing normal frame: longitudinal derivative of the center is g times the spine tangent while the longitudinal derivative of V is \(-(\kappa_{\rm spine}\cdot V)\) times that tangent, so S=dV gives κ_other=−(κ_spine·V)/g. Local normal frame rotation only adds an angular component and leaves this eigenvalue unchanged. The signed angular curvature is +1/r since S differentiates V along angular tangent d c=r dV.

If g<0, then κ_other>1/r. Thus I−rS has one zero eigenvalue and one strictly negative eigenvalue, while I+rS is positive definite. Every fixed compact tame pure negative-branch regular tube patch satisfies §1 and has sublog net order, despite its positive-dimensional focal fibers. No claim is made for a tube containing g>0 patches or crossing g=0 (where this parametrization loses rank). By 185, a positive g patch attains full Θ(min{N,R(1+ln R)}) order, even with all centers and data localized arbitrarily. Hence for **pure tame radius-matched nonumbilic regular tube branches**, sign of g separates full logarithmic possibility from sublog, including the true finite-radius and actual-center constraints. This is not a criterion on arbitrary focal surfaces.

The current conjectural finite-fiber obstruction from 187 can therefore be refined naturally: if full log is caused by tangent focal geometry in a tame center locus, it should arise only through the PSD-singular tangent contacts (the ones not already excluded by §1), and perhaps through a positive-dimensional fiber of the focal map restricted to these contacts. The second assertion is unproved; no claim of necessity or sufficiency of fiber dimension inside that restricted set. It is compatible with the true osculating-circle counterexample and the separately linear sphere example. The first assertion is now a theorem **for compact loci having none of those contacts anywhere**, by §1; it is not a uniform quantitative bound for deleting infinitesimal neighborhoods of such contacts.

This packet is a proof refinement of 186 and the explicit differential identity in the tube parametrization, not a new DS/pseudodisk theorem. Native checks merely verify signed-curvature classifications in exact rational examples; earlier geometry packets supply actual ball-bank controls for the positive branch.
