# C1: every exponential o-minimal structure admits singleton-focal hardness, arbitrarily close to the quasianalytic threshold

This is a class-level refinement of the actual flat tame surface counterexample 203. No new finite switch combinatorics or independent empirical finding. It makes the model-theoretic boundary precise: the general finite-positive-focal-fiber obstruction is false in *every* non-polynomially-bounded o-minimal expansion of the ordered real field, not just one convenient analytic/exponential structure. The analogous question within polynomially bounded definable geometry remains genuinely open. It also locates the counterexample in the explicit near-quasianalytic derivative classes considered in 181/190.

## 1. Statement and geometric construction

Let \(\mathfrak R\) be any o-minimal expansion of the real ordered field which is not polynomially bounded. For any b>1 there exists a fixed compact regular embedded tame C∞ center surface definable in \(\mathfrak R\), with coordinate chart extensions of Roumieu derivative weight
\[
                         M_m=m!(\ln(e+m))^{bm},
\]
such that one true fixed radius (normalized to one) admits the complete unrestricted finite-stock sharp profile of main Chapter 9, with all data and centers localized as in 203. Nevertheless its PSD-singular focal fibers are singletons, and every fiber of either signed focal map is finite. The surface is analytic away from one line. It can even be taken in every Gevrey class >1 simultaneously. Scaling gives any one prescribed radius r>0.

By Miller's Growth Dichotomy, any such non-polynomially-bounded expansion of the real field defines the real exponential function. Reference Chris Miller, "A Growth Dichotomy for O-minimal Expansions of Ordered Fields", Logic: From Foundations to Applications (1996), Oxford University Press, https://oup.silverchair-cdn.com/book-minimal/55005/chapter-minimal/422793137 ; the real-field abstract explicitly states the dichotomy into definable exp or an eventually power-asymptotic behavior for every ultimately nonzero definable unary function. The latter is polynomially bounded because every real power eventually lies under some integer power. This is a standard established theorem, not a new model-theoretic result.

It suffices to use the rational unit-circle parameter
\[
                   V(t)=\left(\frac{1-t²}{1+t²},
                                      \frac{2t}{1+t²}\right)
\]
rather than local analytic trigonometric functions. Choose a positive even integer a with \(1+1/a≤b\). Put
\[
             \delta_a(t)=
                  \begin{cases}\exp[-\exp(t^{-a})],& t\ne0,\\
                                 0,&t=0.
                  \end{cases}
         \qquad C(x,t)=(x,(1+\delta_a(t))V(t)).
\]
Every component is definable in \(\mathfrak R\) directly from rational arithmetic, exponentiation and the piecewise value at zero. The unit circle rational map is regular, with speed \(2/(1+t²)>0\); a positive radial multiple preserves nonzero derivative as in 203. The chart is a compact small generalized cylinder with a smooth extension.

As shown in §2 below, δ_a has all jets zero at 0. It is positive and real analytic elsewhere. The planar generating curve therefore has unit-circle jets at 0, with inward curvature one and transverse extrusion curvature zero. Exactly the fiber proof of 203 §2 applies with rational parameter t in place of angle: κ analytic on each side, not identically one on any interval (otherwise constant actual inward offset extends until zero by analyticity, forcing radius one contrary to δ_a>0). Curvature is definable, so its equality-one set is a finite collection of points near zero and can be shrunk to zero alone. The opposite normal curvature stays negative. Actual focal map preserves x; any infinite φ/t fiber in the definable planar offset would contain an interval of constant offset, contrary to the above curvature. Thus every actual positive focal contact fiber is a singleton, both signed maps have finite fibers, and no great-circle focal arc exists.

For the finite physical hard banks, use the **same exact rational angular parameters** \(t=\epsilon s\), same ideally circular reference centers and actual data of 203 §§3–4. The exponentially flat error proof there used \(\delta(\phi_s)\le \exp(-M²)\) for |\phi_s|≤1/M, just to dominate all fixed finite polynomial-in-M margins. Here \(|t|\le1/M\), even a gives \(t^{-a}≥M^a\), and \(\delta_a(t)\le\exp[-\exp(M^a)]≤\exp(-M²)\) for sufficiently large M. The physical center perturbation is exactly the same radial shift δ_a(t)V(t). Therefore every finite strict sign bank and the sharp profile transfer unchanged. The same rational exact reference powers, exponent-margin certificate and group/filler checks in 203 also certify these new actual nonrational centers, since their actual perturbation is no larger. No separate random geometric approximation or re-simulation is needed for this monotone error comparison.

## 2. Near-quasianalytic derivative bound (all orders)

For completeness the scalar estimate is the same holomorphic flat calculation as 181, with its entire interpolating factor simply equal to one. On 0<t≤T small, take complex |ζ−t|≤c_a t^{a+1} with c_a>0 sufficiently small depending only on a. By the derivative bound for ζ^{-a} on |ζ|≥t/2,
\[
                 |\zeta^{-a}-t^{-a}|\le1/100,\qquad
           \operatorname{Re}\exp(\zeta^{-a})\ge\tfrac12\exp(t^{-a}).
\]
Cauchy's estimate for the holomorphic function exp[−exp(ζ^{-a})] on that circle gives for all m≥0,
\[
      |\delta_a^{(m)}(t)|\le
        m!(c_a t^{a+1})^{-m}\exp[-\tfrac12\exp(t^{-a})] .
\]
For fixed m this tends faster than any power to zero at t↓0, proving by inductive difference quotients smooth extension with all derivatives zero. Since a is even, δ_a is even, so the same holds from the negative side with the same derivative norm bound. Put z=t^{-a}, b_*=1+1/a. Then \(t^{-(a+1)m}=z^{b_*m}\). For m≥1 the derivative of the log of \(z^{b_*m}\exp[-\tfrac12e^z]\) is \(b_*m/z-e^z/2\), negative once \(z\ge\max(1,\ln(2b_*m))\). On z≥T^{-a} its supremum is at most \(\max(T^{-a},1,\ln(2b_*m))^{b_*m}\) (drop the at-most-one exponential factor). Thus there is a constant C with
\[
                    \sup_{|t|\le T}|\delta_a^{(m)}(t)|
                     \le C^{m+1}m!(\ln(e+m))^{b_*m}.
\]
The same local estimate holds in a slightly larger open parameter neighborhood, using ordinary analyticity away from zero. Therefore δ_a belongs to the claimed derivative class with exponent b. Each rational V coordinate has usual analytic bounds C′^{m+1}m! on compact real intervals, and Leibniz's identity gives the corresponding log-weight derivative bound on their product with 1+δ_a: combine the factorials into m!, bound every log factor by \((\ln(e+m))^{bm}\), and absorb the finite sum of exponential factors into C″^{m+1}. The two-dimensional coordinate chart adds a linear x component, so all mixed derivative estimates follow directly (mixed derivatives vanish). For any σ>1 the log weight is eventually bounded by an exponential constant times \((m!)^\sigma\) because ln ln m=o(ln m). This proves the claimed near-quasianalytic and all-Gevrey regularity. No class-specific composition/inverse theorem is required.

## 3. A genuine model-theoretic boundary for the open analytic obstruction

In a polynomially bounded o-minimal structure, a nonzero definable germ f(t) which is positive for all sufficiently small t>0 and flat at zero cannot exist: the definable unary function \(1/f(1/s)\) for large s would grow faster than every fixed power of s, contradicting polynomial boundedness. A nonzero definable flat germ on one side has fixed nonzero sign near zero after shrinking (o-minimal finite zero/sign components), so replacing by its absolute value gives the same argument. This elementary fact does not require the derivative-weight hypotheses.

Therefore the particular full-log counter-mechanism of 203 and this refinement is intrinsically excluded in polynomially bounded definable geometry. In **every** other o-minimal real field expansion, however, it gives an actual counterexample even arbitrarily near the Denjoy–Carleman quasianalytic boundary b=1. A universal necessary positive-focal-fiber condition on tame center surfaces, if formulated across all definable geometric carriers, must at least distinguish these model-theoretic classes. We do **not** infer that polynomial boundedness or quasianalyticity suffices to prove the analytic great-circle necessity conjecture; other nonflat finite-stock hardness mechanisms could exist. Nor is the positive fact of 190 for nonfocal near-QA charts contradicted: our surfaces have an actual focal line (though singleton fibers). The fixed iid sublog theorem for one common radius also remains valid.

The proof is a direct application of Miller's dichotomy, scalar Cauchy bounds from 181 and the physical strict-margin transfer of 203. All exact finite physical controls for the radial error mechanism are already frozen in 203. This corollary uses exactly the same parameter t and supplies a smaller analytic error; no new native-control claim beyond this monotone bound is made.
