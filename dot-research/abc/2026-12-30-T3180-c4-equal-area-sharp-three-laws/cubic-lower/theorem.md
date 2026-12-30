# Area-preserving local cubic realization and sharp equal-area rotating-ellipse dual law

## Result and context
Let E0 be any prescribed nondegenerate planar ellipse and U any neighborhood of its center and positive-definite quadratic defining matrix. Every finite strict membership table y_i < c_j(x_i) for arbitrary real cubics c_j has a true planar-ellipse realization with every ellipse in U, all having **exactly the area of E0**, all containing the center of E0, and all points in strict convex position. If the x_i are not distinct, perturb them individually first, preserving the finite strict table.
In particular for every fixed κ>1, arbitrary rotations and varying shapes of one common area, with aspect ratio restricted by κ, have:
- dual strong nets of sharp worst-case order Θ_κ(R log(2+α(R)));
- union complexity of sharp order Θ_κ(n α(n));
- primal strong net lower bound Ω(R α(R)), already on convex-position sites and arbitrarily small geometric shape neighborhoods. No primal upper is asserted in this packet.
The two upper bounds are the proved preceding equal-area rotating-ellipse theorem (short eccentric arc 3/(2κ) admits at most three pair intersections). This note gives all matching lower reductions, retaining the exact equal-area condition. The constant-shape circle case κ=1 is explicitly excluded from these superlinear lower statements. Each lower family may be selected depending on R or n, as in the original monograph.

## 1. Exact area-preserving parameterization and cubic patch
Normalize E0 to the unit circle by an affine coordinate change. Write p(s)=(X(s),Y(s))=((1−s²)/(1+s²),2s/(1+s²)). For a cubic c(x)=∑_{j=0}^3 c_j x^j and t>0 define the trace-free quadratic-plus-linear polynomial
    H_t(X,Y) = t³ c0 X + t² c1 Y/2
                 + t c2 [X−(X²−Y²)]/6 + c3[2Y−2XY]/8.
The elementary expansions of the four modes at s=0 are
    X(s) = 1+O(s²),
    Y(s)/2 = s+O(s³),
    [X(s)−(X(s)²−Y(s)²)]/6 = s²+O(s⁴),
    [2Y(s)−2X(s)Y(s)]/8 = s³/(1+s²)².
In particular H_t(p(tx))/t³→c(x) as t→0 at each of the finite row abscissas. (The cubic identity follows from 2Y(1−X)=8s³/(1+s²)².) Set
    l=(t³ c0+t c2/6, t² c1/2+c3/4),
    A=t c2/3, B=c3/4.
For u>0 small use center ul and the exact matrix
    Q_u = [[1+uA, uB],
           [uB, (1+u² B²)/(1+uA)]].
Its determinant is identically 1 and it is positive definite for 1+uA>0. Thus
    F_u(P) = (P−ul)^T Q_u (P−ul)−1 ≤ 0
is an actual ellipse of area π. As u→0 its geometry tends to that of the unit disk, and the derivatives at u=0 are exactly
    F'_u|_{u=0}(P) = A(X²−Y²)+2BXY−2 l·P = −2H_t(P).
For a row (x_i,y_i), use the same actual point for every column:
    P_i=(1+u t³ y_i) p(tx_i).
Consequently for fixed t,
    lim_{u→0} F_u(P_i)/(2u t³)
          = y_i−H_t(p(tx_i))/t³.
Fix a common sufficiently small t so the right side has the sign of y_i−c_j(x_i) for every comparison. Then fix a common sufficiently small u so the exact physical test has the same strict sign for every comparison. This uses only finitely many strict margins; it does not perturb area even slightly. All ellipses approach the same disk and contain its center strictly for sufficiently small u. For fixed t and distinct x_i, the circular points p(tx_i) are strictly exposed by their own tangents; a sufficiently small u preserves strict convex position. Undo the initial affine map to put all ellipses in U near E0, scaling all areas by the same fixed Jacobian so the common area is exactly area(E0).
All parameters and tests may be rational when the input cubics, rows, and normalizing affine map are rational: choose rational positive t,u and use the displayed matrix parameterization, no square root, numerical normalization, or final geometry rounding. The result concerns genuine ellipses, not quadratic sign representations failing positive definiteness.

## 2. Transfer of the sharp asymptotics
Source: monograph main, paper/geometric-transversals/chapters/04-cubic.tex (content SHA a48c12385b1da42629564f7693dabd741ff8a0ce7de58e1af03a82a87f8fcde5), especially "Retaining rows against every small transversal", "Filling all real thresholds", "Transposing and passing to envelopes", and Corollary lattice-envelope. Its lower-bound constructions are finite strict incidence tables for cubics on the whole line. The combinatorial replication/isolation is completed in the cubic table before geometrizing. The old axis-parallel local change of coordinates may simply be replaced by the area-preserving patch above; its equality and signs preserve the entire incidence table, including all row/column intersections and sizes.
- Primal lower: the retained-row construction gives Ω(R α(R)) required points for hitting the heavy column traces. Apply the patch to its fully replicated finite strict cubic table; deletion of rows or columns commutes with the embedding.
- Dual lower: the same source transposes a different finite table (after retaining full-degree rows and the prescribed row subset), with Ω(R log(2+α(R))) labels needed to hit heavy transposed ranges. Under the area-preserving patch the labels are now exact equal-area ellipses and each row is a literal query point. This lower matches the preceding dual upper. Distinct columns in the retained source have distinct restrictions (or may be chosen distinct as cubic functions), and if desired one can include a finite distinguishing strict comparison for each distinct pair before embedding, then discard these supplemental rows. Thus duplicate geometric labels do not artificially increase any lower.
- Union lower: the source Corollary lattice-envelope gives n cubics with Ω(n α(n)) strict winner changes. Choose one abscissa inside each consecutive winner interval, and a height strictly between the unique maximal cubic and all others, producing singleton membership rows with consecutive different labels. The area-preserving patch realizes every singleton strictly. Since all actual ellipses share the reference center as an interior point, the corresponding ellipse is the unique radial winner on the ray through each row point. Distinct consecutive radial winners force a boundary change/intersection between their rays by continuity. The row rays are ordered as the abscissas (the points have only a positive radial displacement from the base circle and angles 2 arctan(tx_i)). Hence there are Ω(n α(n)) actual union boundary pieces/winner changes. Generic translation perturbations preserve the strict witness table and common area, if vertices are counted only in general position. This lower matches the preceding hereditary union upper for fixed κ.
For any fixed κ>1 choose E0 with aspect strictly below κ (even the unit disk itself) and U small enough that every realized ellipse has aspect below κ. The argument does not require available axis-parallel anisotropy or unequal areas. Transforming a common-area family of hard traces to arbitrary fixed area is just a global dilation. For every R one can choose such a finite instance; nothing here claims that a single finite stock realizes all thresholds at once.

## 3. Independent exact controls
Replay uses Python stdlib fractions only. It independently generates random rational cubic incidence banks with strict positive and negative comparisons and pure-mode columns. It checks Taylor margins, actual signed ellipse evaluations, exact determinant-one positive matrices, a small neighborhood aspect bound (257/256), common strict interior origin, all rows in strictly convex position, and independent physical affine transformation to a noncircular equal-area reference. The native exact run passes 24 banks with 4093 strict comparisons (1929 inside, 2164 outside), 303 actual positive determinant-one matrices, 4049 convex position checks, and 4093 transformed real comparisons. This is a control on the local geometric mechanism, not an independent rerun of the original enormous combinatorial lower-bound table.
