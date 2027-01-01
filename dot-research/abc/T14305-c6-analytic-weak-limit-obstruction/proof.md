# Weak-limit measure obstruction to the constant-scale sharp independence exponent

## Theorem

Let M⊂S³ be a fixed compact connected real-analytic embedded 2D surface with at least one nonumbilic point. Take arbitrary finite stocks P_N⊂M of N distinct labels (no covering, separation, or regularity assumption). Suppose their empirical probability measures converge weakly along a sequence N→∞ to μ.

If μ is absolutely continuous with respect to the ordinary 2D surface area measure of M, then
f_1(conv P_N)=o(N²), f_3(conv P_N)=o(N²), and alpha(conv P_N)=ω(N^{2/3})
along that sequence. In fact if μ has any nonzero absolutely-continuous component, even if also singular, the last independence conclusion holds for the original stocks.

Consequently any sequence on such a fixed analytic surface whose full-facet independence number is O(N^{2/3}) must have **every** subsequential weak empirical limit purely singular with respect to area. This is an intrinsic measure-concentration obstruction independent of uniform mesh assumptions. It does not rule out N^{2/3+o(1)} with a slowly diverging subpolynomial factor, nor a singular extremal stock on the fixed surface.

## 1. The analytic common-normal null set

Use the tangent projector determinant
g(p,q)=det(P_T(p)+P_T(q))
from the preceding analytic-surface quasiuniform theorem. It is a globally real-analytic, nonidentically-zero function on the connected M×M, because a nonumbilic point and a nearby point with distinct nonzero principal-direction displacements have transverse tangent planes. Equivalently g(p,q)=0 iff the two tangent planes have a nonzero common ambient normal. The zero set has product surface-area measure zero: this follows, for example, from the already established finite directional-derivative/Fubini power sublevel bound for this g. We only need its qualitative measure-zero consequence here.

## 2. Limiting edge incidence measures

Write μ_N=N^{-1} sum_{p∈P_N} δ_p. Let the ordered edge endpoint measure of the actual convex hull be
ν_N=N^{-2} sum_{ordered (p,q) that form an actual hull edge} δ_(p,q).
It is a nonnegative finite measure on the compact product M×M, of mass 2 f_1/N², and ν_N≤μ_N⊗μ_N as measures because all ordered edge label pairs occur among the full ordered pairs. Extract a further weakly convergent subsequence ν_N→ν whenever needed. Weak product convergence μ_N⊗μ_N→μ⊗μ (on compact metric products, by approximation of continuous functions by finite sums of separated products) yields ν≤μ⊗μ. In particular ν is supported on K×K for K=supp μ.

Any (p,q) in supp ν is a limit of actual edge pairs along a subsequence: every product neighborhood has positive limiting ν-measure, hence eventually contains pairs from ν_N by the open-set lower limit inequality for weak convergence. A diagonal shrinking-neighborhood choice produces actual endpoints p_N→p,q_N→q. At each actual hull edge choose a unit outward supporting normal n_N sharing its support value at those endpoints. Extract a subsequence n_N→n∈S³. For any x∈K, every open neighborhood of x has positive μ measure and hence contains sample points for all sufficiently large N on this subsequence. Therefore one may choose x_N∈P_N with x_N→x. Passing the actual support inequality n_N·x_N≤n_N·p_N to the limit gives
n·x≤n·p for every x∈K, and n·q=n·p.
Consequently every limiting edge pair has a common linear support normal for the compact support K.

This uses only K, not any assumption that the finite samples are δ-nets of the whole surface or even of K. Sparse outlying vertices do not weaken the necessary limiting support inequality on K.

## 3. Absolutely continuous weak limits force zero edge mass

Assume first μ is absolutely continuous with respect to area on M. Since μ(K)=1 and K is measurable, the surface-area Lebesgue density theorem gives that μ-almost every point of K is an area density point of K in M. This follows in any local regular chart, where area has a positive smooth Jacobian. At such a density point p, a linear support n·x of K attaining its maximum there must have zero tangent derivative on M at p. Indeed if the tangent-gradient were nonzero, in a small coordinate cone of directions positively aligned with that gradient, Taylor's first-order expansion would give n·x>n·p at all sufficiently near nonzero coordinates in that cone. Its proportion of any small chart ball is bounded below by a positive constant, so a density point of K must have some K point in that increasing cone, contradiction.

Since ν≤μ⊗μ, for ν-almost every limiting edge pair its two endpoints are both such density points. The common support normal from Section 2 is then perpendicular to both tangent planes, so g(p,q)=0 at ν-almost every pair. But μ⊗μ is absolutely continuous with respect to product surface area, and g's zero set has product area zero by Section 1. Therefore ν has mass zero. If f_1/N² did not tend to zero, we could extract a subsequence of positive limiting edge mass and then a weak limit ν of positive mass on compact M×M, contradiction. Thus f_1=o(N²).

For sufficiently large N the actual sample hull is full-dimensional. Indeed any proper affine hyperplane has intersection with M of area zero: its affine defining functional is analytic and not identically zero on M, since the nonumbilic point implies full affine span; apply the analytic zero-set fact. The positive-area support of an absolutely continuous probability μ therefore cannot lie in a proper affine hyperplane. Choose five affinely independent points of K; the samples approximate them, preserving their five-point affine determinant for sufficiently large N. All distinct sphere labels are vertices. The ordinary 4D Euler and incidence inequality f_3≤f_1−f_0 gives f_3=o(N²).

With T=f_3=o(N²), independently retain each label with probability p=min(1,(N/(4T))^{1/3}) (if T=0 take p=1), and delete one retained vertex per wholly retained facet. Every facet has at least four vertices, so expected remaining size≥pN−Tp⁴≥3pN/4. Thus
alpha/N^{2/3} ≥ c min(N^{1/3}, (N²/T)^{1/3})→∞.
This proves the asserted ω(N^{2/3}) bound, including nonsimplicial hulls.

## 4. Any positive absolutely continuous component is enough for original independence

Let μ have a nonzero absolutely-continuous component λ in its Lebesgue decomposition with respect to surface area, of total mass a>0. We can extract a substock of aN+o(N) labels whose normalized empirical measures converge weakly to λ/a.

Here is the elementary deterministic substock extraction for any finite measure λ≤μ on a compact metric domain. For each integer m choose a finite measurable partition into sets of diameter at most 1/m whose boundaries have μ measure zero. To construct one, cover the compact domain by finitely many sufficiently small open balls whose sphere boundaries have μ measure zero (there are at most countably many bad radii for each center), and take sequential differences to obtain a partition; boundaries remain subsets of the finite union of these null boundaries. Weak convergence then gives μ_N(C)→μ(C) for each cell C of this partition. In each C select an arbitrary number
min(number of available P_N labels in C, floor(N λ(C)))
of distinct labels. Because λ(C)≤μ(C), the selected count divided by N tends to λ(C) for fixed m. Choose a schedule m=m(N) tending to infinity sufficiently slowly that the sum over the finite cells of absolute count errors divided by N tends to zero (a standard diagonal choice, since each fixed partition's total error tends to zero). Uniform continuity of every continuous test function on the compact metric domain, plus cell diameters→0, shows the selected subprobability measures N^{-1}sum_selected δ_p converge weakly to λ. Their masses tend to a, proving the extraction.

Apply Sections 2–3 to the extracted substock of M_N=aN+o(N) labels, whose normalized weak limit λ/a is absolutely continuous. Its actual hull is full-dimensional eventually as proved there, and its facet-independent sets have size ω(M_N^{2/3})=ω(N^{2/3}). Any entire facet of the original hull whose vertices all belong to the extracted substock remains a facet of that substock's full-dimensional hull, because the same spanning face support and exclusion apply. Thus a facet-independent set in the substock is also independent of original facets, including nonsimplicial ones. The original alpha is therefore ω(N^{2/3}).

This proves the necessary singular-limit statement: if alpha=O(N^{2/3}) along a sequence, no weakly convergent empirical subsequence can have a positive-area absolutely-continuous component. The conclusion is qualitative; it is compatible with the broader sharp-exponent N^{2/3+o(1)} conjecture and does not imply a uniform area-concentration rate.

## Scope and relation to other results

Unlike the quasiuniform analytic tangent-sublevel estimate, this theorem does not require separated samples, a specified mesh, or full support on the surface. It shows why any potential constant-scale extremal construction must concentrate on singular limiting measures rather than simply decorating an area-spread stock. It does not give a polynomial exponent gap without finer regularity, and does not prove that singular measures suffice to achieve high transversal ratios.

For disconnected analytic surfaces the pair determinant may vanish identically on some cross-component products. One can still apply the independence inherited-substock argument on a component carrying a positive absolutely-continuous mass with its own nonumbilic connected analytic geometry, but the global f_1=o(N²) statement above was proved for connected M. For nonanalytic smooth surfaces one could use the same proof whenever the common-normal determinant zero set has product area zero; the stated sufficient condition is analytic nonumbilic connected geometry.
