# Sharp dual strong-net law for fixed-center radial rotations: linear in component count

The preceding verified primal bound is Θ(log(m+1)/ε). In the same fixed-center model, the **dual** strong ε-net worst-case law is

    Θ(m/ε),   m≥1, 0<ε≤1/2.

Here the finite ground stock consists of rotation parameters (not planar data points); a dual range is the subset of these rotations whose fixed rotated body contains a given planar query point. The radial weak superlevel component bound m is as in the primal theorem. The upper holds for every such fixed body, and the lower can use actual strictly convex real-analytic bodies arbitrarily C²-close to a circle, with the body depending on m,ε and the allowed positive-length angular interval. All stocked rotations can lie within that interval. Thus primal and dual sharp dependence on angular oscillation differ. This is a strong net statement on actual rotation stocks, not simultaneous weak piercing or a claim about arbitrary elliptic translations.

## 1. Upper: circular rank sampling

For any planar query point at radius r and angle φ, its dual parameter set consists of at most m circular arcs/singletons, since membership is ρ(φ−θ)≥r. For open bodies the same bound holds by the strict-level increasing-union argument in the primal theorem. On the circle-ordered finite rotation stock, each such set occupies at most m contiguous circular runs, counting full as one, with ties grouped consistently. If the trace is heavy of size ≥k=ceil(εN), some run has at least s=ceil(k/m) labels. Select labels at every s-th position in the circular order (starting at any label; the final cyclic gap is at most s). Every contiguous run of at least s intersects this sample. The sample size is ceil(N/s)≤m/ε+1. This is a true finite-stock strong net including singleton/tie cases.

## 2. Lower construction plan

For m≥3 set k=floor((m−1)/2)≥1 and N=floor(k/ε)≥2k. We will realize **every k-subset** of the actual N-element rotation stock as a dual range of one body that has at most 2k+1≤m radial superlevel components at every height. Since k≥εN, these are heavy. A dual net must therefore have at least N−k+1=Ω(m/ε) labels. For m=1,2 use ρ=1+δ cos φ and N=floor(1/ε) actual sufficiently distinct angular samples. A query pointing exactly in the selected sample angle and having radius just below the profile's unique maximum (closer than all other sampled profile values) selects that rotation alone with strict membership. These singleton traces force N=Ω(m/ε) for m≤2. This also covers the equality endpoints and works for closed or open bodies.

The main idea for m≥3 is to encode the k-subsets in disjoint **height windows** of a single radial profile, rather than assigning one simultaneous angular pattern with exponentially many runs. At every level only one coding window can be active; the already higher part forms a connected tail. We use a polynomial in x=(1+cos φ)/2 and reflect from the interval [0,1] back to the circle. This costs a factor two in component count but permits a completely explicit analytic approximation via Bernstein polynomials, with derivative zero count rigorously controlled.

## 3. Real angular stock and a piecewise-linear code on [0,1]

Enumerate all k-subsets A_j, j=0,…,J−1, J=binom(N,k). Choose a tiny positive angular grid Δ and a common angle θ0 inside the prescribed allowed interval with θ_i=θ0+iΔ all inside it. For patch j take query direction φ_j=θ0+π/2−jDΔ, with an integer D≥N+3. Then

    x_{j,i} = (1+cos(φ_j−θ_i))/2 = (1+sin((jD+i)Δ))/2.

Choose Δ so every relative argument (jD+i)Δ lies between 0 and π/4, and the slight extra entry/exit grid arguments used below lie between −π/4 and π/4. Then these x-values strictly increase in i and each patch lies strictly before the next. Choose rational unit-complex powers w^i (w of sufficiently small positive angle with rational coordinates) for Δ; the x-values are rational. θ0 can be a rational-unit direction within the interval if desired. There are only finitely many patches, so arbitrarily tiny positive Δ always suffices. In particular no periodic wrap or angular alias is used.

Define a continuous piecewise-linear f:[0,1]→R beginning at f(0)=0 and ending above all its coding windows. In patch j choose a rational entry node just below x_{j,0} and exit just above x_{j,N−1}, inside the gaps to adjacent patches. Let H_j=1+5j. At entry use height H_j, at exit H_j+4. Insert a low node strictly between every two consecutive coding positions, another between entry and first position, and another between last position and exit. Give the low nodes and unselected coding positions strictly increasing rational low values in [H_j+1,H_j+3/2] following their left-to-right order. Give selected coding positions in A_j height H_j+3. Thus every selected node has an immediately preceding and following low node, and each creates exactly one local maximum and one ensuing local minimum; all other pieces increase. All slope sign changes are exactly the 2k for this patch. Connect patches monotonically; end at f(1)=H_(J−1)+5. Let M=max f>0, L_f its finite rational Lipschitz bound (maximum absolute segment slope), and g_min>0 the minimum horizontal distance between adjacent PL nodes.

The coding levels are H_j+2: all selected node values are ≥that plus one, and all unselected node values ≤that minus 1/2. The entire patch has heights between H_j and H_j+4, and the windows are separated by unit gaps.

## 4. Explicit analytic polynomial preserving all coding signs and component bound

Take an integer n so large that n>16 L_f² and 1/n<g_min/2, and define the rational Bernstein polynomial

    P(x)=sum_{t=0}^n f(t/n) binom(n,t) x^t(1−x)^(n−t).

For binomial K with parameters n,x, P(x)=E f(K/n), so by Cauchy-Schwarz and variance x(1−x)/n,

    |P(x)−f(x)| ≤ L_f E|K/n−x| ≤ L_f/(2√n) < 1/8.

Thus all the coding comparisons at x_{j,i} are **actual strict inequalities** for P at the designated level H_j+2.

Next P' has Bernstein coefficients n[f((t+1)/n)−f(t/n)] of degree n−1. Since intervals [t/n,(t+1)/n] cross at most one PL corner, each nonzero difference has the sign of one of its intersected PL segments; reading them in order amounts to a subsequence with repetitions of the PL slope signs. Thus their sign variations are at most the 2kJ variations of f. Substituting t=x/(1−x)>0 and applying Descartes' rule to the usual derivative Bernstein factorization (positive (1−x)^(n−1) and positive binomial coefficients), P' has at most 2kJ positive-domain zeros counting multiplicities.

Conversely within each patch, the sequence of low position, selected high position, low between consecutive highs, …, selected high, low position, exit has alternating strictly increasing/decreasing value comparisons for P. The exit is strictly higher than the last low; the uniform error bound is far smaller than these gaps. The mean value theorem gives a positive, negative, positive, …, positive derivative sample in successive intervals, hence at least 2k distinct derivative zeros within the patch. Taken over all J disjoint patches this accounts for all the allowed zeros. In particular P' has exactly 2kJ zeros in (0,1), all simple, precisely k local maxima each followed by a minimum in every patch, and no other critical points. Their critical values remain inside the mutually disjoint expanded windows [H_j−1/8,H_j+4+1/8], by the uniform bound and the location inside each patch. The polynomial increases outside these extrema. Its global min/max are the endpoints: Bernstein gives P(0)=0 and P(1)=H_(J−1)+5, and all interior extrema lie strictly between.

For every intermediate weak superlevel of P on [0,1], there is one component containing x=1; any other component contains a local maximum and has a local minimum after that maximum below the level. For a given level, the responsible maximum and its following minimum must be in the same active height window, since maxima and minima are paired within patches and windows are disjoint. Thus there are at most k such extra components. This remains valid for singleton components at a level maximum. For strict superlevels equality at the minima may separate components; the same at-most bound follows either from the strict increasing-union argument or the same pairing with non-strict extremal comparison. Therefore every interval superlevel has at most k+1 components, including the tail at x=1. Its preimage under x=(1+cos φ)/2 on the circle has at most 2k+1 components, because each extra interval lifts to at most two, whereas the tail containing x=1 lifts to one connected circular component. Empty/full levels are harmless.

Finally let

    ρ(φ)=1+λ P((1+cos φ)/2),    λ>0 sufficiently small.

This is an actual real-analytic radial profile with exactly the required component bound. The Bernstein coefficients are in [0,M], so |P|≤M, |P'|≤2Mn, |P''|≤4Mn² on [0,1]; using the derivative bounds of x(φ), the polar expression satisfies |(P(x(φ)))''|≤2Mn². Thus a rational λ≤1/(100 M n²) ensures positive radial profile and strictly positive polar curvature numerator; further contraction of λ gives arbitrary C² closeness to the unit circle. As proved in the primal result, positive polar curvature and the 2π increasing tangent turn give a genuinely strictly convex body. This is a finite polynomial construction, not an appeal to approximating the desired signs without control of extra components.

For each patch j use the real planar query point of radius 1+λ(H_j+2) and direction φ_j. The actual rotated-body test at θ_i is exactly P(x_{j,i})≥H_j+2, or > for open bodies. From the strict coding signs this is precisely A_j, with no ties. Each such range is heavy, proving the claimed lower.

## 5. Exact controls and limitation

The independent replay constructs actual rational unit-circle rotation and query directions, computes the rational x_{j,i} dot products, builds the precise PL nodes for every k-subset in several finite banks, and gives the explicit integer Bernstein degree and rational radial scale. It verifies the uniform approximation/curvature margin and derivative-sign pattern by exact rational inequalities, so the actual analytic polynomial's true membership and extremum bound are certified without expanding its potentially enormous degree coefficient list. For a separate small analytic profile it directly expands a Bernstein polynomial and tests derivative signs and actual powers. The lower net optimum is checked by exhaustive hitting over the actual certified dual trace stock. No synthetic trace table is substituted for the geometric construction.
