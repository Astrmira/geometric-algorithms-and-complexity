# Universal positive-parent prefix-code capacity G, and failure of direct low-join trie transfer

The auxiliary cardinality function G from the exact low-binary negative-clone theorem does not actually require a recursive parent geometry. This gives a broader exact primitive and a sharp boundary on a tempting attempt to carry over the convex-constrained function F.

## Theorem: universal G without a convex constraint

Let P be any finite GP parent stock whose x and y coordinates increase in the same order. Replace each parent i by a tiny negative strict-cap cluster of m_i=e_i+1≥1 labels, as in the exact physical clone model. Let
- pure maximal positive cup A≤p;
- actual rotated-cup maximum Y≤b;
- Z=max_i(u_i+e_i)≤z, where u_i is its pure incoming positive cup rank in edges.

No convex bound K, ordinary Xcap, or actual Xcup bound beyond pure A is imposed. For arbitrary nonnegative integers p,b,z the exact maximum number of final labels is

    G(p,b,z)=1 if b=0 or z=0;
    G(p,b,z)=C(min(p,z)+b,min(p,z))
              +(z−p)_+ C(p+b−1,p) otherwise.             (1)

The formula includes p=0, giving z+1 for b>0. It is attained by actual low Pascal parents, but the upper holds on all positive parent geometries and arbitrary singleton/clone flags.

### 1. A prefix-free code from actual slope events

For parent i let v_i be its pure outgoing positive cap rank. Process every directed parent edge i<j in increasing slope order. Maintain initially zero incoming cup and outgoing cap rank counters u_i,v_i. At edge i→j update

    u_j←max(u_j,u_i+1),    v_i←max(v_i,v_j+1).

Append one H bit to j's word for every unit of its incoming counter increase, and one V bit to i's word for every unit of its outgoing counter increase. The ascending slope order obtains the exact ranks: incoming predecessor edges and outgoing cap successor edges have smaller slopes. Disjoint equal-slope edges can be processed in either order because GP excludes shared endpoints at equal slope. Both counters used on the right of each update are stable within that event.

Immediately after each i→j event, the two current word prefixes satisfy u_j>u_i and v_i>v_j. Thus neither can be a prefix of the other, since a prefix has both letter counts no larger than the extended word. Their prefixes remain unchanged as words are extended by appending letters only. Consequently the final parent words form a prefix-free family, and each has exactly u_i H and v_i V bits.

The physical rotated-cup rank equals max_i(v_i+1[e_i>0]), as in the exact negative-clone model: a reversed positive cap becomes the initial rotated cup and a negative intra-parent edge may be appended at most once. Hence each word has u≤p, u≤z, v≤b, and its cluster weight is at most z−u+1. If v=b then its flag must be zero and its weight is exactly one.

### 2. Exact unrestricted prefix-tree packing

Optimize the sum of these allowed weights over arbitrary prefix-free binary words. At a prefix with remaining budgets (p,b,z), a terminal word has weight z+1 if b>0, or one if b=0. If z=0 the maximum is one; if p=0,b>0 it is z+1, because no H branch is possible (and using a unary V continuation cannot increase allowed weight).

With p,b,z≥1, a binary split into V and H branches is feasible, with respective remaining budgets (p,b−1,z) and (p−1,b,z−1). A unary continuation cannot beat this two-child option, which allows that continuation plus a valid positive-weight word on the other side. A terminal word cannot beat the split either: the right branch has capacity at least z and the left at least one. Thus the exact prefix packing recurrence is

    G(p,b,z)=G(p,b−1,z)+G(p−1,b,z−1).

This yields (1) by Pascal, separating z<p (then p can be replaced by z) from z≥p. A prefix ending at either exhausted letter budget is optimized by stopping, because the only possible remaining unary continuations cannot improve its weight. This accounts for every boundary case.

For actual attainment use the full low parent Pascal tree with H budget min(p,z), V budget b, stopping whenever either is exhausted. Its leaf path H and V counts are exactly the pure incoming cup and pure outgoing cap ranks, by low-join geometry. At each leaf with v<b choose e=z−u, and at v=b choose e=0. Then pure A≤p, Y≤b and Z≤z, and the actual count realizes the prefix optimum. If either budget is zero the single-cluster construction covers the boundary. Rational GP realization follows from the established low joins and small negative cluster perturbations.

This proves the universal no-convex G primitive. It does not identify an arbitrary parent stock's prefix trie with the geometry of a low-join tree.

## 2. Four-parent counterexample to carrying over convex constraints on the same trie

One might hope to apply the convex-constrained low-binary recurrence F to this universal canonical rank trie, treating its V and H branches as left and right low-join children. That implication is false even under original whole-Xcap≤b+1.

Take the actual integer positive GP parents

    (0,0), (1,10), (5,11), (9,16).

The four ordered triple signs are cap,cap,cap,cup, and the increasing slope events give rank words

    VV, VH, HV, HH,
    u_in=(0,1,1,2),  v_out=(2,1,1,0).

Pure A=B=2. Put a=b=3,K=6 and give the parents negative-cap cluster excesses e=(4,3,2,2). The fixed endpoint parent cup/cap matrices have H_ij=2 for consecutive labels, H_02=H_03=H_13=3; the exact maximum prior cap ranks are (0,1,2,2). By the physical clone formulas the actual whole cap max≤4, Xcup≤3, rotated cup≤3, and true convex max≤6: the longest cross convex from i to j is H_ij+1+e_j≤6, and each local cluster size≤5. Thus this is a legitimate original d1 extra-Xcap sector stock.

Yet at the root of its forward rank trie the V-child's maximum original v+flag is 3, and the H-child's maximum original u+e is 4. The alleged low-join crossing constraint, after removing their first letters and adding the two cross contributions, would be 3+4=7>K. So the actual convex constraint does not imply that low-join trie constraint.

The parent geometry itself has a high root join (first label versus the three others) and a positive cup on the right. The trie groups are not that actual root. The four-parent counterexample only blocks the direct same-trie transfer; it does not refute (1), a different geometric decomposition, or the sector cardinality bound. The native verifier independently reproduces all rank words, pair inequalities and actual rational negative-clone coordinates, as well as testing the code packing on diverse positive parent stocks.
