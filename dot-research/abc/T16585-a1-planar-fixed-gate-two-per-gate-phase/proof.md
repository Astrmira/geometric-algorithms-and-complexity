# A1 — exact fixed-k planar separator capacity throughout the two-representative gate phase

This supplement improves the previous A1-planar-fixed-gate-capacity-five-fourths result from λ≥5/4 to **λ≥2/√3**. In particular it closes the entire planar phase where a gate can serve at most two near components. This is a theorem about actual finite Euclidean strict site navigation with a specified subset of real gate sites, not a greedy external-query search guarantee. The arguments from A1-multi-gate-separator-component-capacity and the earlier fixed-k packets remain the model and attribution.

## 1. Exact result and setup

Let G be a finite strict navigating graph on distinct planar sites: for every ordered pair x≠y a neighbor z of x satisfies |z−y|<|x−y|. It may be undirected, or directed with weak components understood. Remove a set S of k≥1 actual gate sites. Given query q, radius R>0, and L=min_{s∈S}|q−s|=λR, count the components of G−S with an actual site in B(q,R) (open or closed). The sharp answer for 2/√3≤λ<2 is the largest positive integer m satisfying the following. One component is always possible. For m≥2 let

    θ0=2 asin((λ−1)/2),    g*=2π/3−2 acos(λ/2),
    p=max(0,m−k),         s=m−2p.

Require m≤2k and the appropriate **strict** inequality

    m θ0 <2π                            if p=0;
    m g* <2π                            if p>0,s=0;
    (2p+1)g*+(s−1)θ0 <2π                if p>0,s>0.       (A)

For λ≥2 the prior exact min(k,M₂(λ)) remains valid. The new proof below handles 2/√3≤λ<5/4; the earlier proof covers the rest. The actual constructions of (A) work without change down to 2/√3. No formula is asserted below 2/√3, where three near components may share a gate.

Normalize q=0,R=1. Choose one representative x_i=r_i u_i per distinct component, r_i≤1 and |u_i|=1. If m≥2, all r_i>0 by the strict cross-component lemma

    d_ij > max(min_g|g−x_i|, min_g|g−x_j|)
         ≥ λ−min(r_i,r_j).                               (1)

The first strict inequality follows by taking strictly decreasing paths in both directions through the gates; for a directed graph weak components ensure a path between different components meets S.

Unlike earlier sphere-reduction arguments, we **do not** push all representative points radially to their unit directions. Move only all gates radially down to radius λ; this cannot increase their distances to any representative (the original gate radius t≥λ>1). Deduplicate the moved gates if necessary, and reassign each actual representative to its nearest moved gate. All strict cross-service inequalities (1) remain valid. Since the moved gate radii are equal, nearest gate depends only on direction u_i, independently of r_i. Nearest-gate classes therefore form contiguous angular blocks, including ties assigned to either adjacent block. Directions are distinct, with each chord >λ−1 and every circular gap >θ0 by the earlier elementary chord lemma. In particular at most one representative occurs at each Voronoi boundary ray.

At any moved gate, rays toward representatives in distinct components assigned to that gate are pairwise separated by strictly >60 degrees (cosine-law lemma), and all such rays lie in an angular interval of width ≤2 asin(1/λ)≤120 degrees. Thus each nonempty nearest-gate class contains at most two representatives. This implies m≤2k and every paired class is a consecutive pair. If m≥3 there are at least two nonempty classes and at least two distinct moved gates, so each paired class lies in a circular Voronoi arc of length at most π. Its internal gap g is at most π. The m=2 condition is directly realized by opposite dedicated gates or one gate between representatives with internal separation 120 degrees; no mixed gap argument is needed.

## 2. Restricted radial push for small comparison chords

The new ingredient is that the failed *global* radial push below 5/4 is irrelevant to the small comparisons actually needed by the gap budget.

Let x=a u, y=b v be distinct representatives, 0<a,b≤1, and let z be the moved gate assigned to x. Write c=|u−v| and d=|x−y|, so d²=(a−b)²+ab c². If the comparison were to fail after the representative radial push, i.e.

    |z−x|<d,       |z−u|≥c,

then, using |z|=λ and expanding squared norms as before,

    Q(a,b)=(a−b)²−(1−a)(λ²−a)−a(1−b)c²>0.              (2)

If a≤b, Q is convex in b on [a,1], and its two endpoint values are nonpositive, impossible. If a≥b, Q is affine in a on [b,1]; Q(b,b)≤0, so Q(1,b)>0. Therefore

    b<1,           c²<1−b.                               (3)

Furthermore d²≤(1−b)²+b c² and d>λ−b by (1). Put t=λ−1 and U=1−b. The preceding bounds give

    U>c²,       (1−U)c²>t²+2tU.

Consequently (1−c²)c²>t²+2t c², equivalently

    t+c²<c.                                               (4)

Thus (3) and (4), and a>b, are necessary for a comparison to fail after a radial push. These are exact strict conditions, not a claim that comparisons passing them necessarily fail.

Let c*=2 sin(g*/2). In the new parameter interval 2/√3≤λ<5/4, we have 0<c*<1/2 and

    λ=√(1−c*²/4)+(√3/2)c*.

For example c*<1/2 follows because the displayed increasing function in c∈[0,1] has value √15/4+√3/4>5/4 at c=1/2. Also λ≤1+(√3/2)c* implies

    c*≥ 2(λ−1)/√3 ≥ (4/3)(1−√3/2).

Using 1−√(1−c*²/4)≤c*²/4, we obtain

    λ−1+c*²−c*
      ≥ (3/4)c*²−(1−√3/2)c* ≥0.                          (5)

The function c−c² is increasing on [0,c*] since c*<1/2. Thus (5) implies t+c²≥c for each 0≤c≤c*. In particular any ordered comparison whose angular gap is at most g* cannot fail the radial push, by (4).

We also need a different consequence of the same scalar inequality. For any two representatives with chord c≤c*, write b=min radius. Their distance squared is at most (1−b)²+b c², since the distance-squared is nondecreasing in the larger radius a≥b. Combining this with (1) yields

    b>(λ²−1)/(c²+2(λ−1))
      ≥(λ²−1)/(c*²+2(λ−1)) ≥ 1−c*².                     (6)

The final inequality is exactly (t+c*²)²≥c*² from (5), after positive cross multiplication. This gives a lower bound on **both actual radii** in a pair of small angular gap, even though the other points in the stock may have unrestricted interior radii.

## 3. Gap budget without global radial push

Set w(h)=acos((λ²−1+2cos h)/(2λ)) for θ0≤h≤π. This is the increasing strictly concave angular halfwidth from the earlier proof: the derivative sign calculation applies for the whole 1<λ<2, and w(g*)=g*/2. For a particular representative direction u and gate direction v, the strict pushed comparison |λv−u|<2sin(h/2) says its angular gate offset is <w(h). We use this only where §§2,3 establish that particular strict comparison.

For any paired class, its internal angle g must exceed g*. Indeed if g≤g*, §2 shows both ordered internal comparisons pass the push, so the sum of the two gate offsets would be <2w(g)≤g* and in fact <g, a contradiction. The inequality 2w(g)≤g for θ0≤g≤g* follows directly from λ≥cos(g/2)+√3 sin(g/2) (the RHS increases up to 120 degrees). The shortest circular angular distance satisfies the triangle inequality even if the gate is not on the smaller arc between the two representatives. Hence this argument does not assume the gate's angular position beyond its assigned class.

Now suppose a pair has an external adjacent gap h<g*, between its endpoint x and a representative z from another class. The ordered comparison of x against z passes the push by §2, hence the gate offset at x is <w(h). Let y be the opposite endpoint in the pair. Its ordered internal comparison against x also passes the push: if |y|≤|x| then (2) cannot be positive; if |y|>|x|, failure would require |x|<1−c_g² by (3), where c_g=2sin(g/2)>c*. But (6) applied to x,z shows |x|>1−c*². This is impossible. Thus the gate offset at y is <w(g), despite the possible failure of unrelated pushed comparisons elsewhere in the stock.

If both external gaps of the pair were ≤g*, both gate offsets would be <w(g*)=g*/2, contradicting g>g*. Thus at most one external gap is deficient. If its deficit were at least the internal surplus, i.e. g*−h≥g−g*, then g+h≤2g*. Concavity and monotonicity give

    g < w(h)+w(g) ≤ 2w((h+g)/2) ≤ g* < g,

contradiction. Therefore the deficit of every external gap with h<g* touching a pair is strictly smaller than that pair's internal surplus g−g*. Assign every deficient external touching gap to either adjacent pair. No pair can receive two such charges, so injectivity and strict surplus payment give

    sum(internal pair gaps + all external gaps touching pairs)
      > (#these gaps) g*.                                 (7)

All remaining gaps strictly exceed θ0. If actual counts are p' pairs and s' singles, p'≥max(0,m−k). With p'>0,s'>0 the number of external gaps touching pairs is at least p'+1 (minimized by one contiguous block of paired classes); with s'=0 all p' external gaps touch pairs. Add (7) and the remaining singleton gaps. Together with g*>θ0 and a total circular angle 2π, these imply (A) at p=max(0,m−k) exactly as in the prior proof. A gap spanning more than π cannot be deficient; all uses of w above therefore have arguments in [θ0,π].

Conversely, the earlier constructive proof of (A) works without any global radial-push hypothesis: arrange the prescribed groups on the unit circle, their shared-pair internal and touching external gaps slightly above g*, singleton-only gaps slightly above θ0, distribute angle slack among external gaps, put paired gates at internal midpoint directions and singleton gates radially. A common sufficiently small inward perturbation of all representatives retains the strict service comparisons. The genuine graph with all gate-gate and gate-leaf edges, and no leaf-leaf edges, is strictly navigating and has exactly these components after removal. Add any needed gates at larger radii; their presence does not destroy navigation. Therefore (A) is sharp throughout the two-per-gate phase.

## 4. Boundary and remaining problem

The lower endpoint λ=2/√3 is included: a closed gate cap has width 120 degrees and three different components would require two strict >60-degree gaps. The companion native control checks this algebraic boundary with exact Q(√3) squared comparisons (no rounded λ in feasibility). It also constructs sharp rational stocks inside the newly resolved interval and independently checks the key implication on deliberately unequal interior radii, close triples and genuine external deficits.

The earlier λ=6/5 direct-radial-push counterexample remains valid; this theorem avoids the invalid global inference. The phase λ<2/√3 can have three components per gate; neither the preceding theorem nor this proof resolves it. No arbitrary-query greedy ANN correctness, planar drawing of the sharp dense graph, or latency claim follows.
