# Fixed-center robust rotating-body strong nets with no curvature or aspect dependence

Let K be any compact convex planar body containing its fixed rotation center in its interior. Fix shrink margin η∈(0,1), and an allowed interval of rotation angles of length β≤2π. A range is called heavy when the inner body (1−η)R_θ K contains at least an ε-fraction of the finite unweighted stock; the selected strong net needs only meet the outer body R_θ K. Then a net exists of size

    O( log(2+β/sqrt(η)) / ε ).

This estimate does not depend on K's smoothness, radial superlevel component count, aspect ratio, or numerical input precision. It is a fixed-center robust result; it makes no claim for translation-and-resizing families, nor does it contradict the zero-margin arbitrary smooth-body VC counterexample. For a positive angular interval length β>0 and fixed 0<ε≤1/2 the logarithmic dependence as η→0 is genuinely necessary for worst-case bodies, even close to round ones. For β>0 and 0<ε≤1/2 the more general lower construction below gives Ω(log(2+εβ/sqrt(η))/ε) when η is sufficiently small (absolute), and we make no claim to close the possible logarithmic gap for simultaneous ε,η variation.

## 1. Polar support geometry controls deep connected components

Let K° be the polar about the center, and let H(φ)=h_{K°}(u_φ)>0 be its support function. The radial function of K equals 1/H(φ), directly from the polar relation. A data point at radius r>0, angle ψ, is in the outer body iff H(ψ−θ)≤1/r=t, and in the inner iff H(ψ−θ)≤(1−η)t.

For any fixed finite data label on the allowed angle interval, retain only those connected components of its outer membership set that contain a point of its inner membership set. This produces an intermediate membership set containing inner membership and contained in outer membership. Although the original weak outer set could have infinitely many components, the retained collection is finite with a uniform bound.

Indeed take points of the deep set in two consecutive distinct such components, in the linear order of the angle interval (use a lift of the angle). Between them there is a point where H>t; the maximum M on the closed arc between the two deep representatives is attained in its interior and is >t. At an angular local maximum of a support function, the point M u_0 belongs to K°: choose any support maximizer z with z·u_0=M. Its tangential component must be zero since otherwise the smooth function z·u_φ increases to one side of that angle, contradicting local maximality of H. Thus z=M u_0 and for every angle φ,

    H(φ) ≥ M cos(φ−φ_0).

Each of the two deep representative points has H≤(1−η)t<(1−η)M; its angular distance on the respective side of φ_0 is at least α=arccos(1−η) (if already ≥π/2 the assertion is automatic; otherwise compare cosine). Hence different deep components have representatives separated by at least 2α along the interval. If there were more than 1+floor(β/(2α)) retained components one could choose that many in increasing order and contradict the length bound. This also rules out infinitely many retained components, without imposing any regularity on the remaining discarded outer components. The selected intermediate set is a finite union of closed intervals or singletons, since each is a connected component of a closed subset of a compact interval. The center label, if present, belongs everywhere.

The same argument may be used for strictly open outer/inner bodies, using open component membership, whenever the required outer exclusion is ≥t: deep values <(1−η)t still give strict cosine separation and the selected open arcs may be relatively open at interval endpoints. Thus no boundary convention is silently needed.

Finally α≥sqrt(2η) because 1−cos α≤α²/2. Consequently the effective membership component count is

    m_eff ≤ 1+floor(β/(2 sqrt(2η))).

Apply the previously verified primal sweep/block/core/repair theorem to these intermediate membership sets, using the actual finite stock labels. Every inner-heavy query is intermediate-heavy, and hitting the intermediate trace hits the outer query. Hence the O(log(m_eff+1)/ε) bound proves the assertion.

## 2. Real robust coded lower for sufficiently small margin

Assume here β>0 and 0<ε≤1/2 (when β=0 a single heavy direction needs just one label). For completeness we construct actual strictly convex C² near-circular bodies with large robust coding; real-analytic approximation of the final profile is optional, since its strict margins and positive curvature can be preserved by uniform C² trigonometric approximation. This lower uses η small enough below an absolute constant. Write g=floor(1/(2ε)) for 0<ε≤1/2. Let w≥24 sqrt(η) be a small rational width and choose a rational equally spaced unit-circle angular grid of step Δ within [3w,4w] (possible by density of rational unit directions). Use the independent Euler de Bruijn order-d linear word described in the preceding primal proof. Choose d≥2 so that a code patch of about 2^d sites and g widely separated angle clusters, their shifts and the full relative angles can fit into the prescribed allowed angular interval and a nonwrapping circular arc. In concrete terms it suffices that C g 2^d Δ ≤ min(β,1) with an absolute constant C (take C=40). A patch with d=2 is used only when this condition allows it.

Define the radial function

    ρ(φ)=1−2η + 4η sum_{j:bit_j=1} (1−||u_φ−u_{jΔ}||²/w²)_+³.

The individual supports of the bumps are disjoint, since consecutive grid sites have chord distance greater than 2w (for a sufficiently small grid, 2sin(Δ/2)≥(5/6)Δ≥(5/2)w). The bump function of squared chord distance is C² on the circle: the cubic and its first two derivatives vanish at the support edge. Put s=||u_φ−u_{jΔ}||²/w². Within a bump |s'|≤2/w, |s''|≤2/w²; hence |[(1−s)^3]''|≤30/w², so |ρ''|≤120η/w²≤120/24²<1/4. Since ρ>1−2η and ρ≤1+2η, for η sufficiently small (e.g. η≤1/16) the polar curvature numerator ρ²+2ρ'^2−ρρ'' is positive everywhere. As in the prior radial proof the regular polar curve then gives a genuine strictly convex C² body. Near-circle value closeness is O(η), while curvature is uniformly bounded. If arbitrary C² closeness is desired as η→0, one may pick a larger constant width for a given closeness target, losing only absolute-code constants for fixed target.

At a one-coded sample direction, ρ=1+2η, so its unit-radius data point belongs strictly to the inner body because (1−η)(1+2η)=1+η−2η²>1. At a zero-coded direction and outside all supports, ρ=1−2η<1, so a unit-radius point lies strictly outside even the outer body. Use the g independent clusters of d consecutive data positions with starts separated by more than twice the whole code patch length (including bump widths). Aligning an arbitrary d-bit window of this code with its cluster yields a true rotated body whose inner trace includes exactly the selected unit-circle labels in that cluster, and whose outer trace includes the very same labels and no other cluster. The coding comparisons are exact strict geometric inequalities. Each ceil(d/2)-subset is heavy in the whole stock (εgd≤d/2). Therefore any robust strong net takes at least g(floor(d/2)+1) labels.

For the situation where this coding patch does not fit and the logarithmic factor in the lower bound is bounded, an actual very thin ellipse gives an independent Ω(1/ε) lower. Choose N=floor(1/ε) distinct angles in the allowed interval, separated projectively (using a subinterval of length<π). Put one stock point of radius r=1−2η on each angle. A centered ellipse of major semiaxis one and sufficiently small positive minor semiaxis b meets its aligned point strictly even after inner shrink (1−η), and excludes all the others in its outer body if b<r min_{i≠j}|sin(θ_i−θ_j)|. Such b>0 exists since the stock is finite. Each singleton is heavy, so all N labels are required. Combining this lower with the coded construction yields the stated order Ω(log(2+ε min(β,1)/sqrt(η))/ε); because β≤2π this is equivalent up to universal constant factors to the β formula in the theorem. In particular fixed ε>0 and fixed β>0 give the growing logarithmic factor as η→0. The lower bodies may depend on all these parameters.

## 3. Independent exact controls

The replay evaluates true polygon support functions at rational unit directions and uses exact deep/outer comparisons, including multiple separated excursions and support maximizer radial inequalities. It constructs actual convex coded radial bodies with disjoint polynomial chord-bump supports (the curvature bound is analytic and rational where all parameters are rational), independently checks every strict inner-positive/outer-negative rotated data point for de Bruijn windows and actual independent clusters, and checks the thin-ellipse singleton fallback by exact squared ellipse powers. These finite controls do not claim a matching lower for every simultaneous ε,η combination, and do not replace the above component-separation proof.
