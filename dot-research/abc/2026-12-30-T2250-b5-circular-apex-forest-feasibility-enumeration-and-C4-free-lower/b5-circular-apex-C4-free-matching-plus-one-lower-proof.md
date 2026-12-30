# Unrestricted apex matching-plus-one lower for every C4-free graph

## Theorem

Let G be any nonempty simple graph on old roots that has no four-cycle as a subgraph (not merely no induced C4). Add a further distinct old apex Z demanded adjacent to every vertex of G; all other demanded old pairs are exactly E(G). In the actual signed-pole model on any single prescribed simple circular disk boundary, with arbitrary hidden comparisons and no direct old-old comparisons, every realization satisfies

                         t >= nu(G)+1,

where nu(G) is the maximum matching size of G. If G is empty, Z alone costs zero. If G is nonempty and edgeless, its apex-star demand costs exactly one. The result concerns the unrestricted actual network, not a depth-one or tree normal form. It implies the previous matching-plus-one lower for all forests, and the simpler theta obstruction below is an independent alternative to that theorem's earlier cut-separated forcing-prefix proof. It does not assert feasibility or matching-plus-one sharpness for general C4-free G.

## 1. Equality at the matching size fixes every real pair

Choose a maximum matching of r=nu(G) old edges of G. Their demanded signed paths are pairwise paid-coordinate-disjoint: if two shared a coordinate, each edge's endpoints force opposite signs there, so either of the two relative sign orientations forces two cross endpoint conflicts. Together with the two actual matched old edges these form a four-cycle on four distinct old vertices of G. Other possible chords between them do not matter because four-cycles as subgraphs are excluded. Thus t>=r.

For r=0 the nonempty apex-star demand forces t>=1. Suppose otherwise t=r>=1. Every chosen route then uses exactly one actual paid matching pair, and all paid pairs are thereby identified. Each pair has its two matched old endpoints directly contacting its opposite actual poles. In particular for each of the 2r actual **literal signs**, there is one designated matched old endpoint directly requiring that sign: the endpoint of its own identified matching edge. This designation is bijective between the 2r literal signs and the distinct 2r selected matched old roots. A root may have other direct contacts too; the designation concerns only its identified one-pair matched route. Unmatched old roots have no such designation but remain in all demanded graph constraints. No path uses any old root as internal transit.

## 2. Actual arrow selection and its directed cycle

At any matched pair j, apex Z conflicts with both matched roots, but its word is feasible and cannot force both opposite signs of that coordinate. Choose one matched root U_j such that Z does not force the opposite of U_j's designated sign; if Z forces one sign, choose the matched endpoint with that same sign. Its demanded conflict route to Z cannot visit pair j, because at every visited coordinate the endpoints' forced negative requirements are opposite, while U_j directly requires its designated sign at j.

Choose any original simple physical signed conflict route U_j--Z. The first paid pair k is different from j. The route begins by U_j's actual old contact to a pole of k, then the actual matching edge of k; hence U_j directly requires that pole. Let W_k be the designated matched root of k that directly requires the opposite pole sign. The old pair U_j--W_k is an actual demanded edge of G, by that single matching route (they are distinct matched roots from different groups). Also Z forces W_k's sign at coordinate k, because the two endpoints U_j and Z force opposite signs on every actual visited coordinate.

Select a directed arrow j->k with this connecting old edge as its label. Every pair index has one outgoing arrow to an index different from itself. Following arrows reaches a directed cycle of length ell>=2 with all its indices distinct. At a cycle index j, the incoming arrow targets the matched root W_j whose designated sign is forced by Z. Its selected outgoing source U_j must be exactly this W_j: if it were the other matched endpoint, Z would force its opposite sign, contrary to the source selection. For each cycle index j call that old root U_j, its designated directly required pole h_j, its mate q_j, and the other matched old root V_j (directly requiring q_j).

Thus for every arrow from the predecessor i to successor j along the directed cycle we have:

- the old forest-independent general graph edge U_i--U_j of G (the label of its arrow);
- the actual original direct contact U_i--q_j;
- the actual original direct contacts U_j--h_j and V_j--q_j from their selected matched route;
- apex Z forces h_j.

The cycle orientation and direct-contact statements are crucial. A remote implication without the first actual old contact would not supply the following physical structure.

## 3. At every cycle coordinate the apex necessarily has the original direct contact h_j

Because the vertex V_j directly requires q_j and is individually feasible, h_j's opposite is feasible in the hidden bank. The apex forces h_j, so the binary-clause unit entailment lemma supplies one of Z's actual direct unit requirements a such that a->h_j in the hidden implication graph (possibly a=h_j). Every private sign a has its uniquely designated matched old root R requiring it, by Section 1. Thus R also forces h_j.

Both V_j and the cycle predecessor U_i directly require q_j. Therefore R must conflict with each of V_j,U_i. It cannot equal either of them, since its word would force both q_j and h_j. If R is distinct from U_j as well, the four distinct old roots

                          R -- V_j -- U_j -- U_i -- R

form a four-cycle entirely in G: the matched edge V_j--U_j exists, the cycle arrow U_j--U_i exists, and the first/last edges are the two just-derived conflicts. This is forbidden even if the cycle has other chords. Thus R=U_j. By the bijective designated sign assignment, the literal a whose designated matched root is U_j is precisely its own h_j (not any other sign it happens also to contact). Consequently the apex's original direct requirements include h_j.

This holds at every index on the selected cycle. It avoids reconstructing the possibly long forcing path physically: the absence of a four-cycle forces the initial apex contact itself to be the relevant actual pole.

## 4. The real cycle pins all these apex contacts into distinct exterior gaps

For every arrow i->j of the selected directed cycle the original physical graph contains the actual three-edge segment

                    U_i -- q_j -- h_j -- U_j.

Its first and last edges are the actual direct contacts proved above, and its middle edge is the original physical matching edge. The union of these segments is a simple actual Jordan cycle: its old U_j are all distinct, its pole pairs are all distinct, each segment's interior uses only its own two physical hidden poles, and no edges cross in the actual drawing. This is a simple cycle also when ell=2 (two internally vertex-disjoint distinct segments between its two old vertices). It contains all of those U_j on the original disk boundary and has all its other vertices interior. The apex Z is a different old root and must directly contact every h_j by Section 3.

Here is the precise exterior-gap obstruction. For ell>=3, any one of the physical segments between successive U vertices is a simple disk crosscut. The rest of the Jordan cycle is a single simple path between its two old endpoints, cannot meet that crosscut internally, and is therefore entirely on one of its two sides. Consequently all other U vertices are on that same side: the crosscut endpoints are consecutive among the selected U's on the original circular rim. Repeating for each segment, the cyclic order of U vertices along the physical cycle is their rim cyclic order up to reversal. Each segment therefore cuts off the empty-of-other-U open rim gap on its exterior side, and that side is the actual Jordan-cycle exterior (the rest of the cycle is on the other side). Distinct such exterior pockets have disjoint interiors: their crosscut boundaries are distinct and disjoint except shared old endpoints, and their rim gaps are disjoint. Equivalently cut the disk along the noncrossing cycle segments; the regions are its bounded interior and one exterior pocket per consecutive rim pair. Each exterior pocket has just its own cycle segment on its hidden boundary. For ell=2 the two disjoint actual crosscuts share their two old endpoints; the central Jordan disk lies between them and its two exterior pockets are the two respective original rim gaps. Again each pocket is bounded by exactly its own cycle segment.

The apex Z lies on one of the open rim gaps between these U roots, since it is not among them. It is outside the Jordan cycle. A physical contact leaving Z into the disk lies in that gap's exterior pocket; it cannot reach another pocket or the cycle interior without crossing a cycle edge or using a different old U endpoint internally. Such crossing or transit is forbidden. It can therefore directly contact an h pole of only the single cycle segment bordering that pocket. But there are ell>=2 distinct segments, each with its own h_j, and Z has an actual direct contact to every one. Contradiction.

Thus t=r is impossible, proving the asserted lower.

## 5. Forest theta alternative and exact families

For a forest G, contracting its matched edges gives a forest on the matched indices; the outgoing-arrow cycle of Section 2 is necessarily a two-cycle, as previously proved. Section 3 directly supplies both required apex contacts. The three internally disjoint actual paths

            h_j -- Z -- h_k,
            h_j -- U_j -- q_k -- h_k,
            h_j -- q_j -- U_k -- h_k

then form precisely the physical theta whose three branch internal old roots cannot all meet the exterior face. This is the short direct-contact version of the forest lower; the earlier cut-separated forcing-path argument gives a distinct proof of that case. The exact linear-forest constructions in b5-circular-apex-forest-matching-plus-one-lower-and-linear-exact-proof.md attain the lower wherever their order is feasible.

The broad C4-free lower can be strict; we do not infer optimality from the matching number alone. For e.g. an admissible apex plus a star whose leaf color has a long split run, three paid pairs are necessary despite nu=1. The theorem needs absence of all four-cycles, not just induced ones; that absence is used both for matching-route coordinate disjointness and to force the apex's original direct contacts.
