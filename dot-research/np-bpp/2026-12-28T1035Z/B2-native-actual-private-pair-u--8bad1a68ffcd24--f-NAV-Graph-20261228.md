# Private pair/root graph 3-edge-cut sufficient criterion for relative-column Rado

2026-12-28 NAV, credit prior relative-column Rado cyclic3 coherent-deck theorem and Graph actual anchor free-phase uniform basis acquisition. General sufficient graph condition, mechanically checked on actual kernel-support candidate; no generic existence of favorable support or source solver. Root-pinned extension included with exact disconnected component counting. No new raw.

## 1. Actual partition and private graph

Given proper square cubic positive A, choose actual private material set Y such that every row has at most two Y labels (X=complement hits every row). A_0=A restricted private columns. Build actual graph H on Y plus distinguished root o with one edge per physical row that has private labels:
- two Y labels => actual ordinary edge between these distinct vertices;
- one Y label => actual unary edge from that vertex to root o;
- zero Y => no private edge.
Parallel edges are separate actual row owners. Each physical Y vertex degree exactly3. Root can be isolated. Components not containing root called unpinned.

For homogeneous private equations A_0 z=0, each ordinary edge requires z endpoints opposite over R, equal over characteristic2; each root edge pins its endpoint zero. Root component then all zero in both fields, even if nonbipartite. Each unpinned connected component has one phase over F2/F4, and also one real phase if bipartite (else zero real). Assume every unpinned component bipartite. Then real rank A_0 equals GF2 rank, and private kernel dimension d0=#unpinned components. This is actual graph check, not generic rank assumption.

Additional measured connectivity:
- every unpinned component is 3-edge-connected: every nonempty proper vertex subset has >=3 ordinary boundary edges (if component trivial, interpret directly; physical degree3 and pair distinct means no isolated unpinned Y singleton);
- in root component, every nonempty subset of physical vertices not including root has >=3 crossing edges (root-only component vacuous).
Equivalently augmented root component also has every proper nonempty cut at least3, since complement of any root-containing shore excludes root. Check via actual edge mincut (parallel owner edges cap1), including root cuts. These conditions allow many disconnected private components; no global private connectivity required.

## 2. Exact Hall surplus dominates private-span rank loss

For any subset Z of X columns, let U=N(Z) set of actual physical rows touched. Let a2 be number of ordinary private-edge rows in U, a1 number of unary private-edge rows in U. Any touched ordinary private row has exactly one X slot, hence degree_Z=1 and deficit2. Touched unary row has at most two X slots, deficit >=1. Count actual cubic incidences of Z:

    3(|U|-|Z|) = sum_{r in U}(3-degree_Z(r)) >= 2a2+a1.

Work over F4, let F=im A_0 actual private-column image. To calculate its intersection with coordinate support U, a private vector z maps to row values supported U iff homogeneous private equations on rows outside U hold. In graph H this is deletion of precisely the a2 ordinary and a1 root edges whose actual owners in U. Let H' resulting graph (all vertices retained). Over F4, equality along surviving edges since characteristic2, with root fixed0; dimension of allowed vectors exactly c(H')-1 (one constant per component not containing root). Full kernel dimension c(H)-1. Quotienting out full kernel gives exact

    dim(F ∩ coordinate_subspace(U)) = c(H')-c(H).

Now bound component increase by removed edges. For each original unpinned component splitting into b>=2 new pieces, every piece proper and boundary >=3 in original by 3-edge conn. All crossing edges removed, sum boundaries <=2 times number of removed ordinary edges in that original component. Thus 3b<=2 a2_i, its component increase b-1<=2a2_i/3. Unsplit contributes0. In original root component, suppose b new components not containing root. Each is nonempty physical subset with original boundary>=3. Sum boundaries over ONLY these b components counts each removed ordinary edge at most twice, each removed unary/root edge at most once (other endpoint root not counted). Therefore 3b<=2 a2_root+a1_root; component increase b. Summing over all original components, including isolated root when no root edges:

    c(H')-c(H) <= (2a2+a1)/3 <= |U|-|Z|.

Thus actual relative support-space rank after projecting modulo F is

    dim( (F+coord(U))/F ) = |U|-dim(F∩coord(U)) >= |Z|.

This verifies EVERY Rado subset inequality from actual graph cuts, including empty subset. It is sufficient not necessary; 2-edge-cut private graphs may also pass by actual linear matroid intersection (strict previous six-vertex private graph proof).

Prior relative-column Rado theorem now gives explicit polynomial acquisition of one GF4 column coefficient vector per X independent modulo fixed A_0 (27 choices per column). Nontriv cyclic3 Fourier rank n-d0 lifts to complex exact rank (A_0 real/F2 rank equal by §1), nonrepeat directions exactly two copies of private K0; full real raw dim d+2d0, ALL X orbits coherent, every row hits X, odd3 majority exact YES descent, repeated base assignment normalized D preserved. If d>d0, prior voltage rank-gap implies connected 3-cover; check this rank condition explicitly. Girth >=base (no generic amplification), and existing separately verified exact-rank lift continuation only if its premises independently hold. No assertion base fixedgap-NO automatically transfers upward. No general NP inclusion.

## 3. Mechanical acquisition from actual homogeneous support, keep only good components

One direct candidate source: actual nonzero z in ker_F2 A. Its support Y has each actual row 0 or2 selected private labels, never1/3 since parity even and degree3. Thus private graph consists of ordinary pair edges only, physical degree3, root isolated. Compute its connected components, bipartiteness and 3-edge connectivity; keep union only of the good ones. Every row with two original support labels connects them by an edge in same private component, so retaining a union of components leaves row private counts still0/2, never1. Hence retained union remains GF2 homogeneous support and satisfies hypotheses (each retained good comp 3-edge-connected bipartite). Each retained comp contributes one private real phase. Drop all bad components without extrapolating their properties. Candidate z can be obtained from actual Gaussian GF2 basis vectors or any fixed measured bank/combinations; no theorem some candidate must yield positive retained phase count. If none, trivial empty Y case reduces to full-column rank-safe construction, no new private modes.

Another explicit candidate source uses prior Graph actual max-anchor arbitrary-anchor quotient/free-phase theorem: after chosen verified maximum anchor parity forest, true ker A directions vanishing on root readouts admit row-disjoint uniform actual material phase support basis (for each unconstrained free tree, ±1 along its pair paths; residual unary either forces0 or cancels). For each such actual h, original rows satisfy Ah=0, and h entries 0,±1. A row with nonzero entries must have exactly two opposite signs (three ±1 sum cannot0), so support itself valid homogeneous GF2 vector and actual pair graph bipartite via signs. Compute 3-edge connectivity of components; retain good ones. Supports of that verified basis row-disjoint, hence union preserves actual row0/2 and distinct private components. This is a mechanical actual support acquisition route independent of unknown exact target; no generic many free phases/good components. Full actual h and Ah=0 can always be reverified before use.

For more general Y with unary private rows, use §1 graph check directly (pinned comps need not bipartite because zero phase; all nonroot cuts>=3 required). This case can be obtained by any candidate Y with row≤2, not by the 0/2 support rule. The weighted Hall proof accounts for both ordinary and unary deleted actual owners once. None of these structural hypotheses asserted on all highgirth native inputs.
