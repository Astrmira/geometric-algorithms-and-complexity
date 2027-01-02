# Full first high row: a joint incomplete-column / low-height vacancy-cover criterion

This is an arbitrary-b, arbitrary-deficiency structural theorem for the actual signed high-W problem. It extends highW-complete-lower-cutoff-full-first-row-sharp.md and permits nonconsecutive incomplete heights. It uses a two-sided deletion cover, not an abstract occupancy relaxation asserted sufficient for physical realizability.

Keep the original actual a=2,b>=2,d<=1,K>=b+2 sector under true convex bound<=K. Let W be a high nonwide fullheight b point, S={c<=b+1}, R={c=b+1}, M=binom(b+2,2), delta=M-|S|. Assume count overage relative to M+b(K-b-2), and that the first high row contains all ordinary heights 0,...,b-1.

Let D⊆{0,...,b-1} be the occupied actual low R Bheight set (unique label R_h per h∈D). Let I⊆{0,...,b-1} be the set of ordinary high columns that are incomplete. Thus |I|≤L≤b-delta, where L counts all missing ordinary high slots under the high-W overage. For h∈D set

    J(h) = |{j∈D:j>h}|,
    g(h) = b-1-h-J(h).

J(h) is the number of actual original R predecessors of R_h in x-order, and g(h) is the count of missing ordinary R height slots strictly above h.

## 1. The vacancy graph and theorem

Define an ordinary bipartite graph G with left vertices u∈I (incomplete heights) and right vertices h∈D\I (actual matched complete heights). Join u to h precisely when

    h < u and J(h) < b-u,

equivalently h < u <= h+g(h). Write a=|D∩I| and nu(G) for the maximum number of pairwise endpoint-disjoint edges.

Then the stated original geometry and overage require

    a + nu(G) >= b-delta+1.

In particular every actual pattern failing this integer inequality is excluded independently of any external interweaving theorem.

## 2. Proof by real deletion and single-laced cap

Suppose contrariwise a+nu(G)<=b-delta. Choose a vertex cover of G of size nu(G) by the standard bipartite matching/cover theorem (its elementary alternating-path proof is recalled in laced-cap-bipartite-matching-strengthening.md).

Delete from S all its actual R_h of incomplete heights h∈D∩I. For every right-hand cover vertex h, delete the corresponding actual R_h. For every left-hand cover vertex u, delete the **earliest original low label of incoming cardinality c=b-u**, if that row is nonempty. These are distinct deletion categories: the last row index is 1,...,b and hence never an R row, and distinct u give distinct low rows. The total number of removed labels is at most a+nu(G).

Denote the true remaining stock T. It has size at least binom(b+1,2)+1, with ordinary cup<=2 and ordinary cap<=b edges. Therefore the independent single-laced theorem gives an actual b-edge cap from source v to terminal p∈T. This terminal belongs to original R, since it attains its original maximal low cap cardinality b+1, and has actual height h∈D\I (all incomplete-height original R labels were deleted). Its true full high column is complete. Write r=c_P(v)-1, r_T for its incoming cap edge length within T, and t for the actual ordinary outgoing cap edge length at p within T, so r>=r_T and r_T+t>=b-1.

If r+h>=b-1, append the actual complete high column to this real cap. The resulting Kcap avoids W, qualifies for the fullheight-anchor lowercup, and is contradicted by the true convex bound.

Otherwise u=b-1-r satisfies h<u and t>=u. If u is a complete height, the proved redirection argument from the full first high row applies (highW-complete-lower-cutoff-full-first-row-sharp.md §3): if p precedes z_u, its C edge enters the complete height-u column; if z_u precedes p, prepend the actual full first-row chain z_(b-1),...,z_u and reverse-caprank positive L edge into the actual t-edge tail from p. The latter cap has length >=b, hence exactly b ending original low R retained in T, with even smaller complete terminal height, and its high source qualifies. Both give true W-avoiding Kcaps and the anchor contradiction.

It remains u∈I.

If J(h)>=b-u, prepend all J(h) original R predecessors of p, in their true same-row L chain, to the genuine t-edge ordinary outgoing cap from p in T. Every prepended label precedes p strictly, so none is in the witnessed outgoing suffix, regardless of whether it was deleted or retained in T. This is an actual ordinary cap of length >=J(h)+t>=b, ending in S; hence it is exactly b edges or already impossible. Its terminal p' is retained original R and its height is complete. Its source is the earliest prepended original R label of original incoming edge rank b (at least one predecessor was required, since u<=b-1). Append p's resulting terminal column at p'. The actual full Kcap so obtained avoids W, has source rank b qualifying the anchor regardless of h(p'), and contradicts true convex bound. No ordinary outgoing height has been identified with actual positive height.

Finally suppose J(h)<b-u. Then (u,h) is an edge of G. It is covered by one of the chosen cover vertices. If h was selected, p=R_h was deleted, impossible. If u was selected, the earliest original low label of c=b-u= r+1 was deleted; this row was certainly nonempty because it contains the real source v. The source v is retained, hence the deleted label is strictly earlier in the same original incoming row and its edge to v is a genuine L edge. Prepending it to the actual b-edge cap C produces a forbidden b+1-edge cap ending original low. This is a contradiction.

Thus every case of the resulting actual witness is impossible. All existing high ordinary columns used in the argument have nodes in W's own row following W, ensuring their final top follows W and the high-anchor test is valid. This is a geometric theorem about a deletion set used solely to locate a real witness; no reduction of true convex cardinality is inferred.

## 3. Shape of the joint vacancy cover

For each complete right height h, its left neighbor set is the intersection of I with the integral interval [h+1,h+g(h)]. Both interval endpoints increase in h: the upper endpoint is b-1-J(h). Therefore every matching can be order-uncrossed without decreasing cardinality. Indeed if h1<h2 are matched to u1>u2, then h1<h2<u2<u1<=b-1-J(h1)<=b-1-J(h2), so both exchanged edges are present. Repeatedly remove inversions. Thus the matching number is exactly the maximum length of a strictly increasing pair sequence in this explicit interval diagram.

This graph differs from the real negative-tail route graph. It is a sufficient deletion-cover device and a necessary joint deficiency inequality for a hypothetical original overage, not a claim that graphs meeting the inequality are physically realizable.

The earlier top-cutoff theorem is an independent stronger-in-form construction in its range: if a full lower interval is retained, deleting the upper R chain and a contiguous range of low row minima furnishes a direct cover without relying on any particular graph matching. The present criterion can apply scattered incomplete-height signatures even when the last incomplete height lies below that cutoff. No unrestricted arbitrary-b or non-full-first-row theorem is asserted.