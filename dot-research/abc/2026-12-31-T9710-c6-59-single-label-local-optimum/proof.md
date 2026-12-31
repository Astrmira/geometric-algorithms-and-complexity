# Exact one-label local optimum of the 59-line HJ(4,3) bank

For the frozen short rational 59-bank, changing the location of at most a single label, anywhere in R³, cannot produce a proper family of 60 of the 61 named tetrahedra. All other 63 coordinates and label sets are fixed. This is stronger than preservation of all previously positive pair relations. It does not bound simultaneous changes of two or more labels, other 59 banks, or the original HJ question.

The two genuine residual conflicts are line pairs A=(4,32), common label20; B=(9,25), common label41. Their vertex-label unions are disjoint:
A union [0,4,20,36,40,52,60] and B union [9,25,33,37,41,45,57].
If the moved label belongs to neither union, both original conflicts persist and no 60 subset is proper (two disjoint conflict edges). If the moved label belongs to A union, B is unchanged, so any proper 60 subset of the 61 lines must omit one endpoint of B, namely line9 or25. In particular it must include both lines4,32, so must repair A. Symmetric reasoning applies to moved labels in B. We show this is impossible even if arbitrary comparisons with either potential omitted line are dropped.

## Fixed-face cases: eight exact permanent intersections

If a moved label q is not the common label p of a bad pair, and removing q leaves an unauthorized intersection between its fixed opposite triangle and the other full tetrahedron, no replacement of q can ever repair that pair. Such intersections are certified by positive linear dependence of at most four signed outgoing rational primitive directions at p, involving directions from both hulls. Scaling down the resulting nonzero cone intersection yields an actual common point beyond p in the two fixed hulls. The remaining fixed-face cases are also classified by exact opposite signed direction separation.

For A, the labels4,36,52,60 all leave a genuine forbidden fixed-face intersection. For B, the labels9,25,33,37 do likewise. This is 8 permanent-intersection controls out of 12 possible noncommon labels. The remaining noncommon labels0,40 (for A) and57,45 (for B) leave properly meeting fixed faces, so this particular obstruction does not apply. The source independently checks all twelve, including strictly positive integer dependence weights and actual strict separator normals for the four negative controls (28 assertions). These obstructions do not depend on any other pair or omitted line.

## Six exact all-space forbidden-polyhedron cores

For shared labels20/41 and the four remaining labels0,40,57,45, use the preceding exact single-vertex relocation theorem. Each impossible core is a conjunction of valid necessary constraints: outside its specified fixed polyhedral forbidden regions and avoidance of volume planes for incident tetrahedra. Every active forbidden region is extracted exactly from triples of fixed vertices, its affine span checked, and the complete projective flag arrangement evaluated with no trial box, numeric tolerance or omitted unbounded chambers.

The exact independently rerun core counts are:
- q20 repairing A: 12 regions,36 planes,676416 sign probes, NO.
- q40 repairing A: 18 regions,57 planes,2794752 sign probes, NO.
- q0 repairing A: 10 regions,38 planes,808800 sign probes, NO.
- q57 repairing B: 14 regions,49 planes,1750080 sign probes, NO.
- q45 repairing B: 14 regions,45 planes,1349376 sign probes, NO.
- q41 repairing B: 13 regions,40 planes,941088 sign probes, NO.

All cores and exact facet lists are retained, plus the independent direct core-checker source. It regenerates just those constraints, not the preceding adaptive discovery path, and independently reports all six impossibilities (2699863 assertions). Crucially, no active region of any A-repair core involves line9 or25; no active region of any B-repair core involves line4 or32. No moved label in A union belongs to either opposite pair's tetrahedra, and vice versa, so no volume constraint for a moved label is lost by deleting the necessary omitted line.

Thus these NOs remain valid under deletion of either endpoint of the unaffected other original conflict. They forbid repairing the moved label's affected residual in any hypothetical proper 60 subfamily. Together with the eight fixed-face impossibilities this exhausts all fourteen relevant moved labels. Therefore the current actual 59-line selection is a strict local optimum for one-label movement even if arbitrary new conflicts involving the single omitted line are allowed. Equivalently no one-label replacement can improve the maximum proper subfamily size of this exact stock beyond59.

No claim that the complete 61 cannot be realized elsewhere, that two labels cannot move jointly, or that this exhausts general multi-label geometric motion. This theorem is about the explicit frozen short coordinate stock only.