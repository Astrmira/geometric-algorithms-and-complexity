# C2: a second contact primitive, and a double-contact dispersed comb whose intended sphere hits necessarily overhit outsiders

## 1. Actual shallow-ball geometry gives a second contact constraint

Assume the common normalized cube, common comparable curvature bin, and actual all-candidate middle-point, width and overlap hypotheses of the earlier reciprocal-anchor/contact packets. Let the true normalized score of row i be
\[
 f_i(u)=z-\alpha_i x-\beta_i y-\kappa_i\|u\|^2-\tau_i>0 ,
\]
with \(0<f_i(p)\le\sigma\kappa_0\) at marked p and \(\kappa_i\in[\kappa_0,2\kappa_0]\). The mark lies in its actual near-line strip \(|y_p-m_i x_p-b_i|\le w_i\). At a shared p, write midpoint parameters \(m_*=(m_i+m_j)/2,\ b_*=(b_i+b_j)/2\), and Δ for parameter differences from i to j.

Prior actual comparisons give
\[
     |\Delta\alpha+m_*\Delta\beta|\le C\kappa_0,\qquad
     |\Delta m\,\Delta\beta|\le C\kappa_0,\qquad
     |\Delta\beta|\le C\kappa_0/L_p .
\]
Both width bounds \(w_i,w_j\le\sigma L_p\) use the entire candidate-bank hypothesis including remote extremes, as previously audited.

Subtract the two **actual** marked scores at p:
\[
    \Delta\alpha x_p+\Delta\beta y_p+\Delta\kappa\|p\|^2+
                 \Delta\tau=f_i(p)-f_j(p).
\]
Since \(|y_p-m_*x_p-b_*|\le(w_i+w_j)/2\) and \(|x_p|\le1,\ \|p\|^2\le3\), rearrangement gives the second true approximate contact primitive
\[
                               |\Delta\tau + b_*\Delta\beta|\le C'\kappa_0.    \tag{1}
\]
The residual terms are the small score difference, at most \(3\kappa_0\) curvature difference term, the x times first-contact error, and the actual yz-strip displacement times \(\Delta\beta\), bounded by \(O(\sigma\kappa_0)\). Thus every shared-mark row cycle has bounded signed polygon area both in (m,β) and in (b,β). Here b is the original strip intercept; it is not the beta coefficient.

This seems a stronger noncommutative geometric constraint than the first three-parameter contact law. The construction below shows that **even both exact primitive laws, true planar line incidences, uniform horizontal dispersion and exact intended shallow sphere hits do not by themselves enforce the actual full trace**. The failure is an explicit outsider positive hit in the same physical balls.

## 2. A real double-contact integer row lattice

Choose an integer base \(B>256\), levels \(k\ge3\), \(K=k-1\), \(A=B^{k-1}\), and a block length \(d=A\) (large integers are useful purely to separate scales). Define
\[
    X=10dKA,\quad Z=4XdKA,\quad
    {\cal R}=[-X,X]^3_\mathbb Z\times[-Z,Z]^2_\mathbb Z,\quad
    M=(2X+1)^3(2Z+1)^2 .
\]
A row is an integer vector \((x,s,y,z_1,z_2)\). Its **actual real** normalized row parameters are
\[
 \begin{aligned}
     m&=x/X,\quad b=s/X,\quad\beta=y/X,\\
     \alpha&=(z_1-xy)/(2X^2),\qquad
     \tau=(z_2-sy)/(2X^2),\\
     \kappa_0&=d^2 KA/X^2=1/(100KA).
 \end{aligned}
\]
Both \(|\alpha|,|\tau|\le0.7\), all m,b,β are bounded by 1, and \(\kappa_0\) is positive arbitrarily small.

For each level \(j=0,\ldots,k-1\) define integer direction values
\[
       a_j=K B^j,\qquad c_j=-j B^j,\qquad h_j=B^{k-1-j}.
\]
In particular \(a_jh_j=KA\) is constant and \(-c_j/a_j=j/K\) varies **uniformly**, not lacunarily. The following actual integer straight trajectories partition the lattice into orbits:
\[
 \big(x+t a_j,\ s+t c_j,\ y+t h_j,\
       z_1+t(y a_j-x h_j),\
       z_2+t(y c_j-s h_j)\big),\qquad t\in\mathbb Z.             \tag{2}
\]
Indeed the central velocity factors are constant along a trajectory. As in the one-contact construction, select the unique representative with x-coordinate residue in [0,a_j), then partition integer trajectory parameters into consecutive blocks of d. Each complete block lying in the outer row stock becomes a distinct stock label. A row's **intended** marked incidences are its complete blocks. Full actual ball membership will be considered separately below.

Any two rows in a level-j block with parameter difference t'-t satisfy exactly
\[
 \Delta\alpha+\tfrac12(m_i+m_{i'})\Delta\beta=0,\quad
 \Delta\tau+\tfrac12(b_i+b_{i'})\Delta\beta=0.
                                                                       \tag{3}
\]
This follows by the same cancellation as in the first Heisenberg model, once for (x,y,z₁) and once for (s,y,z₂). Moreover
\[
                   |\Delta m\Delta\beta|\le\kappa_0,
                  \qquad |\Delta b\Delta\beta|\le\kappa_0.
\]
Different same-level labels are disjoint; trajectories from different levels have nonparallel projected (x,y) directions and hence at most one common row. The **intended** label-pair codegree is one.

## 3. Density, reciprocal aspects and genuine horizontal dispersion of intended labels

Each complete block has d original rows and labels at one level are disjoint; total stock label count \(N\le kM/d\). Every row in the central half-width box lies in a complete block at every level, because d steps in any x,s,y coordinate move at most \(dKA=X/10\), and in either central coordinate at most \(dXKA=Z/4\). All starting half-widths are even; there are more than \(M/32\) central rows. Thus original incidence total exceeds \(kM/32\).

Prune iteratively rows of intended degree <k/128 and labels of intended degree <d/128. At most \(kM/128 + (d/128)N\le kM/64\) incidences are deleted, so survivors exceed \(kM/64\), with at least \(M/64\) surviving rows. Each row has ≥k/128 distinct level labels, each label ≥d/128 distinct intended rows, and their original block length ≤d. In a retained label the trajectory t-span is therefore ≥d/256 for large d; bottom/top constant-fraction groups are robustly separated as well. The actual slope span of a level-j label is between constants times \(d a_j/X\), its beta span exactly the corresponding reciprocal-direction factor times that scale, and their product lies between fixed positive multiples of \(\kappa_0\) and \(\kappa_0\). Adjacent level aspect scales separate by B up to those constants; B may be chosen arbitrarily large. Every surviving row still participates in Ω(k) different scales.

As \(d=A=B^{k-1}\), \(M=\Theta(K^7 A^{14})\), \(N\le O(kK^7 A^{13})\). Thus the surviving row count is polynomially superlinear in N (at least \( (N/\operatorname{polylog}N)^{14/13}\) up to constants), each row has Ω(log N) marked labels, and average intended label degree is polynomial in N. This exact count is only for the intended incidence system.

For each retained label p of level j assign actual real projected coordinates
\[
                         x_p=j/K,\qquad y_p=m_i x_p+b_i
\]
using any of its intended incident rows. Equation (2) makes the second coordinate invariant along its whole block, since \(a_j x_p+c_j=0\). Thus each intended row really has its labels projecting onto its exact line \(y=m_i x+b_i\).

Unlike the previous Heisenberg comb, x-coordinates are a subset of the **uniform** mesh \(j/K\). Every row has ≥k/128 distinct mesh levels, and any interval of length \(\rho\) contains at most \(\rho K+2\) of them, hence fraction at most \(128\rho+256/k\) for every such row. Choose fixed \(\rho\) sufficiently small and then k large; this is uniform horizontal nonconcentration in the common cube (up to its fixed coordinate ranges). The middle half of each row's ordered marks also has a uniform linear fraction of marks on each side at x-distance at least \(\rho\). Other intended rows share at most one label pair in the codegree sense; intended cross-overlap is not the same as actual full sphere overlap, a crucial distinction preserved below.

## 4. Exact real spheres hit every intended label with an arbitrarily shallow positive score

For every surviving row take the genuine ball with center
\[
          c_i=(-\alpha_i/(2\kappa_0),-\beta_i/(2\kappa_0),1/(2\kappa_0)),
          \qquad R_i^2=\|c_i\|^2-\tau_i/\kappa_0 .
\]
Radius squared is positive since \(|\tau_i|\le0.7\) and \(\kappa_0\) is sufficiently small. Its normalized true score is exactly
\[
             f_i(x,y,z)=z-\alpha_i x-\beta_i y
                        -\kappa_0(x^2+y^2+z^2)-\tau_i .
\]

For a retained label p, define \(T_p=\alpha_i x_p+\beta_i y_p+\tau_i\) using any of its intended incident rows. This is independent of that row, because
\[
 \Delta T_p
   =\Delta\beta\,\big(y_p-m_*x_p-b_*\big)=0
\]
by the exact double contact identities (3) and the true projected incidence relation at both rows. Thus every intended block is an exact common true score-threshold fiber in the given ordinary ball family.

Choose a different small positive \(\delta_p\in(\delta,2\delta)\) for each label as needed, where δ>0 may be arbitrarily tiny relative to \(\kappa_0\). Give p real third coordinate \(z_p\) solving
\[
           z_p-\kappa_0(x_p^2+y_p^2+z_p^2)=T_p+\delta_p.           \tag{4}
\]
This has a unique solution in a fixed bounded interval, e.g. [-8,8], for sufficiently small \(\kappa_0\): \(|x_p|\le1, |y_p|\le2, |T_p|\le3.4\), and the left side is strictly increasing there with derivative \(1-2\kappa_0z>0\), covering the needed right values. A uniform global rescaling places all points in one bounded normalized cube if desired. The δ choices can ensure all stock labels are distinct physical points: different projected positions already distinguish labels, while at coincident positions the strictly monotone equation in z permits avoiding the finitely many previously chosen values by a suitable δ_p in its open interval. Every intended row now has true score \(f_i(p)=\delta_p>0\) and arbitrarily shallow raw power \(f_i(p)/\kappa_0\).

This says true ball membership at all intended incidences, **not equality of actual traces to the intended incidence table**.

## 5. The unavoidable true outsider hit in this sphere assignment

There are at least \(M/64\) surviving rows, which for large parameters exceeds the number of possible first-four coordinate tuples \((x,s,y,z_1)\). Indeed the latter count is \(M/(2Z+1)\). By pigeonhole choose two retained rows i,r with the same first four coordinates and \(z_{2,r}<z_{2,i}\). Both have at least k/128 intended marks. Choose any retained intended label p of row i. Row r is not in its block: the trajectory is injective in x, and r has the same x-coordinate as i but is a different row. On the other hand both rows have exactly the same m,b,β,α,κ₀; only
\[
                        \tau_r<\tau_i
\]
differs. For the actual physical point p in (4),
\[
                        f_r(p)=f_i(p)+\tau_i-\tau_r>0 .
\]
This is a true positive **outsider hit inside the actual ball family**, including after the intended pruning. No selection of δ_p in its positive range removes this hit. More generally these nested-radius fibers cannot realize their intended exclusive marks.

Therefore the above construction **is not a counterexample to the low actual-overlap or actual point-pair codegree conjecture**. Its intended incidence table has codegree one and uniform horizontal dispersion, but the actual sphere hit sets do not equal that table; many extra hits can occur. The example isolates a genuine difference between the two conditions.

All the following alone are compatible with a polynomially dense intended bank: actual real row parameters, exact two primitive contact constraints, arbitrary reciprocal span scales, true collinear projected mark positions with uniform horizontal dispersion, and arbitrarily shallow actual positive sphere score at every intended incidence. What this construction cannot satisfy is **exterior miss validity for the actual original ball traces** (or the actual exclusive-middle inequalities using competitors' true misses). This shows a prospective proof of the remaining reciprocal-comb problem must use actual outside signs/true separability beyond these equalities and parameter constraints. It does not claim that no other sphere representation of related combinatorial families could exist, or that this set has all of main 103's true hypotheses.

## 6. Independent exact controls

The compact five-dimensional toy banks explicitly enumerate all integer row trajectories and complete blocks (reduced box constants, not the asymptotic parameter scaling). They contain 68,092 real row-parameter points, 4,437 distinct abstract labels and 8,874 intended incidences. Direct per-row insertion of all 375 induced label pairs verifies codegree one. The reduced pruning thresholds for this small control are row degree at least one and label degree at least two; 8,499 rows remain. For every pair of rows within a surviving block the replay verifies both exact real contact identities and both reciprocal product inequalities, yielding 4,437 checks of each. It also evaluates 8,874 genuine planar coordinates on their intended row lines and 8,874 exact equal sphere linear thresholds. The toy examples are intended to verify the lattice and projection algebra, not the asymptotic density constants. Independent 216 uniform-mesh interval counts test the simple horizontal-dispersion estimate.

A separate physical sphere replay uses the literal large-scale normalization and three explicit labels on different trajectories. It constructs rational z-values by exact integer-grid root bisection of the actual sphere score, with a prescribed tiny positive score rather than a point asserted to lie on an idealized paraboloid. Twelve intended physical row-point pairs all have exactly equal strictly positive actual scores per label within the requested shallow range. For each label a concrete actual outsider row with the same center and lower \(\tau\) (larger actual radius) has a rigorously positive score strictly exceeding the intended one. All three outsider hits and all three nested-radius checks pass. Consequently real outside miss failure is directly demonstrated in these balls, not merely asserted from the abstract lattice.

The analytic asymptotic result and its explicit false-positive obstruction are the preceding argument. It is intentionally not called a true low-codegree ball counterexample: codegree and mark counts refer to the intended abstract table, and the replay verifies why they are not the actual full sphere traces.
