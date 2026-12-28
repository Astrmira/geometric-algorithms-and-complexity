# Complete binary cycle rank itself excludes exact cyclic-tournament targets

A concise structural addition to the Paley/random cyclic-tournament nonlocal indicator and independently robust fixed-gap theorem. This result uses only graph/parity structure, requires no degree balance or objective inequality, and explains a principled NO-only limitation of the full-gradient acceptance condition. It does NOT assert a fixed positive legal defect gap by rank alone.

Consider the positive logical row inventory of all cyclic triples of a tournament on r>=5 vertices, with a Boolean material for every undirected edge (including any unused edge if present). Its homogeneous binary row kernel always contains the gradient space

    G = {y_ij = p_i+p_j : p in GF(2)^r},

of dimension r-1. Suppose exact rank verification gives ker(A_cyclic)=G, equivalently the cyclic triangle incidence rows span the entire binary complete-graph triangle boundary space.

If an exact count-one Boolean word X existed, y=1+X would be homogeneous odd-chart and by the rank hypothesis y_ij=p_i+p_j. Let A,B split the vertices according to p. On a monochromatic triple the three evaluated y values are zero, hence all three X are one; therefore no monochromatic triple can be a cyclic row under an exact word. In particular all actual cyclic triangles have two vertices of one part and one of the other (the induced subtournaments on both parts contain no directed triangle, and are transitive, although transitivity is not needed separately).

Define a second binary homogeneous candidate z on the edge materials:

* z_ij=1 whenever both endpoints lie in the same part;
* z_ij=1 for a cross edge oriented from A to B, and z_ij=0 for a cross edge oriented from B to A.

Every actual cyclic triangle is mixed. It has one within-part edge with value 1 and two cross edges. Traversal of its directed cycle crosses from A to B exactly once and from B to A exactly once, so the two cross z values are 1 and 0, in some order. The XOR on that cyclic row is therefore 0. Thus z belongs to the ACTUAL homogeneous row kernel.

But r>=5 implies one part has at least three vertices. On the complete triangle spanned by those three the z values are all 1, so the sum is 1, violating a complete graph triangle gradient equation. Hence z is not in G, contradiction. This includes cases with an empty part: the definition of z is valid and the exact word would imply no cyclic rows; complete rank cannot coexist with the resulting extra kernel. No assumption of balanced part sizes or nonempty cuts.

Thus exact rank equality with G by itself certifies logical exact NO for this tournament source. The finite verified Paley11 rank45 and the growing accepted random tournaments satisfy this premise. The rank-three and rank-four indicator certificates in the earlier note are alternative measured positive-coefficient/phase acquisition mechanisms, not needed for this particular structural exact-NO conclusion. The earlier fixed-gap allword result still relies on positive density of the finite verified NO obstruction and the expanding occurrence compiler (and, for high-girth, the earlier jointly accepted gap-preserving lift), not on this theorem alone. This rank condition is NO-only in the cyclic-tournament family, not a generic solver or lower bound.

No new finite replay or raw stock. Pure ordinary combinatorics.
