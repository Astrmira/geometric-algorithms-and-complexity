# Strengthening the global cone-budget structure: true shallow sphere depths and the real cutting plane

The preceding global multiscale near-circle theorem can be sharpened significantly for actual ordinary balls. This is an addendum, using its same exceptional-row count O(N eta^(−3)) and same at most 5s0 discarded hits per localization. It needs no new metric precision hypothesis.

## 1. Sharpened conclusion

Assume the hypotheses of the global cone-budget near-circle theorem (pairwise row overlap at most s0, rich rows with >5s0 hits; for statements about nonzero row diameter assume at least two hits). Remove its same exceptional rows. Let a relevant dyadic cell have side L; for a remaining row denote by B its true ball and S its actual hit labels in that cell. With at most 5s0 exceptions, the retained hit set S' simultaneously obeys:

1. There is **one physical affine plane H** with dist(p,H)≤C eta L for every p∈S'.
2. If the actual radius of B is at least c L, the physical inward distance of p to the **actual sphere ∂B** is ≤C_c eta L. Without that radius lower bound the uniform weaker estimate is C sqrt(eta) L.
3. If the real cutting circle ∂B∩H is nonempty, every p∈S' has distance at most C sqrt(eta) L from it. If it is empty, all S' lie in one C sqrt(eta) L-radius ball around the projected center of B on H. Furthermore, if the retained hit diameter D_*≥C_0 sqrt(eta) L with C_0 sufficiently large, the circle is necessarily nonempty with radius at least c' D_*, and the thickness bound improves to C eta L²/D_*.

In particular choose the cell covering an entire row of diameter D with L≤6D, as in the preceding theorem. Its genuine radius ≥D/2, so conclusion 2 gives physical inward distances at most C eta D (linear, not square root). If the retained set still has diameter a fixed positive proportion of D, conclusions 1–3 give both plane proximity and true-circle proximity O(eta D). Otherwise the row can concentrate all but a few extreme marks deeply toward a tiny cluster, which is the unresolved lacunary possibility.

## 2. Plane and actual cutting-circle identity

Use the native local unit-cell coordinates of that theorem, with all points bounded by an absolute B0. In its proof the discrete m=1 chord returned two orthogonal homogeneous coefficient rows w,u. The central one w is the **actual sphere-power** coefficient, normalized with positive norm-square coordinate a. Write its score

    w·L(p)=a (||p−c||²−r²)

for the normalized true center c and true radius r. The common lifted affine two-plane V is defined by the exact equations w·(t,x,1)=0 and u·(t,x,1)=0; every retained true lift T(p)=(||p||²,p) has dist(T(p),V)≤δ=C eta. The projection of V into R³ is injective: if two points of V had the same physical coordinates x, their height difference t would be annihilated by the nonzero coefficient a, so they are identical. Thus the projected affine space is a true two-dimensional plane H, proving dist(p,H)≤δ rather than O(sqrt(delta)).

The defining central equation determines the height of every (t,x)∈V as

    t=2c·x + r²−||c||².

The approximate-paraboloid condition at its nearest lift point gives

    | ||x||²−t | = | ||x−c||²−r² | ≤ C_B0 δ ≤ C eta.

This is the actual unnormalized physical sphere-power error at the projected point x, not a surrogate score; its bound is independent even of an enormous center. Let c_H be the projection of c onto H and R_c²=r²−dist(c,H)². Restricted to H this equation is exactly | ||x−c_H||²−R_c² |≤C eta. If R_c²≥0, the actual circle ∂B∩H exists (a point if zero) and radial deviation is at most C sqrt(eta); otherwise every retained x is within C sqrt(eta) of c_H. Adding ||p−x||≤C eta proves conclusion 3 at sqrt-scale.

For retained diameter D_* after converting temporarily to normalized coordinates, if R_c²<0 the preceding cluster bounds D_* by O(sqrt(eta)); if R_c²≥0, every projected x lies at distance at most R_c+C sqrt(eta) from c_H. Hence D_*≤2R_c+C sqrt(eta) (also absorbing the plane projection error). If D_*≥C_0 sqrt(eta) with C_0 sufficiently large, necessarily R_c≥D_*/4. The radial distance to the genuine circle is then at most C eta/R_c by factoring s²−R_c²=(s−R_c)(s+R_c). Add the projection error (D_* is bounded in the normalized cube). Scaling back multiplies each distance by L, taking the bound to C eta L²/D_*. This proves all claimed plane/circle statements, including the disjoint-plane branch.

## 3. Physical inward distance, even with enormous query radius

The same chord proof gave a **one-sided normalized depth bound** for every retained hit:

    0 < −w·L(p) ≤ C eta.

We convert this to physical distance, accounting for potentially arbitrarily large normalization factors. The local rescaled stock is contained in the radius-B0 ball. A nonexceptional non-sharp row has an actual local miss as well as a hit: otherwise every other rich local row would be entirely overlapped by the central row, contradicting the overlap bound, and such a singleton coefficient group would be sharp. For one actual hit p0 and one actual miss q0, the triangle inequality yields

    ||c||≤r+B0,    r≤||c||+B0,
    | ||c||²−r² |≤B0(2r+B0).

Consequently the actual unnormalized coefficient norm is

    1/a = sqrt(1+4||c||²+(||c||²−r²)²) ≤ C_B0(1+r).

For any retained actual hit write t=||p−c||<r. Its physical unnormalized depth satisfies

    r²−t² = (−w·L(p))/a ≤ C_B0 eta (1+r).

If r≥c>0 then inward distance r−t ≤(r²−t²)/r ≤C_{B0,c} eta. If 0<r<1, use (r−t)²≤r²−t²≤C_B0 eta to get the general square-root estimate. Rescale back to L. In the full-row containing cell of side L≤6D, the true radius satisfies r/L≥D/(2L)≥1/12, hence the linear full-row depth estimate holds regardless of global radius and stock spread. No uniform lower bound on any original margin was needed.

This derivation uses both the central true hit and a true miss to control the coefficient norm. It is not valid to drop the miss and assume a large ball has norm comparable to its radius for an arbitrary constant offset. Here the non-sharp group and actual overlap supply exactly that miss.

## 4. Independent controls and remaining scope

The replay checks actual ordinary spheres of radii ranging from 1/8 through 2^300, with genuine hits and misses in a bounded local region, verifies their exact normalized-score factor bound and physical inward-distance inequalities without irrational square-root evaluation. Further true unit-sphere controls use a genuine plane cutting a large circle with widely separated retained points (linear distance bounds), or a tangent plane intersecting in only a point with points at the unavoidable sqrt-scale. Four rational scale values give 48 physical plane checks, 28 spread-circle linear thickness checks, and 20 tangent-point controls; six radius banks give 12 hits, six literal misses, ten exact inward-depth checks (plus exact true coefficient bounds). These finite banks illustrate the sharpened geometric conversion; the global exceptional-row and multiscale statements follow from the preceding cone-angle proof.

This is still a near-circle/near-plane structural reduction, not an exact incidence bound by the number of circles. A genuine lacunary row may lose its outermost few markers and have all remaining hits in a tiny cluster, and arbitrary high-precision points in thin spherical/planar neighborhoods need not give exact circles. The problem of counting the surviving degenerate families remains open.