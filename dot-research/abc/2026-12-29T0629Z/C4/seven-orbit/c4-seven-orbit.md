# C4 seven-site critical ratio: the residual mirror class is excluded through 2.068

**Statement.** In the strict general-position seven-site, two-axis-ratio exact-pair problem, no realization of the two mirror order classes numbered 21 and 30 in the project's direction atlas (canonical integer `35619836`) realizes all required pairs for ratio quotient g ≤ 517/250 = 2.068. This is a **restricted lower bound**. The bound for all direction classes together remains 101/50 = 2.02 until the other classes are rechecked at the higher quotient.

**Sources and precise comparison.** Use the orbit atlas and geometric inequalities of [chapter 5, remaining type](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e/paper/geometric-transversals/chapters/05-seven-lower.tex) and [the original replay checker](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/80dc46c57f45624e42d1a6f0185a42f80b76d8f61edd7e2cd0a96cb76f49648e/experiments/geometry_20261224/verify_seven.py). We do **not** extrapolate its direction-table LP proof for the other classes. An exact negative polynomial control shows that substituting 2.068 into the older remaining-type polynomial without changing its derivation does not work.

### Retaining a positive term from the true geometry

Fix G=517/250, K=G² throughout, so any putative g≤G satisfies the distortion inequalities with K. Adopt the chapter's notation for the remaining type, with h=t²∈(0,1), J=hr and ellipse coefficient C>1. In particular r>J>v>1. The exact-pair inequalities at 14,26,03/16 give

    0 < T6 ≤ r[1+h(C−2)] + 2tU − C(σ+v) − (C−1)(1−h)/f,
    P_s = hs − 2tU + C/s > 0,
    K[(K−1)s−Kr] E > r P_s + K(1−h)r(s−r),    r<(K−1)s/K,

where E is any upper majorant of T6 used in the last inequality. Here f>0 and σv=1. These comparisons come from the fixed order and its coloring options, not from the 2.02-specific exclusion LP. They are valid for any fixed upper distortion G in this substitution.

By σ+v≥2, 1−h>0 and r h=J, use the strictly more informative bound

    E_new = r + J(C−2) − 2C + 2tU
          = (r−2)C−J+2tU − (C−1)(r−J).

In particular the improvement over the prior E is (C−1)(r−J)>0, not a perturbative fudge factor. Substituting E_new in the positive multiplier inequality and collecting the U coefficient gives tUrD>N, with

    D = 2s[K(K−1)s−(K²−1)r] > 0,
    K₀ = r + J(C−2) − 2C,
    N = r [J s² + rC + K(r−J)s(s−r) − K s ((K−1)s−Kr) K₀].

Positivity of D follows from r<(K−1)s/K. As in the chapter, C≤K and (K−1)² U²≤(K−1)² C−K(C−1)². Therefore proving positivity of N and

    P = (K−1)² N² − r J D² [(K−1)² C−K(C−1)²]

excludes the class: squaring tUrD>N>0 forces P<0 since t²r²=rJ.

### Positive Bernstein certificates and independent reconstruction

The chapter bounds these variables by the entire closed 4-cube under

    b=K/(K−1),   C=b+(K−b)x,   s=b+(C−b)y,
    r=1+((K−1)s/K−1)z,        J=1+w(r−1),     x,y,z,w∈[0,1].

On the whole cube both polynomials are strictly positive for K=(517/250)². **c4-seven-orbit-replay.js** uses sparse exact rational four-variable arithmetic, converts power coefficients to tensor Bernstein coefficients, and selects axis-midpoint subdivisions. The expansion has individual degrees at most (5,4,3,1) for N and (10,8,6,2) for P. Bernstein coefficients give a pointwise lower bound, as their basis is nonnegative and sums to one. All operations are rational. The certificate **c4-seven-orbit-result.json** supplies the actual trees (axes coded 0,1,2,3 for x,y,z,w).

| Polynomial | Leaf boxes | Maximum depth | Smallest rational certified lower bound |
|---|---:|---:|---|
| N | 3 | 2 | 126181256542 / 41938534521 |
| P | 24 | 20 | 7770241268359040824441 / 1758840677769108699441 |

A separate checker, **c4-seven-orbit-audit.js**, does not import polynomial multiplication, coefficient expansion, or any other code from the first checker. It starts with the factored formulas evaluated at 240 and 2,079 exact rational collocation sites, respectively. It inverts the one-dimensional Bernstein-evaluation matrices by rational Gaussian elimination, contracts those inverses along the four tensor axes, and follows the certified tree by binomial endpoint sums (not the iterative midpoint triangle used to generate it). It independently reproduces the exact two minima. The listed multidegrees can also be bounded by inspecting the factored formulas; the first checker's full symbolic expansion verifies them.

### Independent negative controls

At G=517/250 and (x,y,z,w)=(9/10,1,3/4,0), the **old** P is negative and the **new** P positive. At G=20681/10000=2.0681 and (x,y,z,w)=(211/250,1,779/1000,1), the new P is itself strictly negative. Both signs were certified by rational direct evaluation; the exact signed fractions are in **c4-seven-orbit-audit-result.json**. This second point is a counterexample only to positivity of this relaxation at that parameter, **not** a physical seven-point realization and not an upper bound on g*. It shows why increasing the proved threshold appreciably again needs more than deeper subdivision of the current cube proof at 2.0681.

**Reproduce:** `node c4-seven-orbit-replay.js`, followed by `node c4-seven-orbit-audit.js c4-seven-orbit-result.json`. No external packages. The two-orbit exclusion is a new intermediate conclusion; no new global threshold is claimed.
