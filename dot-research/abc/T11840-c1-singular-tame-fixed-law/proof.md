# C1: singular tame center loci — the limiting normal frontier, focal mass defect, and arbitrary stock-chosen radius fixed-law theorem

This strengthens 192–195 from globally C² embedded center surfaces with compact graph extensions to **any compact definable allowed center set of dimension at most two**, including genuine singular horns, intersecting sheets, endpoints and nonmanifold strata. The new ingredient is the actual limiting normal graph frontier, whose image has dimension at most one, together with a transverse graph-net proof requiring no curvature bound near the singularities. The result is a full-scale fixed-law theorem for a single (possibly stock-adaptive) radius or bounded finite palette. It does not preclude full logarithmic migrating finite stocks, or arbitrary variable-radius queries.

## 1. Statements

Let Σ⊂R³ be any fixed compact set definable in an o-minimal expansion of the real ordered field, with dim Σ≤2. Use a finite definable C² stratification with the usual frontier condition (strata are locally closed embedded manifolds, frontier lower-dimensional strata). Such stratification is standard; for instance Ta Lê Loi, "Verdier and strict Thom stratifications in o-minimal structures", Illinois J. Math. 42 (1998), 347–356, doi:10.1215/ijm/1256045049, gives the stronger Verdier/Whitney theorem. We need only C² strata and elementary definable dimension, not Whitney compatibility.

For each 2D stratum S let its normal double graph be
\[
        N_S=\{(c,n):c\in S,\ |n|=1,\ n\perp T_cS\}
                     \subset\mathbb R³\times\mathbb S².
\]
Define its normal frontier \(N_S^\partial=\overline{N_S}\setminus N_S\). For each radius r>0 set
\[
 \begin{split}
    Z_\partial(r)&=\bigcup_{\dim S=2}
                            \{c+rn:(c,n)\in N_S^\partial\},\\
    Z_{\rm reg}(r)&=\bigcup_{\dim S=2}
              \{c+rn:(c,n)\in N_S,\ I-rS_n(c)\text{ PSD-singular}\},\\
    Z(r)&=Z_\partial(r)\ \cup\ \overline{Z_{\rm reg}(r)} .
 \end{split}                                                       \tag{1}
\]
These are actual ambient sites of limit tangent data at singular strata and positive focal data on regular strata, not a lifted abstract image. Empty sets allowed.

(a) Z(r) is compact definable of dimension≤1. For any empirical stock sequence \(\mu_N\Rightarrow\mu\) weakly and fixed r>0, every threshold sequence R_N=N/k_N→∞ obeys the concentration-defect bound
\[
       \limsup \frac{\tau_r(P_N,k_N;\Sigma)}{R_N\ln R_N}
                 \le \mu(Z(r))-\liminf \mu_N(Z(r)).
                                                                    \tag{2}
\]
Here physical open balls have exact radius r, select original labels, and may have any center in Σ. Thus any fixed iid law has sublog leading coefficient zero for this center family, even with genuine singular center strata and mass on Z(r).

(b) For every fixed iid Borel probability law μ on R³, on one probability-one event, simultaneously for **all** stock-dependent choices \(r_N>0\), and every k_N with R_N→∞,
\[
                         \tau_{r_N}(P_N,k_N;\Sigma)
                                          =o(R_N\ln R_N).          \tag{3}
\]
A palette of at most any fixed M radii at each stock/threshold likewise has sublog by union of the corresponding nets. The radii may approach zero or infinity. A growing palette or arbitrary continuously variable query radii within one stock is not covered.

## 2. Why the normal frontier is an easy actual data carrier

For a regular 2D stratum S, \(N_S\) is definable and has dimension two: the two unit normals over any point form a finite fiber and are locally continuous C¹ choices. The frontier of a definable set has strictly smaller dimension than that set, so \(\dim N_S^\partial≤1\). Since S is locally closed and its unit normal graph is closed over S (continuous normal data in local charts), \(N_S\) is locally closed; therefore its frontier is closed in its closure, which is compact inside \(\Sigma\times\mathbb S²\). This avoids any need for the tangent planes to extend to a singular boundary point. Thus \(Z_\partial(r)\) is a compact definable image of finitely many at-most-one-dimensional normal frontiers and has dimension≤1.

On a regular chart the derivative of the actual focal map is \(d(c+rn)=(I-rS_n)dc\). On its PSD-singular subset this derivative has rank≤1. As in 193, a definable image of dimension≥2 here would admit a regular C¹ image patch of dimension≥2, and definable choice would give a C¹ local right-inverse on an open subset after C¹ cell decomposition. The chain rule contradicts rank≤1. This argument applies on local charts whether or not the stratum is compact. One can equally use definable constant-rank decomposition of the restricted map. It gives dim \(Z_{\rm reg}(r)≤1\); its closure remains dimension≤1 by the frontier dimension theorem, and is compact because all sites c+rn have c in compact Σ. The union in (1) is therefore compact definable dim≤1.

By the ordered-parameter cell argument of 193 §3, any finite actual stock **on Z(r)** has linear strong nets \(O(R)\) for all unrestricted ordinary balls. The same fact applies to an arbitrary fixed definable set of dimension≤1 (data carrier). This statement is distinct from a low-dimensional center locus: all such center loci already have sublog strong nets for arbitrary physical data by 179, including open interval chart parametrizations and endpoints.

## 3. Uniform removal of near-frontier tangent sites

Fix r>0 and δ>0. Restrict to a stock of actual labels with dist(p,Z(r))≥δ. We prove a sublog upper uniform over that stock, with constants depending on Σ,r,δ.

All ≤1-dimensional center strata are handled by 179, whether or not they are compact individually: finite definable C¹ path components have uniform affine-plane inverse-image component counts. They impose only a fixed finite multiple of its sublog bound.

For a 2D stratum S, choose ε_S>0 small so at every center c within ε_S of its frontier \(\overline S\setminus S\), both actual tangent sites c±rn lie within δ/8 of \(Z_\partial(r)\). More precisely every (c,n)∈N_S above such a c satisfies this. Otherwise take a sequence with center distance to the frontier→0 and unit normals converging after compact extraction. Its limit lies in \(N_S^\partial\), hence its actual focal-distance vector c+rn lies in \(Z_\partial(r)\), a contradiction by continuity of distance. If frontier empty the near-frontier set is empty. Thus for centers near the frontier, **all** actual tangent data sites are uniformly separated from every allowed far-data p by at least 7δ/8, regardless of curvature or its possible divergence.

For centers at distance≥ε_S from the stratum frontier, the allowed center subset is compact within the regular stratum and finitely covered by C² charts with graph extensions. A local tangent sign with PSD-singular Hessian has actual tangent site in \(Z_{\rm reg}(r)\subset Z(r)\), so its small δ-neighborhood contains no allowed data labels. The remaining positive definite or strictly negative directional signs are handled exactly by 191/192 (and all other transverse/far classes). Compactness gives their same fixed-order DS sublog bound on that portion.

It remains to handle the near-frontier regular centers with no bounded-curvature assumption. We use only transverse first derivatives there, not the cap pseudo-disk argument.

## 4. Small-slope definable projection charts near singular sets

Let θ>0 be a small fixed angular tolerance, chosen relative to δ and r below. Cover the unit-normal sphere by finitely many open cones around unit directions n_ℓ, all width≤θ; use either unit normal at each actual center. Restrict S near its frontier to the centers with a unit normal in one fixed cone. Projection to the plane \(n_\ell^\perp\) is then locally nonsingular on S, and in its local graph coordinates all graph gradients have norm ≤tan θ (choose the cone θ strictly below π/4).

Over this projected planar set, the fibers are finite: projection is a local diffeomorphism on the regular surface, so each fiber is discrete there, and definability makes a discrete fiber finite (uniform over parameters). More directly, use a definable C² cylindrical cell decomposition in the projection frame. Every dimension-two cell of the actual stratum portion projects to a dimension-two open planar cell and is the graph of a function: any cell with a one-dimensional vertical fiber over a one-dimensional base would contradict local nonsingularity, and fibers have cardinal dimension zero. The graph is C² on its open domain by the local inverse function theorem on S. Its first derivative bound remains ≤tan θ. The dimension≤1 leftover cells (or any lower-dimensional graph boundaries in this decomposition) are again handled by 179. Thus finitely many graph branches, possibly over noncompact open planar domains with complicated boundary, suffice. **No compact graph extension, curvature bound or uniform second derivative bound is assumed for these branches.**

Subdivide spatially into finitely many definable small-diameter boxes of diameter at most h; the graph portions can be restricted to these, decomposing again into definable graph branches over open domains and low-dimensional leftovers if needed. Choose a point c₀ in each nonempty branch as an anchor and use projection frame coordinates with origin c₀. For every actual center of the branch we have |x|,|y|,|f(x,y)|≤h. Its physical normal at the anchor lies in the selected cone (possibly reverse the sign, irrelevant for the two tangent sites), so
\[
                    |(c_0\pm r n_\ell)-(c_0\pm r n(c_0))|
                                      \le r\,O(\theta).
\]
Choose θ so this is <δ/8, and both ideal frame tangent sites \(c_0\pm r n_\ell\) are at distance at least δ/2 from every allowed far-data label p, by §3. We may now classify labels entirely on this one bounded spatial graph patch without requiring any of its derivatives beyond first order.

If \(|p-c_0|<r-h\) the label is inside every actual query ball of this patch; if \(|p-c_0|>r+h\) it is inside none. The remaining annular labels satisfy \(\big||p-c_0|-r\big|\le h\). Choose a common small \(\eta=\min(\delta/8,r/8)\), and h≪η. For any such annular label the tangent components \(p_T\) in the projection frame have magnitude at least η/4: otherwise as in 186 §3, one signed normal coordinate is within h+|p_T| of ±r, so p is within h+2|p_T|<η of an ideal tangent site, contradiction. Split by dominant tangent component (coordinate i, sign), whose magnitude is ≥η/(4√2).

Exact ordinary ball power on the graph is
\[
      F_{p,r}(x,y)=| (x,y,f(x,y))-p |²-r² .
\]
In the corresponding tangent coordinate i its derivative is
\[
              2(x_i-(p_T)_i)+2(f-p_n) f_i .
\]
The absolute value of all terms other than \(-2(p_T)_i\) is at most \(2h+2(r+2h)\tan\theta\). Choose θ further small enough relative η/r and h further small enough relative η that this is <η/(4√2). Then the derivative has a fixed strict sign throughout the actual graph domain for every label in that dominant-component class. The normal cone partition and spatial box cover remain finite after this uniform choice, because δ,r are fixed. This argument works despite graph curvature tending to infinity.

## 5. One-sided graph envelopes on arbitrary definable planar domains

For each such transverse class choose its dominant coordinate as vertical y, reflecting sign as needed. Its actual graph domain U⊂R² is definable open, not necessarily a rectangle. Cylindrical cell decomposition in this coordinate order covers U by finitely many two-dimensional open cells
\[
                     x\in I,\qquad a(x)<y<b(x)
\]
with continuous definable a,b and finite lower-dimensional leftovers. Since the spatial patch is bounded, vertical endpoints can be taken finite on these cells. The images of lower-dimensional pieces under the definable graph have dimension≤1 and are handled as center loci by 179. This is a finite decomposition depending on chart and orientation, not on individual data labels.

Fix one such cell. For every far-data label in the transverse class, the actual power at fixed x is strictly monotone in y on its vertical interval, so its cap inside the cell is exactly a lower or upper one-sided condition \(y<g_p(x)\) or \(y>g_p(x)\). Threshold g_p(x) is the extremal boundary of that monotone sublevel condition inside the closed endpoint range (use the appropriate endpoint for all/none cases). One should not evaluate f outside its graph domain: this threshold is defined by supremum/infimum of the true inequality on the open vertical interval, and uses endpoints merely as values when the set is empty/full. For actual interior query points the threshold condition is exact. All domain and threshold functions are definable in p and x by ordered-field quantification.

The same uniform component and C¹ graph-piece arguments as 186 §5 now apply. For each label, g_p decomposes into uniformly finitely many C¹ interval graph pieces and singleton x pieces by definability and uniform finite component counts in this fixed family (constant full/empty branches cause no problem). Pairwise shifted equality sets also form a fixed definable family in p,q,shift, with uniform finite component bound s. For the auxiliary envelope net, use the whole lower/upper rays represented by these partial graphs but consider only query points of the original domain cell; on that cell every label membership is exactly preserved. Thus the bounded-order partial-envelope lemma of 186 supplies the same fixed-order sublog bound, selecting original labels (piece multiplicities map back). Generic strict representative query shifts of that lemma occur only in the auxiliary graph family; if one wants them inside the domain, each representative was chosen in its open cell and sufficiently small vertical shifts remain valid. Boundary strata are already separately handled. Repeated actual labels cause no issue for the graph envelopes.

There are finitely many chart portions, transverse classes and planar cells, each with constants depending only on Σ,r,δ. Union these sublog nets at divided heavy thresholds among the finite data classes, and union across the finite center-chart cover (each query belongs to one chart; there is no need to divide threshold by number of center patches). Common-inside/all/none classes cost at most a constant or nothing. This proves a uniform
\[
                      O_{\Sigma,r,\delta}(R[1+\ln B_s(cR)])
                                    =o(R\ln R)                     \tag{4}
\]
for the entire far-data stock on the arbitrary singular tame center locus. It is the exact counterpart of 192 far-data theorem, now including unbounded curvature near singular center strata.

## 6. Concentration defect and compact-radius stock-adaptive extension

For fixed r, partition labels into on-Z(r), far from Z(r) and near-but-not-on. The exact class is linear by §2, far class sublog by (4), and near-but-not-on uses unrestricted ordinary 3D sharp upper. The three-class threshold split of 193, Portmanteau for closed δ-neighborhoods of this compact Z(r), and subtraction of \(\liminf\mu_N(Z(r))\) give (2) word for word, including k small/bounded and repeated label cases. This is an actual geometric concentration-defect bound; no unproved general dimension of a singular normal *cone* is needed because the normal-frontier graph used here has dimension known exactly.

For radii in \([a,b]\) with 0<a≤b<∞, fix any limiting radius r₀ and δ. Off the δ-neighborhood of Z(r₀), the local bounds are uniform for one shared radius r close enough to r₀. For regular interior compact center portions this is exactly 194 §2. Near singular frontiers, choose the ε_S and tangent cones using r₀ above; the tangent-site locations change by at most |r−r₀|, and the annulus uses \(\big||p-c_0|-r_0\big|\le h+|r-r_0|\). All derivative signs in §4 are radius-independent, so the same estimates persist after shrinking the radius tolerance. The graph threshold family remains definable with r as an added parameter, giving one uniform crossing order. Thus the off-Z(r₀) bound is uniform in such a radius neighborhood, just as 194 needed.

The family \(\{(p,r):p\in Z(r)\}\) is definable, including the **fiberwise** closure in the definition of Z_reg (express by \(\forall\epsilon>0\) existence of a site in the same r fiber within ε). Each Z(r) is compact, but we do not assume this joint family is closed. For any fixed p the definable set of r∈[a,b] with p∈Z(r) has uniformly boundedly many interval or singleton components, now possibly with either endpoint open or closed. Its sorted endpoints and endpoint membership flags are definable Borel functions of p, by definable component decomposition. As in 194, use an absent endpoint sentinel b+1. For example a component [ℓ,u) contributes \(1_{\ell≤r}-1_{u≤r}\), and (ℓ,u] contributes \(1_{\ell<r}-1_{u<r}\); the other two endpoint patterns work correspondingly, with singletons included as closed degenerate intervals. Encode each endpoint type separately with sentinel if inapplicable. Thus \(1_{p\in Z(r)}\) is a sum/difference of finitely many indicator CDF terms of real measurable endpoint variables. Ordinary Glivenko–Cantelli for each such variable, including its strict < version via left limits, gives one probability-one event of uniform convergence of μ_N(Z(r)) to μ(Z(r)) on [a,b]. The proof needs no joint closedness assumption.

On that event and empirical weak convergence, if the single-radius sublog property failed along radii r_N∈[a,b], choose a positive normalized-limsup subsequence with r_N→r₀, split into exact Z(r₀), far and near-not-on, and use the uniform nearby-radius estimates above. The same three-way compactness proof as 194 applies. It gives (3) for every stock-dependent radius in the compact positive interval. The limiting r₀ may depend on the stock and chosen subsequence, so simultaneous mass convergence at all such r₀ is essential; it has just been supplied.

## 7. Small radius limit for any fixed law on a singular tame center locus

It remains to show (3) for r_N→0, not arbitrary migrating finite stocks in that regime. The latter small-radius extension of 195 across singular loci is not asserted.

Let T be the union of the at-most-one-dimensional strata of Σ. The frontier condition makes T closed in compact Σ. For each 2D stratum S_j choose a countable increasing compact definable exhaustion \(K_{j,m}\subset S_j\), exhausting it as m→∞, for instance points a distance≥1/m from \(\Sigma\setminus S_j\), with the whole stratum used when the complement is empty. Each 2D stratum is relatively open in Σ: closures of other strata can meet it only if those strata have greater dimension, impossible here, and there are finitely many. Therefore this exhaustion is indeed compact inside the regular stratum. For each fixed m, finitely many K_{j,m} together with T cover all but the residual exact-surface subset
\[
                   E_m=\Sigma\setminus(T\cup\bigcup_j K_{j,m}),
                            \qquad \mu(E_m)\to0 .
\]
Each K_{j,m} has a compact definable neighborhood L_{j,m} inside S_j within a sufficiently small ambient distance of K_{j,m} (use its positive distance to the complement). Thus any actual ball with sufficiently small radius r_N containing a data point from K_{j,m} must have center in L_{j,m}. This allowed center portion is regular with compact graph extensions, as in 195. Its uniform small-radius arbitrary-stock sublog theorem now applies to the stock consisting of those exact regular-inner data labels.

Fix the iid probability-one event where empirical measures converge weakly and SLLN holds for the countably many sets \(\Sigma,E_m,T,K_{j,m}\) needed above. For each fixed m, for all sufficiently small r_N, net separate classes as follows.
- Data on T: linear for arbitrary physical balls by its dim≤1 data-carrier property from 193.
- Data on regular K_{j,m}: sublog uniformly in these small r_N from 195 using allowed centers in L_{j,m}, separately for finitely many j.
- Other actual data on Σ (E_m): ordinary unrestricted upper, with empirical fraction tending to μ(E_m).
- Data not on Σ but with dist(p,Σ)≤r_N: possible labels in test balls; their empirical fraction tends to zero along *any* r_N→0. Indeed for fixed δ>0 eventually this fraction ≤\(\mu_N(\{\operatorname{dist}(p,\Sigma)\le\delta\})-\mu_N(\Sigma)\); weak convergence and exact Σ mass SLLN bound its limsup by the corresponding μ difference, which tends to zero by compact Σ as δ↓0. Data farther from Σ are in none of the actual radius-r_N balls and may be ignored.

Use fixed-fraction heavy thresholds among these finitely many classes, with count of regular strata independent of m. For each fixed m the first two contributions are sublog (or linear), the last two have leading limit bounded by a fixed constant times μ(E_m) using the unrestricted ordinary ball estimate, and the off-surface near contribution zero. Send m→∞; hence every sequence r_N→0 with R_N→∞ is sublog. This proof is deterministic on the stated iid event for every such sequence, not a union bound across radius choices.

For r_N→∞, since Σ compact the first actual iid sample p₁ belongs strictly to every centered ball for all sufficiently large radii (one finite distance bound). Thus choosing that label alone suffices. Combining small, large and the compact-positive-radius result on a countable exhaustion of intervals [1/m,m] proves the all-positive-radii statement (3) on a single probability-one event. Any hypothetical failure yields a positive normalized subsequence with radii tending to zero, infinity or a finite positive limit, all excluded. The bounded finite palette extension follows by union/maximizing its finitely many single-radius normalized values just as in 194/195.

## 8. Example, checks and scope

The semialgebraic horn of the earlier true unit-ball switch construction can be written near its singular tip \(c=(x,\lambda(x)V)\), \(x≥0,\ \lambda(x)=1-\sqrt{1-x²}\), with V on the unit normal-plane circle. At x>0 the inward unit normal is \(n=(x,-(1-\lambda)V)\), since \(x²+(1-\lambda)^2=1\) and meridian tangent is orthogonal. Its normal frontier at x=0 has normals (0,±V), so the actual limiting normal contact image at r=1 is the unit circle in the normal plane, not the entire unit sphere at the singular tip. The opposite signed focal map c−n=(0,V) has this same circle as actual image (its matched meridian curvature sign is positive; angular sign negative on x>0). This illustrates why the normal graph frontier in (1), not an arbitrary full ambient normal cone at a singular point, is the right low-dimensional distinguished carrier. The fixed singular tame center locus may admit hard migrating finite banks, as in the original unit-ball construction; the theorem rules out retaining a full coefficient from any one fixed iid law on it.

Native controls check these actual rational horn normals, true focal vectors and exact radius powers on the limiting circle, plus basic three-class threshold splitting (193 already supplied the latter controls). These controls do not replace the analytical definable-stratification and transverse envelope proof.

No assumption of polynomial boundedness, analytic center curvature, or finite positive-focal fibers was made. The non-poly-bounded flat counterexample 203 to the finite-stock necessity conjecture is consistent with this fixed-law theorem, as is every known migrating full-profile example. To extend (3) to a growing palette of query radii, further arguments would be needed; already 177 allows rich finite-stock behavior with an actual radius interval. No claim of universal free-stock sublog or original C1/C2 closure.
