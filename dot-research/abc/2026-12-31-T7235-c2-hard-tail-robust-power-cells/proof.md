# C2/C6 auxiliary: hard overlap tails force robust hit hulls into true power cells

The actual ball score difference cancels the squared-norm term. This yields a very simple global coherence property beyond merely pairwise strict affine separation: robust hit hulls lie in simultaneous power cells of the same genuine ball parameters. We include its probability and path consequences. It is not, by itself, a bound on the number of disjoint robust cores or a general strong-net closure.

## 1. Deterministic robust-cell inclusion

Let P be a finite distinct physical stock in R^3, and let I be an actual ordinary open-ball trace of size k. For any fixed integer t>=0 with 4t<k, define the robust stock hit core
\[
            K_t(I)=\bigcap_{D\subseteq I,\ |D|\le t}
                                  \operatorname{conv}(I\setminus D).
\tag{1}
\]
This intersection is nonempty by Helly in R^3: any four of its finitely many constituent convex hulls share at least k-4t>0 actual labels. It is contained in the convex hull of I, hence in the actual open query ball by convexity.

Write the true squared power with positive-inside convention as
\[
           F_I(x)=r_I^2-\|x-c_I\|^2
                 = v_I\cdot(x,1)-\|x\|^2,\quad
           v_I=(2c_I,r_I^2-\|c_I\|^2)\in{\mathbb R}^4.
\tag{2}
\]
For every actual reference J with |I intersect J|<=t, each actual exclusive point p in I minus J satisfies F_I(p)>0>=F_J(p). The difference F_I-F_J is an actual affine form, so it is strictly positive throughout conv(I minus J), including its boundary. But (1) lies in that convex hull (delete D=I intersect J). Consequently
\[
 K_t(I)\subset
      \{u:F_I(u)>0,\quad F_I(u)>F_J(u)
                         \text{ for every actual }J
                         \text{ with } |I\cap J|\le t\}.
\tag{3}
\]
This is a simultaneous assertion against every low-overlap reference; the same point u may be used for all of them, and the whole robust core works. No choice of independent artificial separators is involved.

In particular in an indexed family of distinct actual rows with pairwise overlap at most t and each row size >4t, the ordinary strict power cells
\[
             C_I={u:F_I(u)>F_J(u)\ \forall J\ne I}
\tag{4}
\]
are pairwise disjoint open convex sets, each contains the entire nonempty robust core K_t(I), and has a point that actually lies in the interior of its own true ball. The cores may have lower affine dimension, and our claim includes that case. Distinct actual row traces imply distinct score vectors v_I for any chosen actual ball representative. At a point in C_I, (2) also gives true exposure v_I dot(u,1)>v_J dot(u,1) for all other vectors: exposure is by a functional with positive final coefficient and an actual finite real probe u inside I, not an arbitrary supporting functional.

## 2. Weighted-tail consequence in the genuine query parameter geometry

Suppose the law pi on actual exact-k ball traces has the hard overlap tail
\[
            \pi\{J:|I\cap J|\ge s\}
                  \le N^{-1}(\ln N)^C e^{-\ell s}
\tag{5}
\]
for every fixed actual row I and integral s>=1, with k>=a ln N for fixed a,ell>0. Fix 0<zeta<1/4 and put t=floor(zeta k). For every I choose any u_I in its nonempty K_t(I). In the actual parameter space R^4, the halfspace
\[
       \{v: v\cdot(u_I,1)\ge v_I\cdot(u_I,1)\}
\tag{6}
\]
contains v_I and contains no row J of overlap <=t by (3). Its pi-mass is therefore at most
\[
              N^{-1}(\ln N)^C e^{-\ell(t+1)}
                            \le N^{-1-\ell a\zeta+o(1)}.
\tag{7}
\]
One may also take a slightly lower power threshold than F_I(u_I), staying above all finite low-reference values, if a strict cap convention including I is desired. Since F_I(u_I)>0 this probe is genuinely inside its original ball.

For any fixed 0<gamma<ell a zeta, draw m=ceil(N^{1+gamma}) rows independently under pi, retaining multiplicity at first. Conditionally on any occurrence I, the probability another occurrence overlaps it in >t actual labels is at most (m-1) times (7), which tends to zero. Hence the expected fraction of occurrences having any such neighbor is o(1), and there exists a realization with that fraction o(1). Remove every such occurrence, including all duplicated rows (a duplicate shares k>t labels). At least (1-o(1))m distinct actual rows survive, with pairwise overlap <=t, and their actual scores therefore satisfy (3)–(4).

This proves that an expensive law at the logarithmic threshold necessarily yields a genuinely superlinear family of actual ball parameters, with disjoint nonempty strict power cells each containing the entire robust core of its true hit set. It also yields exposed convex position in query parameter space via the actual power witnesses, rather than requiring rows to be normalized by an arbitrary projective representation. For a common fixed radius the query parameters already live on a strictly concave paraboloid, so convex position alone is automatic; the robust cell inclusion and actual inside witness are the additional content here. The overlap fraction zeta can be any fixed sufficiently small positive constant, but the resulting exponent gamma is correspondingly small. This does not evade the earlier relative-incidence theorem's zeta(epsilon) quantifier, nor count arbitrary power cells.

## 3. Two exact paths related to the robust cores

A useful coherence property holds for any finite actual ball bank, even without overlap assumptions. Let its closed power cells be
\[
                         \overline C_I=\{u:F_I(u)\ge F_J(u)
                                               \ \forall J\}.
\]
For a physical stock label p hit by at least one row, put U_p=the union of the closed cells of rows hitting p. Then U_p is star-shaped about p. Indeed at p every maximum-power row hits p (some power is positive). If x belongs to a closed cell of row I hitting p, then for every outsider J missing p the affine difference F_I-F_J is nonnegative at x and strictly positive at p. At every interior point of the segment from x to p it is strictly positive. Thus no outsider can be a winning-power row along that segment's interior. Its endpoints remain in U_p, proving the assertion including ties. In particular a segment from any robust-core point in C_I to one of I's actual hits lies only in power cells of rows that also hit the latter label (apart from harmless boundary ties at endpoints).

Also let I,J be two rows in the sparse family from §1, and p in I minus J, q in J minus I. For any x in K_t(I), y in K_t(J), the actual affine difference F_I-F_J has strictly positive sign at both x,p and strictly negative sign at both y,q, by (3) and the exclusive hits. Therefore [x,p] and [y,q] cannot intersect; they lie in opposite strict halfspaces. This supplements pairwise separability with a path formulation that may be useful in a genuine projected planar or low-dimensional control. In arbitrary 3D disjoint segments do not automatically give a planar-incidence count, and no such count is claimed here.


The companion exact integer geometry replay uses seven actual balls on 69 physical sites, with 10–11 hits apiece and maximum pair overlap one. Exact tetrahedral barycentric controls test 574 hull memberships after deleting each possible actual hit, 49 robust-core probes, 294 strict power inequalities and 294 actual query-parameter exposures. An actual high-overlap dominating reference explicitly shows why it must be excluded. The same bank supplies 11,025 core-to-hit star path checks (84 power ties), another 15,365 checks from arbitrary closed-cell points, and 13,716 opposite-halfspace exclusive segment controls. A separate collinear stock verifies 126 degenerate robust interval and power assertions. These are exact physical controls, not a sample realization of the posited hard law.
