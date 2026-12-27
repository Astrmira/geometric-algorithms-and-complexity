# Orthogonal integer coefficient elimination, periodic edge responses, and actual twin-column convex tension solver

**Scope.** Extends the actual native affine-integer coordinate energy/obtuse-superbasis proof. An exact target-safe integer physical coset is required; a verified orthogonal subbank, residual tension gauge and convex merged edge responses are measured, not universal. Orthogonal integer elimination yields genuinely periodic rounding terms (not discarded as noise) that can sometimes combine with residual convex tension cost and admit one exact graph cut. A connected proper cubic actual family of N=7t physical materials has a natural saturated supplied basis whose full sign gauge provably fails, while this elimination succeeds. Strictly a supplied-basis obstruction, not exclusion of another unimodular superbasis or arbitrary solver. No new raw search; smallest t=3 gives explicit N21 analytic control. No general NP or fixed-gap conclusion.

Credit: standard completing squares/orthogonal projection, integer nearest rounding, finite multilabel submodular cuts; previous exact physical coordinate integer energy, first-kind lattice CVP, and actual identical-column pair recourse. The new composition is exact integer **orthogonal elimination with edge-local periodic costs retained and verified jointly discrete-convex**, plus actual raw pair-cloud aggregate convex energy. Graph/NAV/C4 confirmed no identical prior physical quotient; C4's actual graphic signed relation recognition is a related mother (we do not repeat generic graphic recognition here).

## 1. Actual integer coordinate physical objective

Use preceding proof:
B2-native-actual-affine-integer-coordinate-energy-clamp-legal-trim-Babai-orthogonal-block-obtuse-superbase-graph-tension-mincut-exact-N12-cubic-lattice-proof-20261227.md

In a proper positive 3-uniform and 3-regular actual inventory A with N rows/materials, let L=a+Λ be a verified nonempty integer physical affine chart satisfying actual A x=1, and retaining every exact target for exact decision. Let μ=(1/3)1, c=projection of μ onto aff_R L, C_0=||c−μ||². For every integer x in L,

    E(x)=Σ_v x_v(x_v−1)=||x−μ||²−2N/9

is nonnegative even integer, zero iff x is a genuine binary target. Any found integer excess E≤e can be clamped to bits and legally trimmed (or exact weight restored) with actual absolute count defect U≤3e, including degree-three physical charge and direct final checking. A negative lattice near-budget result does not exclude arbitrary near physical words outside this exact affine chart.

Suppose B=[U V] is a verified **entire integer basis** of Λ, with p columns u_l of U each pairwise orthogonal and d remaining independent columns v_j. (They need not be mutually orthogonal to the other bank.) This is not an arbitrary nonprimitive collection of integer kernel vectors; verify actual lattice equality by HNF or a constructive integer parametrization. Write the unique rational coordinates of c−a in this basis as (α,β). For integer coefficient vectors x∈Z^p,y∈Z^d (here x means coefficient vector, not physical word), physical word is a+U x+V y and

    ||a+U x+V y−μ||² = C_0 + ||U(x−α)+V(y−β)||².

All quantities exact rational/integer; changing basis by signed column/unit transforms preserves true lattice.

## 2. Exact integer orthogonal elimination and periodic response

Put A_l=||u_l||²>0 (positive integer), row g_l=u_l^T V in Z^{1×d}, and S=V^T(I−P_U)V, where P_U is the Euclidean orthogonal projector onto the span of the u_l. By orthogonality of U,

    ||U(x−α)+V(y−β)||²
        = Σ_l A_l [ x_l−α_l + (g_l/A_l)(y−β) ]²
          + (y−β)^T S (y−β).

This is an exact identity, not a continuous lower approximation. S is rational SPD on the d remaining coefficient coordinates, since V projected orthogonally off U remains independent (otherwise a nonzero V combination lies in span U, contradicting basis independence). Its entries are

    S_{ij}=v_i·v_j − Σ_l (u_l·v_i)(u_l·v_j)/A_l.

For each fixed integer y, the x_l are entirely independent in the square expression and unrestricted integers. Exact minimum over all x_l is attained by

    x_l = nearest_integer[ α_l − (g_l/A_l)(y−β) ],

using any fixed actual tie rule. The resulting periodic penalty is

    ψ_l(y)=A_l dist( α_l−(g_l/A_l)(y−β), Z )²,
    0≤ψ_l≤A_l/4.

A rational value makes exact nearest rounding, hence exact penalty computation by integer division; no numerical tie uncertainty. These penalties are generally nonconstant and cannot be thrown away for an exact solver. In particular eliminating a norm-square-two antisymmetric coordinate has a potential parity-dependent response. We keep it.

A possible measured residual condition after a signed change of the V columns (apply it to y, β, all g_l):

* Offdiagonal entries of S are nonpositive and S row sums are nonnegative. The same fixed-basis sign parity test as preceding superbasis proof suffices to check whether such a gauge exists, using S's exact rational entries. Put y_0=β_0=0. Then S is the reduced Laplacian/tension matrix of rational nonnegative weights w_{ij} (indices 0,...,d): w_{ij}=−S_ij for distinct i,j≥1, w_{0i}=Σ_j S_ij; these weights give

      (y−β)^T S(y−β)
        =Σ_{i<j} w_{ij} [(y_i−y_j)−(β_i−β_j)]².

  Its positive-weight graph is connected because S SPD; equivalently the full graph energy vanishes only at zero when vertex0 is fixed.
* For each l, the row g_l/A_l is either zero or a scalar multiple h_l of a **single** edge normal e_i−e_j for some distinct i,j from 0,...,d (e_0=0 in this reduced coordinate chart). This is measured by exact support and signs of the cross row: one nonzero entry is an edge to0, two opposite equal entries an ordinary edge. Zero rows contribute constant ψ_l; all others identify one actual residual pair, possibly with w_{ij}=0. Fix a common orientation (i<j), using sign of h_l accordingly. The corresponding ψ_l depends only on integer difference t=y_i−y_j:

      ψ_l(t)=A_l dist( α_l−h_l[t−(β_i−β_j)], Z )².

Group these terms by their actual residual edge e={i,j}. Define the complete univariate response

    Φ_e(t)= w_e[t−(β_i−β_j)]² + Σ_{l assigned e} ψ_l(t).

Using also the constant zero-cross penalties and C_0, the sum of Φ_e is the **exact** minimum physical squared norm over all eliminated integer coefficients for each remaining integer y. It includes all periodic corrections once. Edges carrying only periodic terms may have w_e=0; they still belong in the final objective. Off-lattice x is not allowed, and actual backfill from nearest integers is exact.

## 3. Exact convex tension recognition and bounded-radius cut

A univariate response Φ on consecutive integer labels is discrete-convex iff every relevant second difference Δ²Φ(t)=Φ(t+1)−2Φ(t)+Φ(t−1) is nonnegative. For ψ_l∈[0,A_l/4],

    Δ²ψ_l(t) ≥ −A_l/2,

simply because the two neighboring values are nonnegative. A sufficient globally testable condition for every edge is therefore

    w_e ≥ (1/4) Σ_{l assigned e} A_l.

Indeed Δ²(w (t−β)^2)=2w and the sum of possible negative second differences is at most Σ A_l/2. This is sufficient, not necessary; exact cancellations and weaker edge weights may still pass. Instead one may check all second differences on the finite attainable interval below, using actual rational nearest penalties. This exactly recognizes pair convexity on that label box, not a generic positivity assumption. It is important to check the SUM response, not independently ask each periodic term to be convex (typically false).

For desired physical excess budget e≥0, the residual square energy before periodic penalties must be at most R=2N/9+e−C_0. (Zero-cross constants could be subtracted for a tighter bound; ignoring them is safe for range.) If negative, no qualifying point. In all remaining cases with e=O(N), R=O(N). Let w_min>0 be minimum positive residual S graph weight, measured exactly. Each qualifying point satisfies

    |(y_i−β_i)−(y_j−β_j)|≤sqrt(R/w_min)

on every positive edge, since eliminated penalties nonnegative. Path to fixed0 yields

    |y_i−β_i|≤d sqrt(R/w_min).

Thus sufficient integer label intervals centered at floor β_i with halfwidth M=d(ceil sqrt(R/w_min)+1) contain every qualifying global point. Require measured M polynomial in input size for polynomial-time backend, or allow stated larger measured complexity. This condition is automatic if w_min≥1/poly(N) and e=O(N). In particular every denominator of S divides L=lcm(A_l), since original Gram integral; each positive w_e≥1/L, including row sums. If this measured L is polynomial, intervals are polynomial. This is a sufficient *numeric* L bound, not a generic assertion about Gram–Schmidt denominators or LCM's bit size. If L enormous but actual w_min favorable, use actual w_min. Computing square-root upper bounds exactly with integer/rational arithmetic is polynomial bit time. When d=0, no retained variables; independent integer nearest rounding solves directly.

On this product of label intervals form pair table f(a,b)=Φ_e(a−b), and check each second difference for all attainable adjacent pair contexts (or use the sufficient global bound). Mixed adjacent difference of f is minus the corresponding univariate second difference, hence nonpositive whenever verified. With ordered Boolean threshold variables and hard chain implications, telescope each table from its lower-label corner into constant, unaries, and pair terms with nonpositive mixed coefficients. As in the preceding bounded-radius tension proof, every such term has exact ordinary graph-cut representation. One mincut, with finite rational capacities and hard chain capacity dominating total finite capacities, solves the exact retained-label objective. Include zero-cross constants and C_0 in value. Complexity polynomial in physical/basis encoding, d, #edges, p and M (O(d M) threshold nodes and O(d² M²) pair expansion; direct ψ evaluations polynomial in assigned term counts and rational bits). We do not expand unbounded integer labels or use exponential range hidden in absolute coordinate offsets.

Backfill every x_l by the true nearest integer conditional on chosen y, obtain actual physical integer a+U x+V y and directly evaluate Ax=1 and E. If its exact E≤budget, this is global minimum over points at that threshold: any outside label box has residual norm above threshold. For exact e=0, positive result gives E=0 actual physical target, negative minimum proves exact NO on a target-safe chart. If measured graph/edge-locality/convexity/range test fails, result unknown by this method, not NO. For e>0 negative threshold failure concerns integer chart only, no near lower on unrestricted words; positive exact excess gives verified legal near word through previous clamp. No generic low graph frustration, small LCM, or small modulator proven.

This permits many eliminated coordinates, even as many as Θ(N), without enumerating all their joint residues: when each integer-rounding penalty couples to one actual residual tension and the full response is convex, graph cut optimizes them all globally. The full supplied integer Gram may even have incompatible signed gauge, as the strict actual control below shows. A different basis might have a superbasis; we don't rule that out.

## 4. Raw identical-column pair mechanism and exact convex aggregate

In any actual proper cubic inventory, if two distinct physical variables have identical incidence columns, then every row touching one touches both. In a proper distinct row inventory an identical-column group cannot have size3: then those three physical variables of degree3 would have to occur together in three rows of identical unordered support, contradicting distinctness. For the following raw mechanism assume the physically identified identical-column groups are exactly size2, all other columns singleton, and every row either (complete pair, one singleton) or three singleton variables. This is directly verifiable from physical row IDs, no target. It also follows from the stated pair-only grouping and proper rows. Build an ordinary pair/singleton incidence graph with a distinct pair node for each identical column pair and singleton node for every unpaired physical material. Each pair row (u,v,w) adds actual edge between its pair node and singleton w; remaining all-singleton rows are exterior. Keep isolated singleton nodes as their own component. Every pair touches at least one singleton (indeed degree3 here). All pair rows in one connected component imply all its singleton material values equal one scalar a_c, and every physical pair sum in that component equals 1−a_c. This follows by actual equation u+v+w=1 and propagation along actual paths. Conversely these component conditions solve all pair rows. Every single-variable exterior row occurrence becomes its component coordinate (a physical row may become repeated component variable; keep coefficient multiplicity, do not silently simplify). Thus the full integer feasibility chart reduces to the actual aggregate integer affine equations on all exterior rows. Any integer aggregate a_c satisfying them has integer physical backfill by setting each pair sum 1−a_c, for example one member that integer and the other0. No congruence is lost. This is for the original Ax=1 chart (or verified supplementary conditions respecting the same full pair-sum fiber); arbitrary extra necessary constraints may couple the pair split, and cannot be erased without proof.

The min physical squared norm for any given integer a_c is exact and discrete-convex:

    f_c(a_c) = n_c a_c² + p_c φ_2(1−a_c),

where n_c actual singleton count≥1 and p_c actual pair count in component. For any integer s and k≥1, the min over k integers of fixed sum s of their squared norm is achieved by values differing by at most one (if entries differ by ≥2, moving one unit from larger to smaller strictly lowers sum of squares). Write s=kq+r with q=floor(s/k), 0≤r<k, giving

    φ_k(s) = (k−r)q² + r(q+1)² = kq²+2qr+r.

Its adjacent increment φ_k(s+1)−φ_k(s)=2 floor(s/k)+1 is nondecreasing for all integer s including negative. Thus φ_k is discrete-convex, and so is f_c (reflection/translation preserves discrete convexity). For actual pair k=2, integer balanced split automatically gives exact conditional min backfill. Genuine physical E is minimized exactly by minimizing Σ_c f_c(a_c)−N/3. This uses pair counts and every original row; no Boolean feasibility inference from fractional split.

If the aggregate integer affine lattice has a **verified signed graph-gradient representation**

    a_c = a_c^0 + σ_c (θ_{v(c)}−θ_{u(c)}),   θ integer (one root fixed per connected graph component),

with actual coordinates c labeling graph edges (parallel allowed), σ_c=±1, and true lattice equality (not just span), then the objective is a sum of discrete-convex actual edge tension costs in θ differences. Graph-gradient coordinate matrix must be checked to have full rational aggregate kernel image, and its integer image equals the integral points of that direction: for connected graph with signed unit edge differences, if all differences integral choose integer potentials by paths from root. Thus for original saturated aggregate affine integer kernel it suffices to verify rational image equality and exact integer particular a^0; no hidden target. Supplied graph representation is a measured certificate. C4's previous graphic signed recognition can be used for candidate acquisition; here we do not assert complete graph recognition over arbitrary representation.

This direct convex quotient gives a simple cut without any residue enumeration, even though the full lattice has additional pair anti directions. Label range remains genuinely bounded: on any candidate with physical E≤e, Σ f_c≤N/3+e, so |a_c|≤sqrt(N/3+e) for each since n_c≥1. The original aggregate real chart has uniform center a_c=1/3 for all c (each exterior physical triple has three singleton occurrences, including multiplicities). Solve its rational graph-gradient potential θ_* from a^0; it exists by verified full real image equality. Then along each graph edge, |(θ−θ_*)_v−(θ−θ_*)_u|=|a_c−1/3|≤sqrt(N/3+e)+1/3. Fix root θ=θ_*=0 in each graph component, path bound supplies polynomial label intervals for physical e=O(N). Ordinary convex difference threshold mincut minimizes exact sum within these intervals; positive budget result global in chart, negative threshold exact NO only for e=0 and complete target domain. Exact balanced split and actual row/weight checks finish. This is a raw structural special case of lattice elimination, with an especially simple proof of response convexity; no generic graphic chart existence.

## 5. Strict proper connected cubic carrier with incompatible full supplied-basis gauge

Let t=3k with k≥1, s=2t/3=2k. Choose any connected simple bipartite graph H on s pair nodes (left degree3) and t singleton nodes (right degree2). Such graphs exist for every k: take the incidence subdivision of a connected loopless cubic multigraph on even s vertices (s=2 allowed three parallel edges); for s≥4 a cycle on s vertices plus antipodal perfect matching gives connected simple cubic graph. The subdivision bipartite graph is simple in either case. For each of three colors a,b,c make one disjoint copy of H with actual singleton materials w_{color,j}, j=1,...,t and two actual materials u_{color,i},v_{color,i} per pair node i=1,...,s. Include genuine row (u_i,v_i,w_j) for each edge in each color H. Finally for each j append actual exterior row (w_{a,j},w_{b,j},w_{c,j}), one of each color.

All actual rows proper and distinct (H simple and different actual color/role IDs); each pair material degree3; each singleton degree2 pair rows plus one exterior3rd occurrence. Number of actual materials

    N = 3(t+2s)=7t,

number actual rows 3(3s)+t=7t too. Incidence connected since each H connected and exterior rows link the colors. Actual identical-column pairs are exactly the u_i,v_i pairs, identifiable without semantic labels (singletons have exterior row, and distinct pair rows unique to their pair). No source highgirth claim (pair columns share several rows).

The actual integer equations of pair rows make all singleton materials in each connected color cloud share its value a,b,c respectively; pair sums equal 1−color value. Exterior rows then require exactly a+b+c=1 (same equation from each actual row; every physical row retained). Parametrize its whole integer lattice by two independent integers y_1,y_2:

    a=y_1,       b=y_2−y_1,       c=1−y_2,

plus independent integer pair split coefficients. This integer representation is exact (any physical integer solution gives those y by its actual singleton values, and each pair split is independent). Choose particular word at y_1=y_2=0, pair's u=its prescribed integer sum and v=0. Define U columns e_u−e_v (one per actual pair in all three clouds) and V_1,V_2 as derivative directions of this parametrization lifting each pair sum into its u coordinate, v unchanged. These columns together form actual saturated full integer basis by the parametrization and independence. Dimension 3s+2=2t+2=Θ(N).

The **natural supplied basis does not admit any sign gauge with all pairwise Gram offdiagonals nonpositive**, even before row-sum test. For an arbitrary b-color pair, its anti column U_i=e_u−e_v has U_i·V_1=+1 and U_i·V_2=−1, since pair sum in b-cloud is 1+y_1−y_2. Also V_1·V_2=−(t+s): their only overlap is b-cloud singleton coefficients −1 and+1 (t terms), and its u pair-sum coefficients+1 and−1 (s terms), giving negative product. Thus sign-fixing U_i with both V_1,V_2 demands opposite signs on V_1,V_2, while their negative coupling demands the same sign. This inconsistent three-edge parity triangle rules out the fixed-basis gauge from the preceding simple superbasis test. It does not rule out a different basis.

Now eliminate all 3s pair anti columns, which are mutually orthogonal and have A_l=2. Projection off each anti splits its aggregate derivative equally between u and v. Residual graph-tension S is triangle on potential vertices 0,1,2 (θ_0=0):
- color a contributes t singleton derivatives plus s pair-sum derivatives distributed evenly, weight w=t+s/2 on edge(0,1);
- color b same weight on edge(1,2);
- color c same weight on edge(0,2).
All cross rows g_l are multiples of the corresponding single edge normal (pair u sum derivative). LCM denominators2, w positive. On each edge there are s eliminated norm2 penalty terms; their convexity sufficient requirement is Σ A_l/4=s/2≤t+s/2=w. Consequently the residual total response on every edge is globally discrete-convex, regardless of fractional preferred shifts. The exact bounded-radius tension cut from §3 works for all t. Equivalently use raw pair-cloud quotient §4 with per-color f=t a²+s φ_2(1−a) and exact triangle gradient chart. Same actual conditional minimum and binary backfill, no parity enumeration.

Exact target exists (for example a=b=0,c=1; in a/b pairs split sum1 into one true member; c pairs sum0 both0), so exact min E=0. This witness verifies correctness but is not needed to construct basis or minimize. Since all actual physical equations satisfied, weight N/3=7t/3, indeed t+2s=t+4t/3. For t=3,s=2, each H=K_{2,3}, gives fixed actual N21 (21 rows, 21 variables), integer dimension8; natural Gram has offdiagonal V_1·V_2=−5, pair triangle signs as above, residual three edge weights4, sufficient periodic convexity bound1. The data is specified fully by actual deterministic H and row recipe; no new raw search. This is a strict analytic contrast between two **measured basis algorithms** on connected high-dimensional actual cubic instances, not a general obstruction or a hard benchmark.

## 6. Scope

The periodic term elimination theorem and raw-pair aggregate mechanism are exact source-independent physical lattice constructions on the verified native chart, not generic integer CVP solvers. For the general orthogonal mechanism, orthogonality, edge-local cross structure, residual tension gauge, bounded integer labels, and combined discrete convexity must all be verified; no favorable prevalence theorem. The direct pair-cloud specialization uses a genuinely verified residual gradient chart; arbitrary residual exterior triples can remain hard. Neither gives a gap reduction to this favorable structure. A real affine chart with unsuitable integer index, an arbitrary sign-switch that ignores actual inner products, or an unverified assignment of nonphysical basis coordinates does not suffice. All negative exact statements require retention of every exact physical target, all positive near statements require actual physical integer solutions and row verification. No generic NP inclusion.
