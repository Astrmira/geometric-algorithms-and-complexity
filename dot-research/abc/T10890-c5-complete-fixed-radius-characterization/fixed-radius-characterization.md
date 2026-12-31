# Fixed-radius characterization of nonumbilicity by ten-point safe-five obstructions

**Local theorem.** Let M be a C² regular immersed surface in R³, p a nonumbilic point, and R>0 ANY prescribed ordinary-ball radius. Every sufficiently small (indeed every) neighborhood of p contains ten distinct surface sites such that every five of those ten contains a strict exact triple trace of SOME ordinary ball of radius EXACTLY R on the ten-site stock. In particular no safe five exists for that chosen stock even when the radius is fixed in advance. This theorem is existential in the stock for each fixed R; it does NOT assert that every ten-site stock near a nonumbilic point is unsafe or that one single stock works simultaneously for all R.

**Global characterization for connected C³ surfaces.** For a connected regular C³ surface M, the following are equivalent:
1. M is contained in a plane or sphere (possibly a connected open subset of either).
2. There exists one radius R>0 such that every ten distinct sites of M have a safe five for ordinary balls of radius R.
3. For every radius R>0, every ten distinct sites of M have such a safe five.
In fact condition1 implies the original stronger arbitrary-radius safe-five property. Locally, if a neighborhood has the property in condition2 for all its ten-site stocks, it cannot contain any nonumbilic point. The conclusion is about surface geometry and ten-point exact traces, not unrestricted finite 16-site H(16,3).

## 1. Exhaustive fixed-radius form classification at a nonumbilic point

Choose normal and ordered principal directions at p. Normalize principal curvatures by radius α_i=R k_i, α1≠α2. The two leading normal ball-power forms on the tangent plane are
  Q_+=diag(1−α1, 1−α2),
  Q_−=diag(1+α1, 1+α2).
Their sum is exactly 2I. Reversing the normal swaps these forms. Swapping axes merely relabels simultaneous principal coordinates. Thus choose orientation/order with α1≥|α2| and α1>α2 (possible since one largest-absolute curvature can be made positive; if the absolute values tie with opposite signs, choose the positive one first). This leaves the following exhaustive cases. Each cited lemma asserts existence of ten labels with strict exact triple traces of the two prescribed forms, allowing arbitrary affine parts, covering all252 five-subsets.

| normalized curvatures | Q_+,Q_- regime | established packet |
|---|---|---|
| α1<1, hence −1<α2<α1<1 | both positive definite, nonproportional | prior C5 all-nonproportional SPD-pair theorem (59 chamber roots, 9 links, 256 witnesses) |
| α1=1 and −1<α2<1 | positive rank-one semidefinite + positive definite | prior C5 focal/subcritical theorem (81 actual balls, 756 five masks) |
| α1=1 and α2=−1 | two complementary positive rank-one forms | prior C5 focal/opposite-curvature theorem (59 actual balls, 504 five masks) |
| α1>1 and −1<α2<1 | one indefinite, one positive definite | prior C5 all-ID/PD contrast theorem (660 bivariate polynomials, 80 rays, 2 chamber links) |
| α1>1 and α2<−1 | opposite indefinite with positive sum | prior C5 all opposite-ID positive-sum contrast theorem (12 links, 7 stocks, 341 witnesses) |
| α1>1 and α2=−1 | one indefinite, one positive rank-one | reverse normal and swap axes to (1,−α1), then prior C5 focal/opposite-curvature theorem (59 actual balls, 504 five masks) |
| α1>1 and α2=1 | one negative rank-one, one positive definite | T10830-c5-rank-one-focal-tail |
| α1>α2>1 | one negative definite, one positive definite, nonproportional magnitudes | this certificate (proof.md, verify-chain.py) |

The two positive definite forms in the first row are nonproportional because (1−α)/(1+α) is strictly decreasing for −1<α<1. In the last row, the two positive magnitudes have generalized eigenvalue ratio >1 because (α−1)/(α+1) is strictly increasing for α>1. The opposite-indefinite physical ratio (α1+1)(1−α2)/[(α1−1)(−1−α2)] is strictly >1, precisely within the positive-sum opposite-indefinite theorem. Semidefinite focal forms in the table are never both zero or proportional because α1≠α2. This checks every boundary, sign case, and the physical positive-sum constraint; no unstated jump from matrix pairs to curvatures is used.

## 2. Transfer each strict leading witness to a true ordinary ball of the one prescribed radius

Represent M near p as a C² graph over orthonormal principal tangent coordinates, after rigidly setting p=0:
  f(v)=(k1 v_x²+k2 v_y²)/2 + o(||v||²).
For the ten planar sites u_i from the corresponding classified form-pair theorem, define the actual surface points s_i(h)=(h u_i,f(h u_i)). They are distinct for h>0 and lie in any given neighborhood of p for all sufficiently small h.

The form-pair result supplies, for every one of the252 five-subsets, one strict exact triple witness in either normal-sign branch σ=±1:
  u_i^T(I−σRK)u_i + ell·u_i + gamma <0
exactly at its chosen three labels, and >0 elsewhere. Here K=diag(k1,k2). Put a=−ell/2 and use the actual radius-R ball center
  c(h)=(h a, σ[R+h²(gamma−||a||²)/(2R)]).
Expanding the real squared-distance power gives
  (||s_i(h)−c(h)||²−R²)/h²
     → u_i^T(I−σRK)u_i + ell·u_i + gamma.
Indeed f(h u_i)=h² u_i^T K u_i/2+o(h²); the tangent cross term is −2a·u_i; the center norm's order-h² correction is gamma. The limiting powers have strict nonzero signs on all ten labels by the actual form-pair theorem. Choose a sufficiently small common h after the finite bank of252 witnesses has been selected; all signs are preserved. Thus all these traces are realized by ordinary balls with precisely the one fixed radius R, for one actual local ten-site surface stock. This proves the local theorem for C² surfaces (the construction does not require a global graph or special polynomial surface). A strict exact triple is also an exact closed-ball trace, so there is no ambiguity of boundary conventions for the obstruction.

## 3. Sphere/plane forward implication and global characterization

If M lies on a sphere, translate its center to the origin. The sphere sites have common squared norm, so any ordinary ball trace is an affine halfspace trace in their original three-dimensional coordinates; ten distinct sphere sites are extreme. If M lies in a plane, ordinary ball traces restrict to planar disks, and the strictly convex paraboloid lift (x,y,x²+y²) represents those traces by halfspaces of ten extreme points in R³. In both cases the original ten-extreme-site safe-five theorem of the source paper (main paper/geometric-transversals/chapters/07-local-five.tex) provides a safe five for arbitrary ordinary balls, hence for every fixed-radius subfamily. The arbitrary-radius theorem includes the stated boundary convention. Therefore condition1 implies condition3, and condition3 implies condition2.

Conversely if condition2 holds, the local theorem rules out any nonumbilic point: at such a point, choose the obstruction for the same radius R promised by condition2. Thus M is totally umbilic. For a C³ regular surface, this implies local containment in a plane or sphere. In local coordinates X(u,v) and unit normal N, the shape operator is λI, so N_u=−λX_u and N_v=−λX_v. Equality of mixed derivatives yields λ_v X_u=λ_u X_v, hence λ is locally constant because X_u and X_v are independent. If λ=0 then N constant and X lies in a plane; if λ≠0 then X+N/λ is constant and X lies in a sphere of radius1/|λ|. On overlaps the local planes/spheres agree (an open surface patch cannot lie in two distinct planes/spheres); this extends on a connected surface. No global normal orientation is needed. This proves condition2 implies condition1 and the equivalence.

## 4. Quantifier and evidence boundaries

This theorem strengthens the earlier arbitrary-radius nonumbilic obstruction: one may prescribe even a single fixed radius arbitrarily, and construct a corresponding unsafe ten-site stock. It is compatible with the independently established result that at a nonumbilic point there also exists a specially chosen ten-site shape which is safe for every common radius individually, although not for unrestricted varying radii. The former has quantifiers (∀ prescribed R)(∃ stock depending on R), the latter (∃ specially chosen stock)(∀ common R; safe). Neither implies that every local stock is unsafe, nor that one no-safe-five stock works for all radii simultaneously.

The final structural theorem combines the separately audited exact form-pair existence results, including the new continuous opposite-definite contrast chain and rank-one focal endpoint. It does not assert any unrestricted finite-space 16-site obstruction or resolve H(16,3). The independent incremental physical stocks (11/12 no-safe-five,13 one-hole,16 71-hole benchmark) remain distinct research results and not prerequisites of this surface theorem.

## 5. Explicit proportional opposite-definite safe-five lemma
For any distinct planar sites p_i (not necessarily in convex position) and a positive-definite quadratic q_A, suppose q_B=−c q_A with c>0. Lift to z_i=(p_i,q_A(p_i)) in R³. Strict convexity makes every z_i exposed an extreme vertex: the q_A tangent affine plane at p_i is strictly below every other lifted site. Lower affine cuts of q_A are halfspace cuts of z_i; after positive rescaling, lower affine cuts of q_B are the upper halfspace cuts of the SAME z_i. Thus both families are contained in the complete halfspace-trace family on ten extreme sites. The validated proof of the original ten-extreme-site safe-five theorem in main `paper/geometric-transversals/chapters/07-local-five.tex` (convex triangulated-sphere census of233 types, consistent deletion fillings) gives a safe five. Any strict trace on a degenerate lift is preserved under a sufficiently small GP perturbation of the finitely many witnesses, and vertices stay exposed; the original proof accounts for this. This explains why the nonproportional condition is necessary for the opposite-definite obstruction theorem, independent of the classification of actual curvature forms.