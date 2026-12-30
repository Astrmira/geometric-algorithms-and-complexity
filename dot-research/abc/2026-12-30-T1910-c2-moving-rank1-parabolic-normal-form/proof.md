# Exact moving rank-one tangent normal form: two residual ordinates and a finite parabolic multiplication table

This is a uniform structural reduction for the last genuine two-dimensional tangent-kernel limit. Unlike the earlier fixed-system parabolic chart, it applies to arbitrary nearby moving rank-four sphere evaluation complements, not just systems sharing the same plane or tangent directions. It uses the actual unrescaled physical score, retaining the true separation margin. It does **not** prove the remaining abstract parabolic net endpoint.

## 1. A uniformly nondegenerate moving affine plane

Let the limiting zero be \(x_0\in S^3\). Write \(X_0=(1,x_0)\) in \(\mathbb R^5\), \(V(x)=XX^{\mathsf T}\), and suppose the rank-four \(W_0\) has exact two-dimensional tangent kernel \(K=\operatorname{span}(v,w)\) with compressed remaining line \(\mathbb R\tilde v\tilde v^{\mathsf T}\) for a unit tangent \(v\). By the exact second-jet compatibility from **c2_rank4_exceptional_strata**, it has basis
\[
W_0=\operatorname{span}\{V_0,DV(v),DV(w),V_2\},\qquad
V_2=\tilde v\tilde v^{\mathsf T}+DV(A),\quad x_0\cdot A=-1/2.
\]
Here \(A\) is the true second coefficient of the local exceptional sphere graph, and changing it by a combination of \(v,w\) does not change this space.

The first-column map \(M\mapsto Me_0\) has rank four on \(W_0\): the images are \(X_0,\tilde v,\tilde w,\tilde A\), independent because the first has nonzero homogeneous coordinate and \(A\) has nonzero radial component. Thus for *every* nearby four-dimensional \(W\) this map still has rank four. Put
\[
U_W=\{Me_0:M\in W\}\subset\mathbb R^5.
\]
Choose a continuous unit normal to this four-space, oriented near its limiting normal. Its spatial coefficient has norm bounded below, because the limiting affine restriction vanishes at \(x_0\) and is nonzero. Normalize it to write the unique affine row as \(n_W\cdot x-d_W\), \(\|n_W\|=1\). Equivalently the normal of \(U_W\) is proportional to \((-d_W,n_W)\). Every \(M\in W\) obeys this first-column equation. Consequently for actual sphere sites of residual \(\delta=\operatorname{dist}(V(x),W)\),
\[
|n_W\cdot x-d_W|\le C\delta
\tag{1}
\]
uniformly in this neighborhood.

At the limit \(n_0\) annihilates \(v,w\) and \(A\), and \(n_0\cdot x_0=d_0\). Its component in the missing tangent direction is nonzero: were it zero it would be proportional to \(x_0\), contradicting \(x_0\cdot A=-1/2\). Thus \(|d_0|<1\), so
\[
r_W=\sqrt{1-d_W^2}\ge c_{W_0}>0 .
\tag{2}
\]
The moving affine plane \(P_W=\{x:n_W\cdot x=d_W\}\) intersects the unit sphere in a noncollapsed two-sphere. Neither the plane nor its radius was assumed fixed.

## 2. Actual moving stereographic keys with only a scalar plane-height error

Choose \(e_3(W)\) by projecting \(x_0\) onto \(n_W^\perp\) and normalizing. Then
\[
x_+(W)=d_Wn_W+r_We_3(W)\longrightarrow x_0.
\]
Take the opposite point on that two-sphere,
\(x_-(W)=d_W n_W-r_W e_3(W)\),
as the stereographic pole of the **full** \(S^3\). Write \(a_W=-x_-(W)=-d_Wn_W+r_W e_3(W)\). Choose a continuous orthonormal tangent frame \(e_1,e_2,e_h\) perpendicular to \(a_W\), where
\[
e_h=(n_W+d_W a_W)/r_W
\]
and \(e_1,e_2\) span the complement of \(n_W,e_3(W)\), tending to \(v,w\) at the limit. For any nearby actual sphere point the full stereographic coordinate is
\[
\zeta=u e_1+v_{\!k}e_2+(d_W/r_W+z)e_h,\qquad
x=\frac{2\zeta+(1-\|\zeta\|^2)a_W}{D},
\quad D=1+\|\zeta\|^2 .
\tag{3}
\]
Here \(v_{\!k}\) denotes the second *key*, distinguished from the original tangent vector \(v\). The inverse chart is regular at \(x_+(W)\), with denominator \(1+a_W\cdot x_+(W)=2r_W^2\) bounded below. On our fixed local neighborhood all coefficients and \(D\) are bounded. By direct substitution,
\[
n_W\cdot x-d_W=\frac{2r_W z}{D}.
\tag{4}
\]
Thus the actual scalar \(z=O(\delta)\). Crucially, setting \(z=0\) preserves both actual keys \(u,v_{\!k}\). Let \(x'\) be that point on the affine plane two-sphere. The bounded chart derivatives give \(\|x-x'\|\le C\delta\). This is a genuine moving-coordinate statement, not substitution of fictitious projected target labels into the original tests.

For the projected point let \(L=u^2+v_{\!k}^2\), \(D_0=1+(d_W/r_W)^2+L\), and \(Z=(1,u,v_{\!k},L)\in\mathbb R^4\). There is a fixed linear isomorphism \(J_W:\mathbb R^4\to U_W\) with uniformly bounded norm and inverse such that
\[
D_0(1,x')=J_W Z.
\tag{5}
\]
Indeed expanding the numerator of (3) with \(z=0\) gives four independent affine coefficients of \(1,u,v_{\!k},L\); their homogeneous vectors lie in the plane \(n_W\cdot Y_{\mathrm{sp}}=d_W Y_0\), exactly \(U_W\). The constant and \(L\) columns are independent as their sum/difference have nonparallel homogeneous and radial parts, and the two tangent columns are independent perpendicular spatial vectors. Alternatively invert the affine chart numerator: its four scalar basis functions \(1,u,v_{\!k},L\) are independent, and the affine restrictions on the noncollapsed two-sphere have dimension four. Choose a bounded continuous left inverse \(J_W^\dagger\) on all of \(\mathbb R^5\), e.g. the Euclidean pseudoinverse.

## 3. A uniformly conditioned four-pivot graph

Pull the evaluation space \(W\) back by this left inverse:
\[
\widehat W=\{J_W^\dagger M(J_W^\dagger)^{\mathsf T}:M\in W\}\subset\operatorname{Sym}(\mathbb R^4).
\]
The rank remains four near the fixed limit, as the limit is contained in the symmetric square of its affine four-space. For any actual local site, by \(\|x-x'\|=O(\delta)\), Lipschitzness of quadratic evaluation, and (5), 
\[
\operatorname{dist}(ZZ^{\mathsf T},\widehat W)\le C\delta.
\tag{6}
\]
This argument only needs the image space. It does not assume that the pullback of an arbitrary moving \(W\) lies exactly in the sphere-relation hyperplane of the projected two-sphere.

The four entry coordinates \(M_{00},M_{01},M_{02},M_{03}\) form a uniformly invertible pivot on \(\widehat W\). At the limit, expand the exact sphere-plane parametrization near \(u=v_{\!k}=0\). Its zero and first tangent evaluation jets span \(V_0,DV(v),DV(w)\). Its second coefficient in the \(u\) direction belongs to \(W_0\): its physical coefficient modulo \(K\) is the same \(A\) up to the tangent scaling, since the sphere constraint fixes the radial coefficient and the affine plane constraint (whose derivative in the missing tangent is nonzero) fixes the other coefficient. Multiplication by \(D_0^2\) and the fixed invertible pullback change these leading jets by triangular lower-jet combinations. Their span in \(Z\) coordinates is therefore exactly
\[
E_{00},\quad E_{01}+E_{10},\quad E_{02}+E_{20},
\quad E_{03}+E_{30}+E_{11}.
\tag{7}
\]
Here \(E_{ij}\) are elementary matrix units. In each of these four matrices the corresponding pivot coordinate is one and the other three are zero. Invertibility persists for all nearby \(\widehat W\), with a uniformly bounded inverse.

As a result, \(ZZ^{\mathsf T}\) lies within \(O(\delta)\) of the unique vector in \(\widehat W\) with its four exact pivot coordinates \((1,u,v_{\!k},L)\). This follows by taking any nearest vector from (6), comparing its pivot coordinates with the actual pivots, and applying the bounded inverse of the pivot projection to correct those coordinates. Every other entry is therefore a fixed linear form in these pivots with error \(O(\delta)\). In particular there are five small coefficient rows, tending to zero at \(W_0\), with
\[
\begin{array}{rcl}
u v_{\!k}&=&\ell_1(1,u,v_{\!k},L)+O(\delta),\\
v_{\!k}^{\,2}&=&\ell_2(1,u,v_{\!k},L)+O(\delta),\\
u L&=&\ell_3(1,u,v_{\!k},L)+O(\delta),\\
v_{\!k} L&=&\ell_4(1,u,v_{\!k},L)+O(\delta),\\
L^2&=&\ell_5(1,u,v_{\!k},L)+O(\delta).
\end{array}
\tag{8}
\]
At the limit these coordinates vanish on every basis vector (7). Continuity gives their coefficient smallness without needing any relation between \(W-W_0\) and the individual site residuals.

Write \(\ell_2=a_0+a_1u+a_2v_{\!k}+a_3L\). Since \(L=u^2+v_{\!k}^2\), and \(|a_3|\le1/2\) in a fixed small neighborhood, solve for
\[
L=\alpha u^2+\beta_0+\beta_1u+\beta_2v_{\!k}+e_L,\qquad
\alpha=(1-a_3)^{-1},\quad \beta_j=a_j/(1-a_3),\quad |e_L|\le C\delta.
\tag{9}
\]
Here \(\alpha\to1,\ \beta_j\to0\). The error is an actual deterministic scalar calculated from the two keys, not a free replacement of that key.

## 4. Exact physical score reduction, with two ordinates and a shared curvature coefficient

Consider any actual separated affine test \(n_q\cdot x-k\) with \(\|n_q\|\le1\). If both signs occur on the stock, \(|k|\le1\) since the physical stock lies on the unit sphere. Whole-stock hits may be handled with one arbitrary label; empty traces need not be hit. Multiply the actual score by the true positive denominator \(D\) in (3). Then the score is exactly
\[
D(n_q\cdot x-k)
=\lambda_0+\lambda_1u+\lambda_2v_{\!k}
+\lambda_3 z+C(L+z^2),
\tag{10}
\]
for coefficients of uniformly bounded absolute value. Explicitly \(C=-n_q\cdot a_W-k\), and the linear \(z\) coefficient includes the term \(2(d_W/r_W)C\) from the squared stereographic norm; the coefficients of \(L\) and \(z^2\) are identical. No replacement denominator has been used.

Use (9), set \(H_1=z\) and \(H_2=(e_L+z^2)/\alpha\), and absorb its affine terms into the original score coefficients. Thus every actual score has exactly the form
\[
\boxed{\quad
D(n_q\cdot x-k)=A u+B v_{\!k}+ C_*(u^2+H_2)+D_*H_1+K_*,
\quad |H_1|+|H_2|\le C_0\delta .
\quad}
\tag{11}
\]
Here \(C_*=\alpha C\), all coefficients are bounded by constants depending only on the fixed limit neighborhood, and the two error ordinates are fixed by the actual stock and moving system. They do not depend on the query. The transformed margin on any actual site is at least the original \(\gamma\), since \(D\ge1\). This is significantly more structured than a generic four-dimensional vector-noise reduction: there are just two small scalar ordinates, and the second small ordinate shares the **same coefficient as the parabolic key \(u^2\)**. In fact \(H_2\) is the specific near-parabolic quadratic expression in the actual keys and \(z^2\) given by (9).

Consequently a uniformly linear mean-net theorem for the abstract score family
\[
A t+B q+C(t^2+H_2)+D H_1-k,
\qquad |C|,|D|\le C_{\max},\qquad
\mathbb E(|H_1|+|H_2|)=O(\gamma)
\tag{12}
\]
at margin \(\gamma\), even with unrestricted base keys and affine coefficients, would resolve the local moving rank-one tangent compressed case. It could be weaker still if it used the additional multiplication-table restrictions below. The scalar-height case \(H_2=0\) was already shown to transfer *in the opposite direction* from arbitrary finite banks into an actual fixed exceptional \(W_0\) by **c2_fixed_parabolic_mean_height_transfer** to arbitrarily fine physical precision. That transfer and (11) give a precise common core, not an asserted equivalence to arbitrary independently varying two-noise scores. No extra moving-system rank-one blow-up analysis is required if (12) itself can be solved.

## 5. The actual approximate finite parabolic multiplication algebra

The same pivot identities give more information than (11). Use (9) in (8), with bounded local keys and all little coefficients tending to zero. Then each of
\[
u v_{\!k},\quad v_{\!k}^{\,2},\quad u^3,\quad u^2 v_{\!k},\quad u^4
\tag{13}
\]
is a fixed linear combination of \(1,u,v_{\!k},u^2\) with coefficients tending to zero as \(W\to W_0\), and with uniform error \(O(\delta)\) on actual sites. For clarity, the first two follow immediately from substitution. For the third, expand
\[
uL=\alpha u^3+\beta_0u+\beta_1u^2+\beta_2u v_{\!k}+u e_L,
\]
substitute its row from (8), then the first product relation and divide by bounded nonzero \(\alpha\). The fourth follows from the identical expansion of \(v_{\!k}L\), using the first two product relations. For the last, expand
\[
L^2=\alpha^2u^4+2\alpha u^2(\beta_0+\beta_1u+\beta_2v_{\!k})
+(\beta_0+\beta_1u+\beta_2v_{\!k})^2+O(\delta)
\]
and substitute all earlier products; divide by \(\alpha^2\). Every error multiplier is uniformly bounded, even when the moving coefficients tend to zero at unrelated rates.

In particular the actual vector \(F_i=(1,u_i,v_{\!k,i},u_i^2)\) satisfies approximate right-eigenvector systems
\[
M_u F_i-u_i F_i=O(\delta_i),\qquad
M_v F_i-v_{\!k,i}F_i=O(\delta_i),
\tag{14}
\]
with fixed bounded real four-by-four matrices determined by the moving system: their rows are the reductions of \(u\) and \(v_{\!k}\) multiplied by every basis entry, using (13). At the exact limit these matrices are the multiplication-by-coordinates maps of the four-dimensional nonreduced algebra
\[
\mathbb R[u,v_{\!k}]/(u v_{\!k},\,v_{\!k}^2,\,u^3).
\]
Its \(u\)-multiplication has a Jordan chain of length three and one remaining zero direction; its \(v_{\!k}\)-multiplication has a single nonzero off-diagonal entry. For the moving matrices no exact commutativity or simultaneous self-adjointness is asserted. On actual site vectors their commutator is \(O(\delta)\), by applying (14), its bounded matrix norms and bounded key values. The same holds for product polynomial relations if both sides are interpreted by their approximate evaluation. This is a robust finite algebra normal form, rather than an assertion that the moving system is a true four-point algebra.

For exact solutions of all these equations, multiplication reduction shows that every polynomial restriction is in the span of the four basis functions. Any five distinct key pairs can be separated by affine-product interpolants, so there are at most four exact sites in the chart. This recovers the earlier exact-zero bound from the explicit algebra; it does not control approximate cluster number at arbitrary residual scale without further work.

## 6. Independent exact controls

The replay constructs actual nearby rank-four evaluation complements using the explicit four pivot vectors (7), arbitrary small coefficients in the five other monomials and a genuinely moving affine plane with nonzero rational stereographic displacement. It includes small evaluation-matrix components with zero first column outside that affine four-space, so the full moving \(W\) need not lie in its symmetric square. Exact rational sphere sites are built using the true full stereographic parameter \(z\ne0\). It checks the actual squared distance residual by the exact augmented-Gram determinant divided by the four-by-four basis Gram determinant, not by assuming the residual is an external noise label. The true moving normal row and projected keys, pivot coefficients, five approximate relations, shared-coefficient score identity (11), and error bounds against the actual residual are verified in exact arithmetic. The same replay includes two additional nontrivial moving orientations of the affine plane and independent signs of the perturbations, using rational orthogonal frames and the same identities. As in all previous moving results, these are finite independent controls of the algebraic proof, not evidence that the remaining mean-net theorem has already been established.
