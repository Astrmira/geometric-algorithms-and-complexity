# Exact all-deletion transfer for true ball traces and a safe-omission unlocker inventory

Let P be an n-site ordinary Euclidean point set and D⊂P a deleted subset, with |D|=d. For r≥1 write B_r(P) for its exact r-site ball traces (as label sets). Then the complete exact r-trace catalogue on P\D is
\[
 B_r(P\setminus D)=\{T\setminus D:T\in\bigcup_{k=r}^{r+d}B_k(P),\ |T\setminus D|=r\}.
\]
The forward implication is immediate by taking an ordinary ball witnessing a trace on the retained stock and using the same ball on P; if necessary, adjust the radius infinitesimally to make the full finite membership strict, without changing the retained membership. The reverse implication uses the original ball. This theorem holds without general position and does not identify a designated subfamily with the complete catalogue. For the computational controls below, our full P is general position and we explicitly certify the complete catalogue by four-contact spheres and independent perturbation of their four contacts, as proved in previous C5 packages.

## Exact reduction to minimal deletion unlockers

For a five-label set H that is safe at threshold three on P (no exact T⊆H, |T|=3), define the deletion unlocker inventory
\[
 \mathcal U_d(H)=\min_{\subseteq}\{T\setminus H:\ T\in\bigcup_{k=4}^{3+d}B_k(P),\ |T\cap H|=3\}.
\]
The minimum denotes inclusion-minimal members; all are nonempty subsets outside H. If a deletion set D has size d and D∩H=∅, H ceases to be safe on P\D iff some U∈U_d(H) is a subset of D. Indeed any exact triple of P\D lying in H originally had trace T on P with T∩H exactly those three sites and all remaining members deleted. Conversely every such T provides a true triple after deletion. Since every original unsafe five-set disjoint from D remains unsafe (its trace survives), the complete safe-five count on P\D is exactly
\[
 \sum_{H\in\mathcal S_5(P)}\mathbf1[D\cap H=\varnothing]\prod_{U\in\mathcal U_d(H)}\mathbf1[U\not\subseteq D].
\]
This permits exact evaluation of every d-site deletion from one physical sphere catalogue, including simultaneous coordinated replacements: first enlarge P by q candidate sites, then enumerate all q-deletions of the enlarged stock. The physical bank is arbitrary; no success of a particular candidate heuristic is asserted. This does not solve H(16,3), whose target is one physical stock with zero safe five-sets.

A simple implementation builds U in increasing |U|, omitting every U containing a smaller existing unlocker. Singleton unlockers can be removed from the allowed deletion labels for a given H, just like H itself: deletion of any of them already kills H. Enumerate d-subsets of the remaining available labels and increment their safe counts only if they contain no higher unlocker. The replay independently compares this with naive reconstructing every deleted exact triple catalogue and checking all five-sets. This is a finite actual geometric catalogue transfer, not an assertion of a scalable unrestricted algorithm for general combinatorial problems.

## Main nineteen-site inventory: exact negative result and a synchronization obstruction

The input is the exact integer stock SITES from main experiments/three_point_balls/nineteen.py. All 3876 affine four-row and 11628 lifted five-row determinants are nonzero; 73644 literal sphere powers are checked. The full trace catalogue sizes for k=0,..,6 are [1,19,113,272,380,467,505]. There are 493 original safe five-sets. Across all 19 single deletions, at least 242 holes remain; across all 171 double deletions, at least 105; across all 969 triple deletions, at least 34 (the minimizing deletion is {0,5,11}, producing 194 exact three-traces). Thus this particular stock does not yield a sixteen-site witness by any three deletions.

Its 493 safe five-sets each have at least one unlocker of size ≤2: 478 have singleton unlockers and the remaining 15 have minimum size two. Nevertheless no singleton D hits all 15 size-two-robust holes (their common intersection is empty; every one-point deletion leaves at least seven of those robust holes), and even when d≥2 removes this depth obstruction, no single coordinated triple deletion works. This is a concrete distinction between individual ease of unlocking and global synchronization of deletion choices. For d=3 the compressed enumeration makes 88514 candidate-hole deletion checks, with 77695 surviving increments, and obtains exactly the same histogram as the direct naive enumeration of all 969 triple deletions. All numbers concern only the listed exact stock.

The source contains a direct per-stock four-contact/Cramer catalogue and a separate determinant general-position audit; no tolerance or heuristic ball incidence is used. 
