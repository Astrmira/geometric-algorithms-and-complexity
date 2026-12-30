# Actual full graphic normal dictionaries can represent bounded-occurrence monotone NAE3 with a constant physical gap

C4, 2026-12-27. Pure ordinary combinatorial reduction, not an algorithm lower bound. The preceding C4 results give exact polynomial optimization on actual COGRAPHIC (cycle-space) normal dictionaries, also via measured parity supercharts and packet trees. The distinction between graphic and cographic matters: we now construct genuine connected proper positive cubic native inventories whose FULL actual homogeneous normal dictionary is GRAPHIC (cut-space), and whose exact and fixed-gap physical objectives encode a given bounded-occurrence unsigned NAE3 source. No external NP-hardness/gap theorem for that source is assumed here. The construction preserves a supplied source gap with explicit constants. It has a low-girth raw base; no growing-girth property is claimed for it. This clarifies a representation boundary, not a universal solver lower bound.

## 1. Source and neutral graph-triangle filling

Let an ordinary monotone NAE3 source consist of M>=1 Boolean constraints on triples of distinct actual source vertices. A triple is satisfied iff its three bits are not all equal. Assume every source variable occurs at most Delta times, where Delta>=1 is a fixed bound. Repeated actual source clause IDs can be retained; they count with their multiplicities. Drop unused source variables. An exact source YES has a satisfying two-coloring. For a supplied epsilon>0 source NO, assume every coloring violates at least epsilon M of its actual clauses. The following reduction works for this promise; we do not assert here a complexity-theoretic hardness theorem for it.

Form the simple source pair graph H0: vertices are the source variables, with an edge for every unordered pair lying together in some source clause. The graph has at most 3M edges and degree at most 2Delta. Every original source clause is a graph triangle. If H0 is disconnected, connect its components in an arbitrary path using one chosen vertex per component and one new edge between the chosen vertices of successive components. These are neutral graph edges, NOT extra source clauses. Every nonempty component initially contains at least one original clause, so at most M-1 such edges are added. Each chosen vertex receives at most two added edges. The resulting simple connected graph H has at most 4M edges and maximum degree at most 2Delta+2. If the source pair graph was already connected, the added-edge step is empty.

Add a fresh hub vertex c joined to every vertex u of H. For each graph edge e=uv of H, add one fresh private vertex w_e adjacent precisely to c,u,v in this part of the construction. Thus for each edge there are the three actual new graph triangles

    (u,v,w_e), (c,u,w_e), (c,v,w_e).

Do not include the cone triangle (c,u,v) itself as an additional constraint. Retain all original NAE triangles on the source vertices, and include these three new triangles for every H edge. Call the resulting simple edge-labeled graph J and the actual triangle-constraint list T. Its size is

    |T| = M + 3 |E(H)| <= 13 M.

All listed triangle supports are proper. The original source triangles may share signed-variable-free edges and have repeated source IDs, but every new private triangle is explicit and distinct as a graph triangle from the original source triples.

**Neutrality.** For every assignment of source colors, choose any hub color. For each edge uv separately, take the private color w_e opposite to the majority color among c,u,v. Every pair from c,u,v is either of different colors, which makes any third color NAE, or is the common majority color, which is opposite w_e. Hence all three new triangles involving w_e are NAE. No choices of different w_e interfere. Thus any original source coloring extends to one satisfying all new triangles, without changing its original-source defect count. Conversely any full coloring satisfying all T triangles necessarily satisfies all original source triangles. This is a constructive neutral triangle disk filling; unlike a single shared hub color constraint on a cone triangle, it never forces a source phase.

**Exact parity span.** Now regard each graph edge E(J) as an abstract Boolean material x_e, and on each listed graph triangle impose the odd material parity sum x_e=1 over F2. Use the complement homogeneous edge value z_e=1+x_e. Then every listed triangle parity is sum z_e=0. These equations characterize the FULL binary graph cut space of J, not a larger arbitrary triangle-consistency space.

To prove this directly, for each uv in H sum the three new triangle parity equations for its private w_e. All three interior edges to w_e cancel twice, leaving

    z_uv + z_cu + z_cv = 0.

Set a_c=0, a_u=z_cu, and a_{w_e}=z_{cw_e}. The displayed relation gives z_uv=a_u+a_v. The two triangle equations on (c,u,w_e),(c,v,w_e) give z_{u w_e}=a_u+a_{w_e}, z_{v w_e}=a_v+a_{w_e}. Every edge of J is now exactly the XOR of its two endpoint potentials. Conversely any binary vertex-potential difference vector has even parity on every actual triangle. This proves equality of the true abstract parity space with the cut space. No nonlocal cycle consistency is left unverified; the neutral filling enforces it by these explicit local parity identities.

For a graph triangle, any such cut statuses have either zero or two cut edges. Its three complementary material values x_e=1−z_e therefore have count three for a monochromatic vertex triple, and count one for a NAE triple. Thus satisfying every abstract triangle by exactly-one edge material is equivalent to a NAE coloring of all its true graph vertex triangles; original NAE source satisfaction is preserved in both directions.

Every graph edge's abstract triangle occurrence count is between one and the fixed bound

    D0 := 2 Delta + 2.

Indeed an old original pair edge can occur in at most Delta original clauses (each includes either endpoint) and one of its new private triangles; a component-connector edge has just the one new private triangle. A hub edge cu occurs in one new private triangle for each H edge incident u, at most 2Delta+2. Each new edge joining w_e to one of c,u,v occurs in exactly two of its three new triangles. These are all graph edges. Denote the actual occurrence count of a graph edge by d_e. Then 1<=d_e<=D0. The abstract triangle/edge incidence is connected: the three private triangles for one H edge share internal actual edges, and groups for adjacent H edges share the hub-spoke edge of the common vertex. H is connected, and every original triangle attaches via its graph-edge variable. All abstract edge variables are used. This fact will ensure the completed native incidence is connected, not merely its graph-potential representation.

## 2. Explicit proper connected cubic physical completion

The abstract positive exactly-one triangle system may have arbitrary (bounded) edge occurrence counts. We now give a completely actual cubic completion of its row/material incidence, preserving the exact abstract phase and giving a robust all-word gap.

Write t=|T|. Make three copies of the entire actual abstract triangle row list, but give EVERY occurrence of each abstract edge e its own new private material clone x_{e,k}. There are 3d_e clones of e, in a fixed cyclic order k mod 3d_e. Across all edges there are 9t clones and 3t genuine copied abstract rows, each using its own three distinct occurrence material IDs.

For each edge e and each link k to k+1 of its clone cycle introduce two fresh private materials a_{e,k}, b_{e,k} and the two genuine equality rows

    (x_{e,k},    a_{e,k}, b_{e,k}),
    (x_{e,k+1},  a_{e,k}, b_{e,k}).

There are 9t such links, 18t private a,b materials, and 18t physical equality rows. Each clone has its one copied abstract occurrence and one occurrence in each of its two adjacent link groups. Since 3d_e>=3, these link groups are well-defined and distinct. Each clone already has degree three.

For each e partition its 3d_e link IDs into arbitrary groups of exactly three. For every such group introduce one new material z_{e,j}; for each link k in that group add a filler row

    (a_{e,k}, b_{e,k}, z_{e,j}).

There are exactly sum_e d_e =3t new z materials and 9t filler rows. Each a,b material now occurs in its two equality rows and one filler; every z occurs in its three filler rows. Hence every material degree is exactly three.

The total material and physical row counts both equal

    N = 9t + 18t + 3t = 30t
      = 3t copied abstract rows + 18t equality rows + 9t filler rows.

Every physical row is proper. The copied abstract rows use disjoint actual occurrence IDs, and therefore are distinct even when original abstract row IDs had the same triple. Each equality/filler group has a unique private a,b pair; its two equality rows use distinct cloned material IDs and its filler uses a distinct z material type. Different groups' a,b IDs are disjoint. Thus all actual row triples are distinct globally, including across the copied/equality/filler types. The graph is connected in the physical row/material incidence: each variable's clone cycle is connected via the equality link pairs, its fillers attach to these, and the connected abstract incidence is realized by the copied rows between clone families. There are no isolated physical materials or hidden graph-potential vertices treated as physical material bits. This is a genuine connected proper positive square cubic native inventory.

The raw construction uses shared physical pairs a,b in several rows, so it has short cycles. It does NOT by itself give growing or logarithmic Berge girth. The size bound is N<=390M. A polynomial-time routine builds the entire explicit physical incidence list, without requiring a source satisfying coloring.

### Exact preservation

If the abstract exactly-one rows have a satisfying edge-material assignment x_e, set every physical clone x_{e,k} and every associated filler material z_{e,j} equal to x_e. For each link take a,b binary with a+b=1−x_e (always possible: both zero when x_e=1, choose one when x_e=0). Then all copied, equality, and filler physical rows have exactly one selected material. In particular a source NAE satisfying coloring extends first through the neutral graph triangles and then through the actual clone/filler inventory to an exact native word. Its physical weight is N/3 by the actual cubic count.

Conversely if every physical row is exactly-one, the two equality equations of every link force x_{e,k}=x_{e,k+1} as integers, hence all clones have the same abstract x_e. Every copied abstract row then enforces its original exactly-one row. The graph cut-space parity and triangle equivalence established in §1 give a true original monotone NAE satisfying coloring. This converse uses the actual original rows, not just the auxiliary normal representation.

## 3. FULL actual homogeneous normal dictionary is graphic, without any extra pin

Every proper positive physical row permits the all-ones word as an odd word over F2. Use that actual all-ones word as the affine origin of the odd chart; write homogeneous bits as the complements of the actual physical bits. Thus in every physical row the homogeneous parity equation is sum of its three homogeneous bits =0.

For clarity denote the homogeneous counterparts of materials x,a,b,z by X,A,B,Z (the abstract graph-edge homogeneous cut value is X_e). Subtracting the two actual equality rows of any clone link over F2 yields X_{e,k}=X_{e,k+1}. Therefore all clones of e have common homogeneous value X_e. The filler and equality rows then give exactly

    A_{e,k}+B_{e,k}=X_e,
    Z_{e,j}=X_e.

There are no other restrictions from these auxiliary rows: for every abstract homogeneous solution X choose A_{e,k} arbitrarily and put B_{e,k}=A_{e,k}+X_e, Z_{e,j}=X_e, all clones X_e. This satisfies all actual auxiliary parity rows. The copied abstract rows precisely require even triangle parity on X_e, and by §1 their full space is exactly the cut space of J.

Thus the complete homogeneous physical odd chart is the graph-cut potential space for the abstract graph J, with one independent binary A per physical clone link, and all listed aliases. We now represent every actual nonzero homogeneous material normal as an actual signed-binary graph edge normal in a single extended simple graph J+.

Use ordinary binary vertex potentials on J with hub c fixed to zero, as above. For each actual link (e,k), where e has endpoints u,v in J, add a fresh graph vertex s_{e,k} to J+ and edges u s_{e,k}, v s_{e,k}; retain the original graph edge uv. Let the physical A readout be the XOR of potential u and potential s, and its B readout the XOR of potential v and potential s. They sum to the graph-edge cut value X_e. For any given original graph potentials, the chosen A is an arbitrary independent bit, realized by choosing the new private potential s appropriately. All other physical clone/filler readouts are aliases of the corresponding original graph-edge cut value. This is a bijective homogeneous parameter description of the FULL physical odd tangent, not an injected subchart.

The extended graph is simple and connected: J was simple connected; the new vertices are fresh and e has two distinct endpoints. The nonzero readout vectors of two distinct edges of a simple graph cut-space potential chart are distinct, because as vertex-coordinate incidence vectors over F2 their support endpoints differ (the root-fixed convention merely deletes one known zero vertex coordinate; it preserves distinctness for loopless distinct edges). They are nonzero. Every physical A,B pair above provides two new such edge labels; all copied/filler variables for the same e contribute one common old edge label. Consequently the dictionary of DISTINCT NONZERO actual material normals, computed from the true full physical odd chart, is exactly the labeled edge-column representation of the connected graph J+. Its simultaneous evaluation space is the graph CUT space, and its column matroid is graphic in the standard binary incidence sense. This assertion can also be verified by exact Gaussian rowspace equality if the raw chart is given. It does not require knowing the source coloring, a hidden target, or supplying extra parity pins.

This is the dual of the cographic situation in the preceding exact solver. In particular the actual physical rank-two plane triples correspond to graph triangles (some repeated many times), and their odd exact condition forbids monochromatic vertex triples. The fact that all triangle parity constraints generate the correct cut space does not remove their genuine nonlinear NAE conditions. Graphic graph-potential representations therefore have qualitatively different global objective structure from the cographic minimum-three-cut laminar matching backend.

A useful identity for the full positive physical odd chart illustrates this: from actual counts one or three, 3W=N+2Q, where Q is the number of count-three physical rows. With actual all-ones origin, W=N−sum_g m_g z_g, where m_g is the number of original physical materials in line class g, and any zero normal would remain fixed one (none are needed in this construction). Thus minimizing true odd Q is equivalent to maximizing the nonnegative weighted graph cut on J+ with those genuine physical line multiplicities. The source nonlinear difficulty has not been bypassed by the cut-space representation. We make no claim that every graphic dictionary is hard or that any particular algorithm fails.

## 4. Constant fixed-gap transfer for ALL actual legal binary physical words

The following bound does NOT assume the physical word is odd, clone consistent, or close to a chart. Let y be any actual binary assignment on the completed physical inventory. Let B be the number of its physical rows whose count is not one. Partition these actual failures by copied abstract rows, equality rows, and filler rows; denote the first two numbers by B_copy and B_eq. They count disjoint physical owner sets, so B_copy+B_eq<=B. Filler failures are nonnegative and need not be charged in the argument.

For each abstract graph edge e, choose one abstract bit x_e from its physical clone family (e.g. deterministic majority with a fixed tie rule). Mark e nonuniform if not all its physical clones agree. For any nonuniform cyclic family there is an adjacent pair of clones with different values. Its two actual equality rows differ only in this clone bit, so they cannot both have count one. Thus every nonuniform e accounts for at least one actual failed equality row in its own disjoint equality group. The number of nonuniform abstract edges is at most B_eq. Replacing all clones of a nonuniform e by the chosen x_e changes at most 3d_e<=3D0 physical clone bits. Each clone occurs in exactly ONE copied abstract row. Thus the number of copied abstract rows whose values may change in this clone repair is at most 3D0 B_eq. We do not assert the repair preserves auxiliary rows, which are not used further.

After the abstract replacement, every three copied versions of an actual abstract triangle have identical material bits. Let T_bad be the number of actual abstract triangle IDs whose exactly-one condition fails at x. Their 3 T_bad copies all fail. Each new bad copied row was originally bad or was touched by a changed clone. Consequently

    3 T_bad <= B_copy + 3 D0 B_eq <= 3 D0 B,
    T_bad <= D0 B.

This argument remains valid for arbitrary adversarial physical words, not just those satisfying the homogeneous chart. No approximation quality of majority is required beyond the bounded occurrence count and deterministic chosen representative.

Decode a coloring of the original source vertices directly from the abstract bits on hub edges: let z_e=1−x_e and set a_u=z_cu. For an original pair edge uv of H0, if ALL THREE of its private filling triangle rows are actually exact-one under x, their complementary z parity is even, and their sum gives

    z_uv = z_cu + z_cv = a_u+a_v   (over F2).

Therefore any original pair edge inconsistent with the decoded source colors must have at least one failed abstract filling triangle in its own group of three. These per-edge private groups are disjoint. The neutral component-connector edges need not be used by any original source clause and can be ignored in this error charge.

Take any original source clause on u,v,w. If its actual abstract original triangle is exactly-one under x and all three graph edges obey the decoded cut consistency, then precisely two of its three edges are cut by a, so its decoded source colors are nonmonochromatic. Hence any failed original NAE clause is either an abstract failed original triangle or contains an inconsistent original pair edge. Each original pair edge appears in at most Delta actual original source clause IDs. Thus writing T_bad,orig and T_bad,fill for the two disjoint reasons for abstract triangle failures,

    number of failed original NAE clauses at decoded a
       <= T_bad,orig + Delta T_bad,fill
       <= Delta T_bad
       <= Delta D0 B.

Here a graph edge with inconsistent cut contribution is charged to just one of its failed private triangles, or bounded by the entire number of such failures; we never reuse a charge across different graph edges. The factor Delta explicitly covers the actual source clauses sharing an original graph edge.

If the bounded-occurrence original source is an epsilon-gap NO, every source coloring fails at least epsilon M clauses, including this decoded coloring. Therefore every actual binary physical word on the completed inventory has

    B >= epsilon M / (Delta D0),
    B/N >= epsilon / (390 Delta D0).

This is an absolute count-failure bound for all physical binary words; it makes no artificial feasibility assumption about clone synchronization or odd parity.

For the native legal parity-defect formulation, let W be the selected physical material weight and require W<=N/3. Let n_j count true physical rows of actual count j for j=0,1,2,3. Degree-three physical incidence gives sum j n_j=3W<=N=sum n_j. Hence

    n_2 + 2 n_3 <= n_0.

The actual parity defect D_par is the number of even rows, n_0+n_2; the actual non-count-one defect B equals n_0+n_2+n_3. The inequality implies n_3<=n_0/2<=D_par/2. Thus B<=3 D_par/2 and every legal word obeys

    D_par/N >= (2/3) B/N
            >= epsilon / (585 Delta D0).

With D0=2Delta+2 and fixed positive epsilon, fixed bounded Delta, this is a genuine positive constant native gap. The proof also supplies the inverse decoding charge from any actual physical word to an original source coloring. It distinguishes physical row failure from parity defect and applies the legal weight condition only at this last step. There is no fixed-gap statement here about arbitrary overweight exact-chart rounding unless supported by a separate theorem.

## 5. Relation to high girth and algorithmic scope

We have proved a deterministic finite linear-size physical reduction (for input source occurrence bound Delta), graph cut normal representation of its entire full odd tangent, exact YES preservation, and an explicit legal fixed-gap NO transfer from the given source promise. The raw native inventory is of bounded short incidence girth, due to the deliberate equality/filler pairs; the graph-potential representation is not an assertion about physical Berge girth. There is no hidden target pin in the GRAPHIC normal dictionary assertion.

For a context with separately verified generic proper-cubic typed rank-light logarithmic-girth lift and generic integer-defect gap preservation theorem, those results can be studied on this actual base. Such a transfer must use their ACTUAL hypotheses and verified parameters; it is not supplied merely by graph cut representability or by this note. In particular we have not generated or checked a new high-girth lift of this family here. No external theorem asserting NP-hardness of bounded-occurrence unsigned NAE3 fixed gap is proved or relied upon in this note. The exact scope is: IF the specified source promise is a YES or epsilon-gap NO, the explicit native outputs have the stated corresponding properties.

This is a meaningful boundary to extending the preceding cographic matching approach to arbitrary graphic normal dictionaries: graph cuts with real triangular NAE costs can encode an entire bounded-occurrence source even when local physical equality copies and cycle consistency have been made exact and robust. It is not a lower bound on all algorithms for this class and does not by itself prove any complexity separation or NP inclusion. The earlier cographic solver and parity-superchart/packet extensions remain positive conditional results on their actual structural classes.

Credit elementary binary graph incidence/cut space, NAE triangle coloring, actual clone equality paths, and genuine physical degree/row-count accounting. The new neutral stellar-triangle cone fill allows full graph cut-space normal recognition WITHOUT adding an unverified cycle consistency hypothesis, and the actual cubic completion/gap charge is proved for every legal physical assignment. No raw stock or solver experiment was needed for this analytic reduction.
