# Exact component composition for arbitrary universal-apex circular demands

## 1. Statement

Let G be an arbitrary nonempty simple graph on distinct old vertices, and add an old apex Z demanded adjacent to every vertex of G. The remaining demanded pairs are exactly the edges of G. Prescribe their circular order in the actual signed-pole model inside one simple disk, with arbitrary hidden comparisons and **no new direct old-old comparisons** in the original or final networks.

First, every connected component C_i of G must occupy a contiguous interval of the linear old order after Z, for any feasible realization. Conversely, if all component intervals are contiguous and each individual induced apex-plus-component instance is feasible in its induced circular order, the whole demand is feasible (glue independent component realizations).

For each component let t_i be the unrestricted minimum paid price of its apex-plus-component instance. Let s_i be the corresponding minimum subject to the additional requirement that the old apex have exactly **one direct negative hidden requirement** (one original old-to-hidden physical contact at Z). No direct old-old comparisons are allowed in either optimum. The singleton condition is a physical word condition, not just a force-set property. Both optima are finite whenever the component is feasible, and t_i<=s_i<=t_i+1.

Let t be the full unrestricted minimum and s the full singleton-apex minimum. For any feasible contiguous component order, with at least one component,

              s = 1 + sum_i (s_i-1),
              t = min{ sum_i t_i, 1 + sum_i (s_i-1) }.

Equivalently if z components can attain their unrestricted optimum with a singleton apex (z=#i such that s_i=t_i), then

              t = sum_i t_i - max(0,z-1).

Thus arbitrary component orders decompose exactly into these local two prices. No tree, forest, C4-free or complete multipartite hypothesis is imposed on G. If G is empty, the solitary apex costs zero unrestricted, and price one if it is required to have exactly one hidden contact. The empty formula with the latter convention agrees.

This theorem uses the general actual signed reach/trace bridge and a new physical localization of private coordinates. It is not a claim to solve the local minimum prices for arbitrary connected graphs.

## 2. Contiguous components and the easy independent upper

If some root W of a different component of G lies linearly between two vertices of C_i after Z, a connected path in C_i between those vertices contains an edge A--B spanning W in that linear order. The demanded routes A--B and Z--W have alternating old endpoints and hence meet at a private coordinate. At a shared coordinate each pair's two endpoint words force opposite signs, which forces W to conflict with either A or B, contradicting that W belongs to a different component. Thus all component roots are contiguous intervals; isolated vertices are one-root intervals and cannot be interleaved inside another component.

For the independent upper, divide the disk into component sectors sharing the boundary point Z and with the C_i old roots in their respective contiguous outer rim intervals. These are abstract disjoint subdisk interiors, not newly drawn physical wires; one can choose disjoint sector arcs from Z to intervening rim gaps, with tiny shared boundary sectors at Z. Place one optimal local apex-plus-component disk realization into each sector by a boundary-order-preserving disk homeomorphism. All hidden banks are independent, and at the common old Z concatenate its local contact fans. Its full word is feasible by independent local apex witnesses. Roots of distinct components have compatible traces because they require signs in disjoint independent local banks; old Z cannot be used as an internal transit. Within each component the demanded graph is retained, and Z is universal. Thus exact full realization exists with sum_i t_i paid pairs. This also proves feasibility from local feasibility and the required contiguous order.

## 3. Partition the coordinates of any actual realizer, not necessarily optimal

Consider any actual full realization with t^* paid pairs. Use a satisfiable productive bank with nonempty old word traces; removing unproductive coordinates if desired can only reduce its budget. In the retained bank, classify each actual paid pair as **private to component C_i** if both its opposed signs are forced by some roots of G. They must be forced by roots in the same connected component C_i: opposite signs force a demanded old edge, and all roots forcing either sign must then belong to this same component (otherwise such a root conflicts with the chosen opposite-sign root across components). These assignments are disjoint. A coordinate where both signs are forced by G is private regardless of whether the apex itself forces one of them. All other coordinates, including any globally fixed, unused or one-sided-sign coordinate, will be called unassigned. In particular a coordinate which only ever has one G-forced sign, even if that sign is forced by roots of many components, is not private.

Let p_i count the actual private pairs assigned to C_i and g count all other pairs. Then

                          t^* = g + sum_i p_i.

Use the standard signed conflict route fact: at every actual matching pair traversed by a productive old conflict path, the two old endpoint words force opposite signs. Therefore every signed route of a demanded edge within C_i visits only private pairs of C_i. Retaining just C_i's private pairs, their original mutual comparisons, and its roots' contacts to those pairs preserves precisely the graph G[C_i]: every demand path survives, and deleting all other pairs/edges cannot create a new conflict or self restriction. No old root is used as internal transit.

Now orient a signed conflict route from apex Z to any chosen R in C_i. In its logical negative-requirement traversal, Z forces every reached negative literal, and R forces the opposite at every visited coordinate. If a visited coordinate is private, it is private to C_i because R forces one of its signs. There is an original root U in C_i also forcing its **Z-side sign** (by the definition of private). Along every subsequent implication segment of that route, U forces each subsequent visited negative sign, by concatenating the implication suffix with this forced literal. Root R forces the opposite at every such pair. Hence every subsequent visited coordinate is also private to C_i. This gives the crucial prefix structure:

          Z-to-R route = unassigned-coordinate prefix,
                         followed by C_i-private-coordinate suffix.

Either portion may be empty, but the entire route has at least one paid pair because the original model has no direct old comparisons. The route cannot contain another component's private coordinate, and cannot return to an unassigned coordinate after its first private coordinate. These statements require no special geometry of the private core and no unique route assumption; they follow from forced signs in the original bank.

## 4. Localize the apex by an actual contraction of these prefixes

For a fixed component C_i, keep all its original private pairs and mutual hidden comparisons and all its old roots/contacts to those pairs. For each old R of C_i choose one actual Z-to-R conflict route with the prefix structure of Section 3. Retain that route's C_i-private suffix. For a route with a nonempty unassigned prefix, expand this prefix physically from Z until the positive pole reached just after the last unassigned matching step. Stop **before** the next comparison edge (the one which enters the first private negative pole, or the final original old contact to R if there is no private suffix). Retain this one next edge as an exit edge. For an empty prefix simply keep its original old contact from Z to the first private negative pole.

The union of all nonempty expanded unassigned prefixes together with Z is an actual connected physical subgraph (every prefix begins at Z). All its hidden vertices belong to unassigned pairs; it touches neither a C_i private pole nor any old root except Z. No prefix uses another old root internally, and we stop before its final R endpoint in the entirely unassigned route case. Delete other unnecessary graph parts. Choose a physical spanning tree of the prefix union, deleting its other internal edges (which will not be used as retained suffixes). Contract this actual embedded tree to the original boundary location Z. The union may originally have cycles surrounding private nodes, but the selected tree has a sufficiently thin regular neighborhood attached to the original rim only at Z; contracting it is a genuine plane graph contraction. All retained incidence edges exiting this prefix union are pulled into the resulting boundary old vertex in their actual cyclic sectors. No other old boundary site or retained physical private pole is contracted. Duplicate comparison edges are removed. In particular the chosen exit comparison from an unassigned positive pole to a private negative pole becomes an old apex contact to that latter pole. If the original route was entirely unassigned, its last old contact becomes a direct apex-to-R comparison. This is allowed in the intermediate local construction. Empty-prefix old contacts are retained without change.

This operation gives an actual single-disk local network on C_i roots and one boundary apex v at Z's original location, using only the p_i private pairs, with possibly some direct comparisons **incident to v**. All other original old roots and coordinates have been removed; boundary order on C_i and v stays the induced original order (unused boundary sites can be left blank). The contraction does not assume the union is on the exterior of every retained private component; contracting a plane tree and retaining the existing edges suffices, since only v is its boundary old endpoint and all other retained old roots remain distinct on the original rim.

Every original edge of G[C_i] still has its private-only route. Every apex demand v--R either has its direct exit edge or has the retained signed suffix beginning with its new old contact in the correct negative orientation. In a productive route, the first private literal was forced by the original Z word, so every such new old apex contact is jointly feasible under an original apex witness restricted to private pairs. Direct exit comparisons impose no hidden negative word. Original root words of C_i restrict to valid witnesses. No nonedge within C_i can become an edge: the private subnetwork's old contacts and pair comparisons are all original; the only new comparisons use v, which is old and cannot serve as internal transit. Any direct apex edges only impose already demanded apex comparisons. Thus the old projected graph is exactly apex-plus-C_i via the usual continuous/Boolean bridge for direct plus hidden edges.

This proves that each component has an exact local realization with p_i paid pairs if one allows direct comparisons only at its apex. Crucially it preserves physical geometry even when different unassigned prefixes merge, take different paths, or visit many one-sided coordinates.

## 5. Converting any whole apex fan into one singleton pair

Suppose an actual local network has a boundary old apex v, possible hidden contacts of v, and any direct old comparisons all incident to v. Create a new actual hidden pair p,q near the apex boundary site. Move **every** original comparison incident to v onto q (whether its other endpoint is hidden or another old root). Add the single actual old comparison v--p with matching p=-q. The complete old incidence fan is transferred, preserving its rotation; there is no requirement that a subset of separated direct spokes alone be contiguous. The new q/p pair is drawn inside a tiny neighborhood and the fan is pulled slightly toward q, without crossing any other edge. The old v remains on its boundary site with only the p contact, q interior and p-q actual matching.

This conversion preserves exact **continuous** projection. Write original old apex value y. Every new physical extension has y+p<=0 and p=-q, hence y<=q. Every moved original comparison involving q has form q+x<=0 (x another old or hidden value unchanged). Replacing q by the old y weakens every such inequality, producing a valid original physical extension. Conversely for any old vector with an original extension, set q=y and p=-y, leaving all other hidden values unchanged. These lie in the common symmetric interval and satisfy all new edges. Thus the projection is identical and the new apex word is precisely the one p-negative requirement.

In particular applied to any optimal ordinary no-direct local realization this gives s_i<=t_i+1, with t_i<=s_i by definition. Applied to Section 4's local direct-apex realization, it gives

                            s_i <= p_i+1.

This inequality holds for every component of every original full actual network, without a singleton assumption on that full network.

## 6. Lower composition

If g>=1, sum the last inequalities:

               t^* = g+sum_i p_i >= 1+sum_i(s_i-1).

If g=0, every coordinate is private. In that case every apex-to-R route for R in C_i visits only C_i-private pairs, from its first actual Z contact onwards; there is no unassigned prefix and no direct comparison needs to be created. The local private-pair subgraph with the original apex v=Z and its original relevant contacts is already an exact **no-direct** component realization. Therefore p_i>=t_i, so t^*>=sum_i t_i.

Thus regardless of g,

               t^* >= min{sum_i t_i, 1+sum_i(s_i-1)}.

If the original full network has singleton apex word {h}, all other old words force its opposite sign (otherwise they would be compatible with that singleton word despite their required apex conflict). Therefore its own apex coordinate is unassigned, not private, and g>=1. This gives the stronger lower on the singleton full optimum s, namely s>=1+sum_i(s_i-1). Any productive reduction can be avoided on this apex pair itself: the apex has nonempty word, every other root conflicts it, and the pair is on each original apex route starting there. Retaining unused coordinates does not weaken the inequality.

## 7. Shared singleton upper

Choose for each component an actual optimal singleton-apex realization with s_i pairs. Denote the apex p contact and its matched q. Every other root of the component forces q, because demanded adjacent to the singleton apex. Hence all original conflict routes between non-apex old roots avoid the entire p/q coordinate. Apex routes start with the old apex--p actual contact, then the physical matching p--q, and do not revisit the coordinate.

Delete any other physical comparisons incident to p except the apex contact; this loses no demand route just described. Physically contract the actual path apex--p--q to the apex boundary site. Its q incidence fan is inherited by the merged old apex vertex. Hidden q comparisons become old contacts and contacts of q to other original roots become direct apex comparisons. No comparison between two non-apex old roots becomes direct. This construction is an actual plane boundary contraction; original non-apex signed routes avoid the coordinate, and original apex routes survive with their first two edges contracted. New apex word requirements are satisfied by restricting an original singleton p witness (q positive). Other old words restrict to nonempty traces, and no new non-apex conflicts can arise. Thus the local augmented-direct apex component remains exact on s_i-1 paid pairs.

Place these local exact drawings in their separate component sectors and identify the boundary apex old Z of all of them. The resulting graph is exact on the entire H with sum_i(s_i-1) paid pairs, allowing direct old comparisons only in the combined apex fan. The independent local sign banks combine as in Section 2. Apply the Section 5 whole-fan conversion once to this global apex, yielding a true no-direct realization with singleton apex on

                            1+sum_i(s_i-1)

pairs. This proves the asserted exact value of s. Together with the independent ordinary upper from Section 2 and the lower of Section 6 it proves the exact value of t.

Finally since s_i-t_i is either zero or one, the shared price is sum_i t_i +1-z where z counts singleton-optimal components. Taking the minimum with sum_i t_i gives the equivalent stated expression. In particular all isolated singleton components have t_i=s_i=1, and every feasible path component of the earlier exact apex-path theorem attains its optimum with the single shared apex pair; the exact linear-forest result is a special case. No arbitrary connected-component price is assumed known, and no general common-pole or tree-sign normal form is claimed.
