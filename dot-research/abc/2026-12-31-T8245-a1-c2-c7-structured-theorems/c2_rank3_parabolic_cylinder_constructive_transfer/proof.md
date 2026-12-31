# Minimal Lorentz rank for full-log incidence, and explicit parabolic-cylinder-to-ball short-bit transfer

This connects the numerical Lorentz analysis to the actual strength of strong nets. It identifies a low-degree constructive target for C2 without claiming that the many-level short-bit example has been found. All halfspace/range statements here concern ordinary strict finite signs (boundary conventions can be shifted harmlessly on a finite family when the relevant score permits it).

## 1. Rank-two degenerate score strata always give linear strong nets in 3D

Consider any finite numerical score representation of a ground set of rows as vectors in R⁵ and queries as linear covectors, with hits determined by the true sign of their product, and suppose every row is null for one common rank-two indefinite homogeneous form. (A positive-scale Lorentz witness with p=1 is a special case.) In suitable linear coordinates (u,v,z∈R³) the form is −uv. Thus every row belongs to u=0 or v=0. Partition rows into:
  u≠0,v=0 with u>0 or u<0;
  v≠0,u=0 with v>0 or v<0;
  kernel u=v=0.
There are at most five classes, or three when all are in one future cone so the nonzero light coordinates are positive. In each nonkernel class divide all row coordinates by the absolute value of its nonzero light coordinate. The sign of each query score is unchanged by this positive normalizing operation; because that coordinate's sign becomes one fixed constant, within the class the query traces are ordinary affine halfspaces on the three remaining coordinates z/|u| or z/|v|. On the kernel class they are homogeneous halfspaces on R³ directly. If query-specific sign reversals are present, these simply reverse the respective halfspace and do not change its complexity. Repeated mapped data labels cause no problem for strong nets: maintain multiplicities (or choose actual representative labels as needed); the standard halfspace net theorem is valid on labeled finite multisets.

Recall the established ordinary 3D halfspace strong ε-net bound O(1/ε), used in the monograph's shallow-proxy theory. If the ground set has N rows and the absolute heavy threshold is h≥1, a true score range of ≥h labels has at least h/5 labels in some class. Take for each class a strong halfspace net at absolute threshold h/5 (ignore empty classes); its size is O(N_class/(h/5)), or the class itself if the threshold is below one. The union therefore has O(N/h) original physical labels and hits every heavy score range. The same conclusion holds for any actual ball realization preserving those original score signs. This is a genuine linear strong-net obstruction to using rank-two null score strata for a full-log hard family. A rank-one or nonzero semidefinite form cannot be a common null form for full row span R⁵ anyway. This complements the earlier two-ratio ellipse sphereization: those two ratio classes may be realized as real balls, but such score models by themselves cannot generate a full logarithmic strong-net lower.

## 2. Rank three already supports the known high-bit logarithmic lower

A rank-three indefinite form of inertia (2 positives,1 negative,2 zero) on R⁵ can be written
                      q(R)=R_2²−R_1 R_5 .
This is exactly the common homogeneous row relation of the original specified dyadic separation score in the monograph's PT grid construction (the actual strict common-margin ellipse test):
        (a−X)²+(Y/b)^4−2 (Y/b)^2,
        row factors R=(X²,X,Y⁴,Y²,1),
        query covector f=(1,−2a,b^−4,−2b^−2,a²), b>0.
The row is truly null; it belongs to the future cone since R_1+R_5>0. A common weak future null infinity can be chosen as the pure kernel vector in its third coordinate, with positive query evaluation b^−4. (The fourth coordinate is the other kernel direction.) The original monograph's strict common-margin signs realize the PT incidence table; its avoiding-path counting gives the full logarithmic strong-net lower. Thus rank three is enough for a high-bit full-log incidence score family, while §1 excludes rank two. This is a sharp minimal Lorentz form rank for the existence of some strict score bank realizing that kind of hard incidence growth. We refer to the known row/query encodings here; we do not claim their general original bit bound is linear or supply a new short-coordinate lower example.

In the rank-three null form's chart R_5>0, positive normalization to R_5=1 yields the row coordinates
                      R=(x²,x,y,z,1).
The two kernel coordinates y,z are independent; the lorentz relation constrains only the horizontal quadratic coordinate x². Thus the associated score family in this affine chart is the general ordinary parabolic-cylinder predicate
                     E(x,y,z)=a x²+b x+c y+d z+e.            (1)
Not every conceivable rank-three score representation must choose this particular chart; e.g. pure kernel rows may be excluded from it. It is a concrete sufficiently general target for constructing new C2 examples: the original dyadic score above is just the special case y=Y⁴, z=Y² (an extra constraint that need not be imposed in other score models). Searching for a rational short-coordinate dyadic sign realization in these more flexible x,y,z rows and five query coefficients is distinct from directly searching over 3D Euclidean sphere powers.

## 3. An explicit rational transfer for the general parabolic-cylinder score bank

We give a simpler physical construction in this canonical chart, avoiding the abstract CAD-based Lorentz witness search. Let (1) be any finite score family on actual row labels (x,y,z), with strict nonzero original scores, and assume each query coefficient c>0 (the same kernel direction has positive evaluation). Desired hits correspond to E<0. In particular c need not be constant or share any further relation with a,b,d,e.

Choose a positive rational λ small. For each row define
     w=(x, λ y−1, λ z),       H=||w||²=x²+(λ y−1)²+λ² z²,
     V=λ H,                  physical point p=w/V.            (2)
Choose λ so that |λ y|≤1/2 uniformly over the finite row stock; then H≥1/4 and V>0, ensuring no singular physical point. For each query define
     U=c+λ(a+e),
     L=(b,c/λ+2a,d/λ),      K=a/λ,
     actual sphere center C_ball=−L/(2U),
     actual squared radius r²=||C_ball||²−K/U.                (3)
Because original c>0, choose λ sufficiently small so that U>0 for every query. Moreover
         4U² r²=b²+(c²+d²)/λ²−4 a e >0
for all sufficiently small λ, since c≠0. Hence these are genuine positive-radius ordinary balls, not formal planes or nonphysical signed spheres.

Their actual signed power F=r²−||p−C_ball||² equals −K/U−||p||²−(p·L)/U. The true physical norm in (2) is ||p||²=1/(λ² H). Multiplying by −V U and expanding:
```
−V U F = V K + V U||p||² + V p·L
        = aH + (c/λ+a+e) + (bx+cy−c/λ+2aλy−2a+dz)
        = a[x²+λ²(y²+z²)] + bx+cy+dz+e
        = E(x,y,z)+a λ²(y²+z²).
```
This is an exact physical sphere identity (no score computed from a limiting plane). Both multipliers V and U are positive. Thus for λ small enough the actual ordinary ball power sign gives precisely the original outside-positive strict quadratic-cylinder incidence signs with a uniform minus reversal. Every originally requested hit/miss is strict in the resulting ball bank. The signs may be preserved with either open or closed new balls.

This explicit map corresponds to the positive Lorentz rank-three→rank-five perturbation, followed by choosing a suitable nearby true null infinity; it also solves the chart and radius-positivity details algebraically. In fact perturb the null row to (x²+λ²(y²+z²),x,y,z,1) with form R_2²+λ²R_3²+λ²R_4²−R_1R_5. The nearby future null infinity in these row factor coordinates is (λ,0,1,0,λ), with strict positive query evaluation U. Formula (2) is its exact affine light-cone chart. The direct displayed power identity suffices independently of this geometric derivation.

For rational input coordinates/coefficients of b bits, every original strict score margin has nonzero rational magnitude≥2^−O(b), and all magnitudes ≤2^O(b). Choose λ a fixed sufficiently small dyadic of O(b+1) bits to guarantee |λ y|≤1/2, U>0, radius squared positivity and |a λ²(y²+z²)| below half the uniform smallest nonzero score. All denominators in (2)–(3) are nonzero, and use only fixed-length rational arithmetic. Thus **all actual physical data coordinates, query centers AND squared radii have O(b+1) bits**, with no CAD or algebraic rounding. This positive bit transfer applies to any finite strict rational model (1) with c>0; if one wishes a c≥0 weak-kernel version or more general Lorentz chart one can instead use the preceding general short-bit criterion, which contains appropriate perturbations.

This is a concrete constructive reduction: an O(log N)-bit genuine prescribed-table sign representation by the scalar-quadratic/two-free-coordinate score model (1), for a common positive kernel direction, would immediately give an O(log N)-bit ordinary 3D ball realization. The converse for arbitrary ball sign matrices is not asserted. We have not yet found that short dyadic model; the known specialized model y=Y⁴,z=Y² has its original larger-coordinate encoding issue. In particular the reduction does not itself lower that existing encoding to linear bits.

## 4. Exact ordinary sphere replay

Run node check.js. It builds 30 rational concrete (x,y,z) rows and 12 genuine parabolic-cylinder score covectors with both positive and negative quadratic coefficients a and strictly positive c. At three dyadic λ precision scales it constructs (2)–(3), verifies every actual denominator, query infinity and positive squared radius, then computes actual ordinary sphere powers from squared physical distances. It checks the exact scaled E+aλ²(y²+z²) identity for all row/query pairs and the exact original membership sign for every originally nonzero score. Boundary zero original scores are not silently treated as strict incidences. All operations are rational. The rank-two net implication and minimal-rank observation are mathematical consequences of the earlier halfspace net theorem and known strict dyadic score signs, not separate sampled claims.
