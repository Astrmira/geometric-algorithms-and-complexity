# A convex metric bridge from affine cap witnesses to true sphere and ball geometry

## Exact fixed-ray feasibility

Let \(x_1,\ldots,x_n\in\mathbb R^d\) be distinct affine labels, including if desired one additional distinguished label \(p\) that must lie outside all requested caps. Suppose a finite family of desired exact signed traces is supplied with actual strict affine score witnesses
\[
 \ell_j(x)=a_j\cdot x+b_j,\qquad \sigma_{ji}\ell_j(x_i)>0,
\]
where each \(\sigma_{ji}\) is \(+1\) or \(-1\), and all signs at the optional pole are negative. Fix a center \(c\ne x_i\), and assume the rays \(v_i=x_i-c\) are distinct up to *positive* multiple, so radial projection will not identify labels.

Along each positive ray the retention of all these particular witnesses is exactly the finite linear inequality system in its radius parameter \(t\):
\[
 t>0,\qquad \sigma_{ji}\big(\ell_j(c)+t(a_j\cdot v_i)\big)>0\quad\text{for all }j.
\]
The intersection is an open interval \((L_i,U_i)\subset(0,\infty)\), where zero and infinity are allowed as endpoints. The original stock witnesses imply \(L_i<1<U_i\). The interval is computed exactly from slopes and intercepts: positive slope contributes a strict lower bound, negative slope a strict upper bound, and zero slope requires strictly positive intercept.

For a positive-definite real symmetric matrix \(Q\), the ellipsoid
\[
 E_Q=\{y:(y-c)^TQ(y-c)=1\}
\]
meets this ray at the unique parameter \(t_i=(v_i^TQv_i)^{-1/2}\). Consequently there exists a common centered ellipsoid with all these radial intersections preserving the **same prescribed witnesses** if and only if the following strict convex metric system is feasible:
\[
 Q\succ0,\qquad U_i^{-2}<v_i^TQv_i<L_i^{-2}\quad(1\le i\le n),
\]
with no lower inequality if \(U_i=\infty\), and no upper inequality if \(L_i=0\). Each finite bound is linear in the entries of \(Q\): it is the pairing of \(Q\) with the rank-one matrix \(v_i v_i^T\). The equivalence follows directly by inverting positive scalars, and not by approximating a quadratic equality. It is an exact fixed-center, fixed-ray, fixed-witness criterion, not a necessary condition for arbitrary ellipsoid realizations using different witnesses or different rays.

The feasible set is the intersection of the open positive-definite cone with finitely many open slabs in the \(d(d+1)/2\)-dimensional vector space of symmetric matrices. Thus if infeasible, Helly's theorem applied to the finite family of sets (each site's slab intersected with the positive-definite cone) gives an infeasible subfamily of at most \(d(d+1)/2+1\) labels. In dimension four the metric variables number ten and the Helly threshold is eleven labels. Rational input yields rational interval ends and linear data; any feasible real matrix admits a feasible rational matrix because all inequalities and positive definiteness are strict. This is a convex feasibility problem with an exact geometric interpretation; the claim does not depend on numerical SDP convergence.

Apply the nonsingular affine map \(Q^{1/2}(y-c)\) to the resulting ellipsoid points. All labels now lie on the unit sphere, all original requested cap signs persist after transforming their affine witnesses, and all labels remain distinct. If a pole was requested, rotate it to north, remove it, then stereographically project the other labels. Every requested strict affine cap pulls back to a strict ordinary ball in \(\mathbb R^{d-1}\), because the strict negative score at the pole ensures a negative quadratic coefficient in the inverse stereographic formula. Nonempty requested traces imply a positive squared radius. In particular, an affine covering certificate of three-point caps hitting all five-subsets, with a common excluded pole, plus a feasible metric system would give the corresponding true ordinary-ball obstruction. The present theorem supplies a conversion/obstruction step, **not** a claim that such a cap covering or this feasible metric always exists.

## An exact non-quadric control from the real seven-hole stock

Take the sixteen integer coordinates \(P_i\) in the main branch's "Sixteen sites with seven holes" appendix, and rescale physical coordinates by \(K=10^7\). The homogeneous coordinates of their inverse stereographic points are
\[
 r_i=(2KP_{i1},2KP_{i2},2KP_{i3},\|P_i\|^2-K^2,\|P_i\|^2+K^2).
\]
The first four coordinates divided by the last form a unit point \(X_i\in\mathbb R^4\). Add the north pole \(X_{16}=(0,0,0,1)\). The accompanying exact input supplies 208 integer affine score witnesses, one for **every** true ordinary three-point ball trace of the base sixteen points, each strictly excluding this pole. An independent full affine-power bank recomputes all 2,380 four-row support choices of the 17 homogeneous rows (both signed cofactor orientations); the union of compatible strict signs on the weakly feasible extreme rays gives the exact strict catalogue, since the sign cone is pointed and their sum can be made strict on every label. This bank equals the given 208 masks.

Use the diagonal anisotropy \(A=\operatorname{diag}(5,2,1,1)\) and the distinct rational radial factors
\[
 \rho_i=1+\frac{i^2+1}{296009351}\quad (i=0,\ldots,16),
 \qquad Y_i=\rho_i A X_i.
\]
The largest radial change is \(257/296009351\). The raw seventeen \(Y_i\) do **not** lie on any common nonzero affine quadric: their 17-by-15 quadratic design matrix, with columns the ten degree-two coordinate monomials, four linear coordinates, and constant one, has rank 15 modulo the prime 1,000,000,007 after rational denominators are reduced modulo that prime. Each denominator is invertible there. A nonzero maximal-rank minor modulo the prime is a nonzero rational minor, so the full rational matrix has rank 15. In particular these raw points are not already a common ellipsoid.

For a base witness with coefficients \((a,b)\), use the transformed affine score \((A^{-T}a,b)\) on the raw points. The input's strict score margins are checked exactly for every requested trace and all seventeen labels, giving 3,536 raw sign comparisons. The rays out of center zero are distinct because inverse anisotropy and positive normalization give the original distinct unit points. The strict retention intervals for these same witnesses are computed and checked on the seventeen rays.

Now choose
\[
 Q=A^{-T}A^{-1}=\operatorname{diag}(1/25,1/4,1,1).
\]
Then \(Y_i^T QY_i=\rho_i^2\), so the metric ray parameters are exactly \(1/\rho_i\). The replay checks both strict interval constraints (also in their original linear metric form) for every ray, and 3,536 exact sign inequalities after the radial transformation \(Y_i/\rho_i=A X_i\). Thus the prescribed traces survive despite non-quadric raw input. Applying \(A^{-1}\) sends them to the original actual unit sphere and north pole.

For an additional fully physical control, the integer affine witness \((a_1,a_2,a_3,a_4,b)\) on that sphere gives the ordinary quadratic score
\[
 -(\gamma)\|p\|^2+2(a_1,a_2,a_3)\cdot p+(b-a_4),\qquad
 \gamma=-(a_4+b)>0 .
\]
Its center is \((a_1,a_2,a_3)/\gamma\) and squared radius is the center norm squared plus \((b-a_4)/\gamma\). The checker verifies strictly positive squared radius and all 3,328 exact point/ball power comparisons (208 witnesses times sixteen physical labels), on the explicit rational \(P_i/K\).

## Ordinary unit-sphere radial normalization is not a sufficient substitute

For comparison, radially normalize each raw point by its ordinary Euclidean norm instead of selecting the above metric. The positive radial factors cancel. The resulting sphere points are the directions of \(A X_i\), with north unchanged. The verified true base triple of mask 16642 cannot be a strict affine cap on this new sphere stock, even before imposing the pole condition.

The obstruction is the six labels \(K_0=(2,7,8,13,14,15)\). Their affine dependence coefficients, the alternating five-row determinants, have the exact nonzero signs \((-,-,+,-,+,-)\) after Euclidean radial normalization. The positive side is mask 16640 and is precisely the intersection of triple 16642 with these six labels. Therefore any strict score separating that triple from the other labels on this sphere would strictly contradict the affine relation. These determinant signs are independently checked by rational interval arithmetic: each normalized coordinate is an integer numerator divided by an integer squared-norm square root, enclosed using integer square root at 100-bit denominator, and each five-row determinant interval is evaluated by the full permutation expansion. All six exclude zero. Thus the missing trace is a mathematically certified loss, not just a numerical comparison.

The metric conversion retains all 208 selected true ordinary ball traces whereas naive Euclidean radial projection loses at least one. This is a structural bridge for exploring affine cap-witness designs and testing their conversion to ordinary balls. It gives no new unrestricted H16 value, no assertion about all possible extra traces on the raw non-quadric stock, and no claim of superiority on every input.

## Replay

Run `python3 verify.py` with the attached `input.json` and assertions enabled. It uses only the standard library (exact integer permutation determinants, rational comparisons, interval products, modular Gaussian elimination) and independently rebuilds the stated bank and all geometric controls. The replay summary is in `replay.txt`.
