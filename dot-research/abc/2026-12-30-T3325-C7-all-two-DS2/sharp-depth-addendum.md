# Sharp termination depth of the two-DS2 Hermite refinement

The construction in proof.md needs at most \(n\) local coefficient orders (rather than the ample \(2n+1\) bound in the initial proof), and this depth is attained for its partition-refinement rule. This is **not** a lower bound on the degree of a realization (always three), on the bit complexity of every realization, or on every possible construction.

## Upper bound

Write \(l_k=|\mathcal L_k|,\ r_k=|\mathcal R_k|\), \(M_k=\max(l_k,r_k)\). In every refinement the two partitions individually refine their predecessor and, by the cross-partition invariant in proof.md, each refines the other predecessor. Suppose \(M_{k+1}=M_k=M\). If \(\mathcal L_k\) reaches the maximum, then \(\mathcal L_{k+1}\preceq\mathcal L_k\) with both sizes \(M\), so they are equal. Likewise \(\mathcal R_{k+1}\preceq\mathcal L_k\), and its count must be at least \(M\) and at most \(M\); it equals \(\mathcal L_k\) too. The case where the old right partition reaches the maximum is identical with roles reversed. The two new partitions are therefore equal; any nonsingleton common class would be connected in both nesting forests, contradicting DS(3) as in the main proof. Hence an order change without strict growth of \(M_k\) can occur only at termination (when both partitions are singleton, \(M=n\)).

For \(n>1\), \(M_1\ge2\): if both root partitions had one component, that common all-label class would be connected in both forests, impossible. Thus starting at order one, the maximum strictly increases at every further step until the possible final catch-up from one already-singleton partition. This gives total depth at most \(n\), including that catch-up. The case \(n=1\) is immediate.

## Sharp explicit wrapper family

Start with \(L_1=R_1=(1)\). For even \(n\ge2\), add fresh label \(n\) as a new right wrapper and left singleton:
\[
 L_n=L_{n-1}\,n,\qquad R_n=n\,R_{n-1}\,n .
\]
For odd \(n\ge3\), add it as a new left wrapper and right singleton:
\[
 L_n=n\,L_{n-1}\,n,\qquad R_n=n\,R_{n-1}.
\]
Each side remains DS(2). For an even step the new label's pair projection with any old label \(X\), after combining the two sides and compression, is \(X\,n\,X\,n\); for an odd step it is \(n\,X\,n\,X\). The old pair projections remain unchanged. Thus the combined word is DS(3) for every \(n\).

The partition recurrence in the main proof depends only on connectivity and the previous opposite-side partition: within each current class, retain a parent-child edge exactly when its two endpoints lie in one common opposite previous class. This is because the forced curvature difference along such an edge is zero exactly when the two endpoints' opposite prior slope coefficients coincide; for these ancestor pairs the invariant gives equal other higher coefficients, and a pair separated at that opposite order has a strict linear difference with different slopes. (The main proof equations (1)–(2) supply both directions.)

Let superscript \(n\) denote the partitions for the \(n\)-label family. At, say, an even step, the previous \(L_{n-1}\) had a single root (it was formed by the left wrapper). At order 1 the new left partition is the old left root component plus the new singleton \(n\), while the new right partition is one giant root containing all labels. Thus the new left partition does not split at order 2. At new order 2, the right root \(n\) separates from all old children because the opposite leading left partition gives \(n\) and all old labels distinct classes, while every old parent-child edge is retained since all old labels are in one left root. The old right root components are exactly the child subtrees of the new root. Consequently **both new order-2 partitions are precisely their respective old order-1 partitions with \(n\) adjoined as a singleton**. The odd step has the symmetric property. Thereafter the recurrence acts on the old labels exactly as it did in the previous stock, preserving the singleton \(n\). Inductively the new partitions at every order \(k\ge2\) are the old partitions at order \(k-1\) with the extra singleton. The base \(n=1\) terminates at order 1; hence the \(n\)-label family terminates **exactly at order \(n\)**.

The completed wrapper word has a repeated label at its cut. To obtain an adjacent-distinct original DS3 word with the same algorithmic depth, delete its final newly added label's singleton occurrence on the side opposite its wrapper. The absent-label completion procedure in the main proof restores it exactly: a newly wrapped label is the unique ancestor of all other labels on its side and has no ancestors, so it is inserted at the start of the opposite reversed word (for a right wrapper) or at the start of the opposite word (for a left wrapper). These are precisely the deleted singleton positions. The original word is now adjacent-distinct, because the newly wrapped label starts or ends one block but is absent from the other. The \(n=1\) original control is just the one label on one side. Thus the upper bound is sharp even on permitted original adjacent-distinct inputs under the stated completion/refinement algorithm.

## Exact replay

depth-check.py is the main exact cubic specialization checker with the wrapper family in its driver, checking every completion, every refinement count, every actual sample, and every integer strict power difference for \(n=1,\ldots,32\). It additionally records the finite rational coefficient and jet sizes for selected depths. The sharp depth assertion is analytic; the replay controls the actual high-order formal-to-real conversion and completion, not just a partition-count recursion.
