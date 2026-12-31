# A5: unrestricted row-mass covariance obstruction to multiple dimension savings

## Theorem, scope and new obstruction

Fix h≥1 and r≥2, m=r+1, and use the sharp unit-vector multipartite family with c dominant M=K+h parts plus a K-sized part. Let δ=1/(2M−1), a=(M−1)δ, b=Mδ. A saving of r means free dimension≤K−m. Consider any sequence of actual such realizations with K→∞ and α_K=c h²/K→α finite. Define the nonnegative relative heights x_i=s_i/S, θ_K=2sqrt(b)S/(hδ), and A_K=α_K θ_K²/4 as in previous packets. Define the physical defects

       E_old=||sum W_i||²/(Kδ),
       E_slack=sum_{i≠j}(a−y_i·y_j)/(Kδ).

Pass to a subsequence with limiting θ,A,E_old,E_slack (all scalar). Then if h≤4r,

       A + E_old + E_slack ≥ m = r+1.

This conclusion holds **without** the vanishing-defect restriction of the preceding spectral staircase. In particular, for h≤m,

       liminf_K c_min(K,h,r) h²/K > 4m.

The earlier row-dependence bound h+4r, first-saving separation and physical upper remain valid. This new lower genuinely improves the fixed-r bounds notably for small h (h=1,2,3); it does not give the complete fixed-r staircase. All statements concern actual Euclidean unit-vector geometries, not arbitrary Gram-relaxation input.

The underlying principle is that a weighted categorical covariance, built from the combined nonnegative old second moment and physical smaller-pair slack, must support an r-dimensional subspace above threshold. Its r-th eigenvalue has an exact universal cap 1/(r+1).

## 1. Exact row-mass kernel identity

As in the previous saturated spectral packet, decompose each actual smaller vector y_i=(sqrt(b)+s_i)e+W_i+z_i with s_i≥0; S=sum s_i>0 for any saving. The old simplex-frame scores define nonnegative C_i(t)=x_i+W_i·f_t/(sqrt(b)S) on uniformly sampled old coordinates t, and T=sum C_i, E C=x, E T=1. Write B_{ij}=a−y_i·y_j≥0 for i≠j, B_ii=0. Let G be the smaller free Gram matrix, and set, with finite-K symbols,

       ξ=S²/(Kδ),  ρ=M/K,
       A=cM ξ=α_K θ²/4,
       E=E_old+E_slack,
       M₀=A E_t(C C^T)+B/(Kδ),
       R=1^T M₀ 1=A+E,
       u=M₀ 1,  w=u/R,
       q=A−hθ/2−ξ,  d=u−q x.

M₀ is symmetric entrywise nonnegative; it need not be positive semidefinite because the physical slack is off-diagonal. All row masses u_i≥0, and w is a probability vector. The exact identities follow from the old Gram formula and the full energy budget:

       WW^T/(Kδ)=A[E_t(C C^T)−xx^T],
       E_old=A Var(T),
       E+||sum z||²/(Kδ)+ξ=h(1−θ).

The explicit normalized free Gram is

       G/(Kδ)=ρ I−(1/K)11^T
                  −(hθ/(2K))(x1^T+1x^T)
                  −M₀+(A−ξ)xx^T.

Let V={v:1^T v=0,Gv=0}, dimension≥r. For v∈V,

       ρ||v||² = v^T M₀v−(A−ξ)(x^Tv)²,
       u^T v = q x^T v.                                       (1)

The second identity is v^T G1=0; all constant-vector terms vanish. In particular d⊥V exactly, regardless of the defect. Nonnegative symmetry gives v^T M₀v≤v^T D_u v by pairing symmetric entries and using 2v_i v_j≤v_i²+v_j². Therefore for every v∈V,

       v^T(D_w−ww^T)v
        ≥ (ρ/R)||v||² + [(A−ξ)/R−q²/R²](x^Tv)².              (2)

This uses no division by q and applies even q=0 or q<0. Also A−ξ≥0 exactly since cM≥1.

## 2. Universal categorical covariance eigenvalue cap

Lemma. For any finite probability vector w (zeros allowed), the symmetric covariance C_w=D_w−ww^T has r-th largest eigenvalue at most 1/(r+1). Equivalently, every r-dimensional linear subspace contains a unit vector whose C_w quadratic form is at most 1/(r+1).

Proof. Take any t>1/(r+1) avoiding finitely many w_i. The diagonal D₀=D_w−tI is nonsingular. Let H={i:w_i>t}; it has at most r elements. If |H|<r, subtracting the positive semidefinite ww^T cannot increase the number of strictly positive eigenvalues of D₀, so C_w−tI has positive index at most r−1.

If |H|=r, put L=sum_{i∉H}w_i. Then L< t because sum_H>rt and (r+1)t>1. The inverse-diagonal expression is

       Q=w^T D₀^{-1}w = sum_{H} w_i²/(w_i−t)
                          −sum_{not H} w_i²/(t−w_i).

By weighted Cauchy the heavy contribution is at least (1−L)²/(1−L−rt); its denominator is positive and ≤t−L. The negative contribution has magnitude at most L²/(t−L), because each light w_i≤L and sum light squares≤L². Consequently

       Q≥(1−2L)/(t−L)>1,

since L<1−rt≤1−t. This establishes strict Q>1.

The vector g=D₀^{-1}w has D₀ quadratic value Q>0. It is D₀-orthogonal to w^⊥; hence the nonsingular D₀ form splits into this one positive direction and its complement of positive index r−1. The same splitting is orthogonal for D₀−ww^T, and g in that form has value Q−Q²<0. On w^⊥ the form is unchanged. Thus its positive index is exactly r−1. In either case no r-dimensional subspace can have all unit Rayleigh values strictly above t. Let t decrease to 1/(r+1) through permissible values. By the min-max principle, the eigenvalue cap follows. This proof covers ties and zero coordinates without an inverse at a tied threshold.

## 3. General limiting rank obstruction

Consider any bounded-α realization sequence as in the theorem. The prior first-saving row inequality ensures A is bounded away from zero along a limiting subsequence: its right side is at most A+sqrt(hA), so cannot reach one if A→0. Also ξ→0, ρ→1, and E≤h(1−θ), hence all needed scalar limits exist by taking subsequences. In particular R=A+E>0.

The earlier unrestricted multiple-saving heavy-coordinate dependency lemma gives

       r ≤ A−hθ/2+sqrt(hA(1−θ)).

It holds in every actual finite instance when r≥2, and in every limit. If hθ/2>2A, the right side is strictly less than

       −A+sqrt(hA(1−θ)) ≤ h(1−θ)/4 ≤ h/4.

Here the middle inequality follows by completing the square in sqrt(A). When h≤4r this contradicts r≤right side. Therefore 0≤hθ/2≤2A; in particular |A−hθ/2|≤A. In the limit

       q²=(A−hθ/2)²≤A²≤A R.

Thus in (2) the potentially negative coefficient tends to a nonnegative value. Since |x^T v|≤||v|| for probability x, its negative contribution is uniformly o(1)||v||². The categorical covariance lemma, applied separately at every actual finite K to any r-dimensional subspace of V, gives some unit v with v^T C_w v≤1/m. Equation (2) then proves 1/m≥1/R−o(1). Hence the limiting R≥m.

Notice the use of the general balanced dependency lower bound specifically to force the rank-one coefficient condition. We have **not** asserted it for all h relative to r; h≤4r is an explicit sufficient scope.

## 4. Strict lower greater than 4m when h≤m

The energy identity combines with R≥m to yield

       m ≤ α θ²/4+E ≤ α θ²/4+h(1−θ).

Suppose α<4m and h≤m. Since 0<θ≤1 (A>0), the right side is strictly less than m: the convex quadratic in θ is at most its chord between endpoints h and α/4, with strictness for positive θ. Thus α≥4m.

If α=4m, the same convexity shows θ=1, because θ>0 and for θ∈(0,1) the strictly convex expression is less than m. Then A=m and the energy identity forces E=0. Hence these actual realizations would be a vanishing-defect sequence. But the preceding saturated spectral staircase theorem applies to h≤m≤3m, requiring α≥(sqrt(h+m)+sqrt(m))²>4m. This is a contradiction.

The physical upper provides a finite limsup of α_K for the minimal feasible c. Taking a subsequence attaining its liminf and then the scalar limits used above proves the strict >4m inequality for the liminf itself, not merely finite-K pointwise strictness. For h>m, R≥m remains a structural theorem but this scalar argument does not claim >4m.

## 5. Independent exact controls

The replay independently computes exact rational inertia via symmetric Schur complement pivots, including 2×2 zero-diagonal pivots. On 1,600 rational probability banks for r=1,...,16 it checks at most r−1 strictly positive eigenvalues of C_w−tI at t≥1/(r+1); 571 critical exactly-r-heavy nonsingular cases verify Q>1 and index r−1. There are 528 exact uniform nucleus threshold controls with r zero eigenvalues of C_w−I/(r+1). The replay also tests the algebraic covariance correction in 2,000 exact rational row-mass parameter banks with v chosen perpendicular to Rw−q x; 1,899 have nonzero x^T v, and 916 have negative q. This confirms no division or missing sign in the transformation.

Total 12,998 exact assertions. The actual geometry is proved from the identities above and earlier physical upper/lower packets; the finite rational covariance controls are independent matrix checks, not a substitute for the asymptotic geometry.
