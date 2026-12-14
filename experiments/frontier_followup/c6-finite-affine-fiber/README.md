# Finite strict support lower bound for affine stereo fibers

This proof sharpens the finite result in the companion shared-support/scalarization packet for an architectural class, not for arbitrary finite sign encoders. For fixed \(s\ge1\), put \(r=3s+3\). A fully finite integer panel forces ambient affine-support dimension at least \(r-1=3s+2\) for:
* arbitrary shared spherical embeddings whose inverse stereographic point coordinates are affine in the vertical label on each base fiber, \(P_i(y)=u_i+yv_i\), with completely arbitrary fiber constants and directions \(u_i,v_i\in\mathbf R^{d-1}\);
* more broadly, any shared sign representation which, after a fixed positive row factor, has per-fiber polynomial scores \(a_p b_i y^2+B_{ip}y+C_{ip}\) with common \(b_i>0\), arbitrary \(B,C\), and no bound on the scores or their positive margins.

In fact an arbitrary sphere affine score, multiplied by the positive \(1+\|P_i(y)\|^2\), has this form: its \(y^2\) coefficient is a curve-wide scalar times \(\|v_i\|^2\). A zero \(v_i\) cannot distinguish a graph contact from its immediate off-graph neighbors. We use no analytic assumptions about how \(u_i,v_i\) vary with \(i\).

## Explicit finite panel and proof

Use \(2s+1\) fixed distinct positive integer base sites \(x_i\), e.g. \(i=1,\ldots,2s+1\), and these \(r\) polynomials:
\[
 {\cal P}=\{0\}\ \cup\ \{\pm x^j:0\le j\le s\}
       \ \cup\ \{x^j+x^{j+1}:0\le j<s\}.
\]
The actual curve columns are \(p_R=Rp\) for positive integer \(R\). At each site include \(y=0,R,2R\) and, for every column, the three values \(Rp(x_i)-1, Rp(x_i), Rp(x_i)+1\). These are all genuine finite integer sites. A score must be zero exactly at its graph and strictly positive on all other tested sites.

At a graph ordinate \(z=Rp(x_i)\), any quadratic with positive values at \(z\pm1\) and zero at \(z\) has positive leading coefficient. Normalize by \(a_p b_i\), legitimate positive row/column scalings. The exact normalized score is then \((y-z)^2+e_{ip}(y-z)\), \(|e_{ip}|<1\). Evaluate at \(y=Rt,\ t=0,1,2\), and divide by \(R^2\). Its entry is uniformly \((t-p(x_i))^2+e_{ip}(t-p(x_i))/R\). This approximate square matrix is a necessary consequence of the incidence, not any assumption that the encoder approximated distances or decided on a single shared numerical metric.

The reference matrix of exact integer squares has full column rank \(r\). Indeed the column for zero gives \(t^2\); the difference of functions for \(\pm x^j\) extracts \(t x^j\); their average minus the zero column extracts \(x^{2j}\). Subtract the two individual squares and add the zero column in the adjacent-monomial sum case to extract \(2x^{2j+1}\). These \(r\) row functions are independent on the \(2s+1\) by three evaluation grid, first comparing coefficients of the quadratic in \(t\), then interpolating in \(x\). Select a nonzero \(r\times r\) minor, of integer determinant magnitude at least one. Put \(\rho=\max |t-p(x_i)|\), \(M=\rho^2\) on the fixed small panel. For \(R\ge\rho\), every perturbed entry has magnitude at most \(M+1\), and determinant telescoping gives error at most \(r\,r!(M+1)^{r-1}\rho/R\). Thus the explicit finite choice
\[
     R>2r\,r!\,(M+1)^r
\]
preserves this minor, uniformly in every allowed embedding and sign-realization. Any real affine score matrix on a \(d\)-dimensional common feature map has rank at most \(d+1\); the positive row and column factors do not alter rank. Therefore this panel forces \(d\ge3s+2\).

For a robust version suppose after positive separable normalization the score profiles are \(C^2\) on intervals covering their own contact, its two unit neighbors, and the three scaled test ordinates, with \(|f''-2|\le\eta\). Then those signs force \(|f'(z)|\le1+\eta/2\) by Taylor's formula at \(z\pm1\). The square-matrix error is at most \((1+\eta/2)\rho/R+\eta\rho^2/2\). The same determinant bound applies when this error is less than \(\min(1,1/[2r\,r!(M+1)^{r-1}])\). This is a non-quadratic curvature-controlled extension, not a fixed-margin condition.

## Tightness in the finite affine-fiber architecture and limits

The companion rational scalar pencil achieves \(3s+2\) dimensions with affine vertical coordinates before stereography. For any number \(c\) of finite rational output channels, the earlier balanced-radix scalarization is itself linear in the \(c\)-vector vertical label before the pencil, so it remains in that affine-fiber class. Conversely one can embed the test panel in any one coordinate with the other output coordinates identically zero; restricting an arbitrary affine vector-fiber map to that line gives this same lower bound. Thus \(3s+2\) is the sharp worst-case finite dimension **within the affine-fiber class**, even with several vector channels and arbitrary Euclidean geometry of individual fiber lines. No assumption of comparably spaced coordinates across different fibers was used. This does not prove a lower bound for nonlinear or unrelated finite embeddings or close the unconditional diagonal gap \([2s+2,3s+2]\). The compact continuous dimension result in the earlier packet is logically separate. There is no new vanishing-independent-fraction exponent.

Run `python -B check.py`: exact rational controls choose invertible minors for degrees 1 through 5 and independently check an explicit alternating perturbation of the tolerated finite form. The proof handles every allowed perturbation and all \(s\); the numerical controls are not the lower bound.
