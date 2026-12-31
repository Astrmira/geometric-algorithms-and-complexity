# Quantitative Lorentz degeneration is necessary, and optimally conditioned, for projectively approximate axis-ellipse lifts to real 3D balls

This gives a finite calibration theorem and sharp normal form for approximate **projective** lifts. It is compatible with the complete continuous-lift obstruction 134–135 and with known finite-stock saddle/parabolic-cylinder realizations. It does not assert that an arbitrary finite range representation comes with one approximate feature projectivity.

## 1. Fixed calibration bank and exact hypotheses

Let
\[
        \phi(x,y)=(1,x,y,x^2,y^2),\qquad G(P)=(1,P_1,P_2,P_3,|P|^2),
\]
and fix the real symmetric Lorentz matrix L with quadratic form
\[
                     \ell(z)=z_0 z_4-z_1^2-z_2^2-z_3^2.
\]
Thus \(G(P)^T L G(P)=0\) for every actual P∈R³; L has inertia (one positive, four negative) and is nondegenerate. Let \(\mathcal K\) be the two-dimensional linear space of symmetric matrices with forms
\[
             \lambda r_x+\mu r_y,\qquad
             r_x(z)=z_0z_3-z_1^2,\quad r_y(z)=z_0z_4-z_2^2 .
\]
The positive cone \(\mathcal K_+\) means \(\lambda,\mu\ge0\) in this fixed sign convention.

Fix any finite parameter bank p_i=(x_i,y_i) on which the evaluation
\[
             \mathcal E:\operatorname{Sym}_5\to\mathbb R^s,\qquad
                        Q\mapsto(\phi(p_i)^TQ\phi(p_i))_i
\]
has kernel exactly \(\mathcal K\). A simple choice is the 5×5 rectangular grid of any five distinct x coordinates and five distinct y coordinates in a fixed bounded rectangle: polynomial substitution has degree ≤4 in each coordinate, so vanishing on that grid forces an identity by two successive univariate interpolation arguments; the only two monomial duplications are x² and y² as in 134. Thus the evaluation rank is 13. There is no large-stock asymptotic hidden in this calibration.

For ε>0 suppose actual physical points P_i∈R³ and a real invertible homogeneous matrix M are given, with nonzero first coordinates of \(M^{-1}G(P_i)\), such that the **dehomogenized inverse projective images**
\[
     z_i=\frac{M^{-1}G(P_i)}{(M^{-1}G(P_i))_0},\qquad
                        \|z_i-\phi(p_i)\|_2\le\epsilon.             \tag{1}
\]
Thus the comparison is made on the affine chart whose first coordinate is one, not a coordinate difference of unnormalized homogeneous representatives. The signs of the separate normalizing scalars are immaterial for this pure quadric/conditioning statement. The actual constructive converse below uses positive scalars one and preserves signs.

Normalize the pullback form by its operator norm:
\[
                     Q=\frac{M^T L M}{\|M^T L M\|_{\rm op}} .
\]
We prove for small ε, with constants depending on the fixed calibration and norm choices,
\[
\begin{split}
 &\operatorname{dist}_{\rm op}(Q,\mathcal K_+)\le C\epsilon,          \tag{2}\\
 &\sigma_{\min}(Q)\le C\epsilon,\qquad
                    \operatorname{cond}_2(M)\ge c\epsilon^{-1/2}.   \tag{3}
\end{split}
\]
In particular exact ε=0 is impossible on this finite calibration under the hypothesis of a single projective correspondence (1). Every limit of normalized true pullback forms satisfying ε→0 lies on the nonnegative-coefficient pencil \(\lambda,\mu\ge0\) in \(\mathcal K\), not its split-sign or opposite-sign rays. Conversely **every nonzero ray of this cone** is attained as such a limit by smooth actual physical lifts with error Θ(t) and condition Θ(t^-1/2). This matches the exponent in (3), including endpoint rays.

## 2. Quantitative approximation to the pencil and the inertia test

By homogeneity of the physical relation, \(z_i^T Qz_i=0\) for each actual P_i. Since \(\|Q\|_{\rm op}=1\), (1) implies
\[
        |\phi(p_i)^T Q\phi(p_i)|
             \le\epsilon(2\|\phi(p_i)\|+\epsilon)\le C_0\epsilon.
\]
The finite linear evaluation \(\mathcal E\) is injective on the Frobenius orthogonal complement of its kernel \(\mathcal K\). Its minimum norm on the unit sphere of that complement is positive by compactness. Projecting Q onto \(\mathcal K\) and applying this fixed evaluation inverse gives a form
\[
             Q_0=\lambda r_x+\mu r_y,\qquad
                          \|Q-Q_0\|_{\rm op}\le C_1\epsilon.        \tag{4}
\]
The notation here identifies a displayed quadratic with its symmetric matrix. Operator and Frobenius norms are equivalent in this fixed dimension. In particular \(\|Q_0\|_{\rm op}\ge1-C_1\epsilon\).

For clarity, the inertia constraint is stronger than excluding the split-sign pencil interior. In the subspace of coordinates (z_0,z_3,z_4), Q_0 has one positive and one negative eigenvalue of magnitude \(\tfrac12\sqrt{\lambda^2+\mu^2}\), and one zero eigenvalue, if (\lambda,\mu)≠(0,0). On its two orthogonal coordinates z_1,z_2 it is diagonal with eigenvalues −λ,−μ. If λ<0, the coordinate z_1 supplies an additional positive eigenvalue |λ|. The two-dimensional space spanned by it and the positive eigenvector of the cross-block has positive form lower bound at least |λ|/2 on unit vectors (since the block's positive eigenvalue is ≥|λ|/2). Therefore if λ<−2C_1ε, (4) would make Q positive definite on that two-dimensional subspace. This contradicts its fixed one-positive signature under congruence with L. The same argument applies to μ. So
\[
                      \lambda,\mu\ge-2C_1\epsilon.
\]
Replace their negative parts by zero in (4). The extra error is O(ε), because r_x,r_y are fixed matrices, proving (2). Both-negative rays and genuinely mixed-sign rays are excluded in the limit. The result uses the **positive** normalization of the fixed physical L; multiplying its sign by −1 would reverse the chosen orientation of the allowed cone.

Any member of the pencil is singular, with the kernel vector (0,0,0,\mu,−\lambda) when nonzero. Taking such a unit kernel direction in (4) gives \(\sigma_{\min}(Q)\le C_1\epsilon\). On the other hand the product singular-value and norm inequalities give exactly
\[
 \frac{\sigma_{\min}(M^T L M)}{\|M^T L M\|_{\rm op}}
 \ \ge\
 \frac{\sigma_{\min}(L)\sigma_{\min}(M)^2}
      {\|L\|_{\rm op}\|M\|_{\rm op}^2}
 =\frac{\sigma_{\min}(L)}{\|L\|_{\rm op}}\,
      \operatorname{cond}_2(M)^{-2}.                                \tag{5}
\]
The numerator estimate follows also by taking inverses; here all matrices are invertible. Combining the two bounds proves (3). In this coordinate convention the L singular-value ratio is 1/2, although its exact value is immaterial. This is a condition bound for **every** M satisfying the fixed approximation (1); arbitrary further projective or Euclidean-similarity changes of representation cannot evade it while (1) and its normalization remain true. It is not an upper bound on how well-conditioned all successful representations must be.

## 3. Sharp realization of every allowed cone ray by actual ordinary spheres

Fix first λ,μ>0, let \(K=\lambda^2+\mu^2\), \(S(x,y)=\mu x^2-\lambda y^2\). For positive t define a true smooth embedded surface in ordinary R³ by
\[
                     X_t(x,y)=(\sqrt\lambda\,x,\ \sqrt\mu\,y,\
                                              \sqrt t\,S(x,y)).
\]
The coordinates are real physical Cartesian coordinates and the first two already give injectivity and regularity. Define
\[
 \begin{split}
 U_t&=x^2+t\lambda S^2/K,\qquad V_t=y^2+t\mu S^2/K,\\
 z_t&=(1,x,y,U_t,V_t).
 \end{split}
\]
Then \(\mu U_t-\lambda V_t=S\), \(\lambda U_t+\mu V_t=\lambda x^2+\mu y^2+t S^2\).

Let M_t be the explicit homogeneous linear transformation
\[
 M_t z=(z_0,\sqrt\lambda\, z_1,\sqrt\mu\,z_2,\
          \sqrt t(\mu z_3-\lambda z_4),\ \lambda z_3+\mu z_4).
\]
It is invertible (the last two rows are independent and orthogonal on their last two coordinate columns), and
\[
 \begin{split}
     M_t z_t&=G(X_t(x,y)),\\
     \ell(M_t z)&=\lambda r_x(z)+\mu r_y(z)
                                     -t(\mu z_3-\lambda z_4)^2.     \tag{6}
 \end{split}
\]
Thus M_t is an actual approximate projectivity of lifts, with exactly the requested first-coordinate normalization in (1). On a fixed compact domain its error \(\|z_t-\phi\|=t S^2/\sqrt K=O(t)\), and on the fixed calibration bank its maximum is also bounded below by c_{\lambda,\mu}t, since S is not identically zero on that bank: otherwise the quadratic in homogeneous feature coordinates \((\mu z_3-\lambda z_4)^2\) would vanish under the calibration evaluation, contrary to belonging outside its kernel \(\mathcal K\) (it contains a nonzero z_3² or z_4² coefficient). In particular a full 5×5 grid cannot lie in S=0. The singular values of M_t are precisely
\[
             1,\sqrt\lambda,\sqrt\mu,\sqrt{tK},\sqrt K,
\]
because of its disjoint coordinate blocks and orthogonal last rows. Hence its condition is Θ(t^-1/2) for fixed λ,μ>0 as t→0. Equation (6), normalized by its operator norm, tends to the required positive cone ray.

For an endpoint ray λ>0,μ=0 take instead the positive parameters λ fixed, μ=t in the same construction. Likewise the other endpoint uses λ=t, μ fixed. For every positive t the maps are regular, the condition remains Θ(t^-1/2) by the same singular values, the error is O(t) and comparable to t on the calibration bank (the limiting S is respectively −λ y² or μ x², not identically zero there), and the pulled-back forms tend to that endpoint. Thus the entire normalized cone in (2) is attained, and the exponent in (3) is sharp even near its boundary. There is no analogous realization of the excluded sign rays under the approximation (1), by the inertia proof.

## 4. Actual strict finite ellipse traces, and what is new relative to known lifts

For any genuine axis-parallel ellipse written with its actual inside as the negative set of
\[
                       q=A x^2+C y^2+2D x+2E y+F,\quad A,C>0 ,
\]
put for the physical X_t of section 3
\[
 a=(\lambda A+\mu C)/K>0,\quad
 u_1=2D/\sqrt\lambda,\quad u_2=2E/\sqrt\mu,\quad
 u_3=(\mu A-\lambda C)/(\sqrt t\,K),\quad e=F.
\]
A direct coefficient substitution gives
\[
                    a|X_t|^2+u\cdot X_t+e
                              =q(x,y)+a t S(x,y)^2 .                \tag{7}
\]
It is the true ordinary ball power with center \(-u/(2a)\) and radius squared \(|u|^2/(4a^2)-e/a\), positive for sufficiently small t (evaluate at the ellipse center where q<0). The leading coefficient a is positive because λ,μ,A,C are positive. Consequently for any finite parameter stock and finite collection of strict genuine ellipse traces, (7) preserves **every actual sign** on the whole stock for all sufficiently small t. Any finite traces defined with touching boundary can first be strictified by slightly moving the constant of the ellipse inequality in the appropriate direction, preserving positive definiteness and the actual prescribed finite subset. Since a finite stock has only finitely many distinct traces, this applies to its full axis-ellipse range space by selecting a representative strict ellipse for each distinct nontrivial trace. Empty/full traces also admit actual balls.

These finite realizations coexist with 135: they are necessarily a *degenerating* family in (6), and (7) is not a universal exact continuous-domain sign identity for a fixed t>0. For fixed positive rational square choices of λ,μ and positive rational square t, with rational input sites and coefficients the physical coordinates, query centers and radius squared are rational. If the finite input has O(B)-bit strict signs and rational coefficients (the nonzero powers are rational of O(B) bits), choosing t=2^-O(B) sufficiently small preserves the finite signs and costs O(B) bits; take the exponent even to keep \(\sqrt t\) rational. Indeed the coordinate sizes, S² and coefficient ratios of fixed-degree rational expressions are bounded by 2^O(B), and all nonzero input margins are at least 2^-O(B). The bit transfer extrapolates only a given finite axis-ellipse input, not a new short-bit hard bank. If rational radii themselves are needed rather than squared radii, the finite strict comparisons allow the O(B)-bit inward/outward perturbation discussed in 133.

Small-parameter parabolic-cylinder and saddle lifts of strict finite ellipse banks through quartic residuals are already in the user's main research (e.g. the actual quartic remainder in paper/geometric-transversals/chapters/12-cylinder.tex and its referenced lift; a simpler cylinder X=(x,y,ε y²) has the analogous q+Aε²y⁴ power). The novelty of this packet is **not** generic finite strict lift existence. It is the exact positive-penciled classification (2) of every possible normalized quadric limit under one approximate projective correspondence, the calibration-based conditioning lower, and the explicit matching normal forms for every allowed cone ray. The construction shows why a projectively stable finite approximation can evade smooth exact rigidity only by a singular-scale phenomenon.

## 5. Scope and controls

An arbitrary map preserving all ellipse traces of a finite stock is NOT assumed to have a projective comparison matrix M with small error on φ. Neither full finite trace preservation nor bounded point distances alone has been proved to imply (1). In particular the theorem gives no unconditional lower bound on bit height, on true sphere radii or on the amount of geometric degeneration of every finite realization. It applies to those approximate representations which have the explicit common projective-normalization accuracy (1). It also does not classify arbitrary nonlinear approximation methods with different local coordinates across sites.

Physical similarities, homogeneous denominators and target rotations are permitted insofar as one evaluation matrix M realizes (1) in the indicated normalized source chart. The bound constrains that matrix, rather than confusing the operator condition with the unnormalized Euclidean displacement of the physical stock. The sharp construction has physical surface point coordinates perfectly tame in a compact region as t→0, while the inverse homogeneous comparison condition diverges at exactly the proven rate.

The independent exact controls verify the 25-node evaluation kernel rank, matrices with the explicit Lorentz pencil limits, the sign/inertia obstruction for negative coefficients using positive two-dimensional witness planes, actual physical lifts (6) at rational square scales, the exact ordinary-ball powers and signs (7), and singular-value-squared bounds for the explicit matrices (including endpoint paths). They do not simulate a generic finite approximate map satisfying (1), and no claim of such generality is made.
