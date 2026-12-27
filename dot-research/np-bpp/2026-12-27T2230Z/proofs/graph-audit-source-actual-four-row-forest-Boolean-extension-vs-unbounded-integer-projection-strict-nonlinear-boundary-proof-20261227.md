# Strict four-row actual forest Boolean-vs-integer extension separation

This is a scope addendum to the original-linear high-girth projection witness bound and TU lattice-IDP theorem. It shows why those theorems do not exclude arbitrary Boolean local response rules.

Consider four actual proper exact-one rows on nine distinct material labels:

(x,y,z), (x,a,p), (y,b,q), (z,c,r).

Each row demands integer selected count exactly one. The row-material incidence subgraph is a tree: four row vertices, nine material vertices, twelve edges, connected. The internal materials x,y,z have degree two; the other six degree one. No cyclic gadget or inferred alias is used.

Project onto the three Boolean ports (a,b,c).

**Full Boolean extension menu.** If a=b=c=1, the three outer rows force x=y=z=0, contradicting the center row. Conversely, for every other port tuple choose one zero-valued port, say a_j=0, and select the corresponding center variable x_j=1. Set the other two center variables zero. For each outer row choose its private leaf as 1 - port - center variable; all three values are Boolean because the selected center corresponds to a zero port. All four actual rows then have exact count one. Thus the genuine Boolean projected menu contains precisely seven tuples, excluding 111. This yields a new ternary Boolean OR constraint on the negated ports even though these ports do not occur together in any actual row.

**Unbounded integer extension menu.** All eight port tuples extend to integer original-row solutions when the omitted coordinates are unrestricted integers. The previous seven Boolean witnesses suffice there. For 111 take x=1,y=z=0 and p=-1,q=r=0. Every original row sum is one, with fixed ports Boolean. The real affine projected menu is therefore also the full Boolean cube. The local integer-menu affine lattice hull is the whole Z^3. This agrees exactly with forest TU and original-linear projection locality: no affine or modular obstruction to integer extension exists for port tuple 111.

This is a strict actual low-degree source-region example (boundary degrees are not globally cubic), not a native full balanced high-girth stock or a general solution method. It does not contradict the exponential original-linear witness lower: the full Boolean obstruction relies on nonnegativity/upper bounds of omitted variables, not an original affine or modular row-combination refutation. Conversely it shows that a genuinely nonlinear local Boolean response can create new constraints on a four-row tree, and iterative nonlinear closures can reuse prior implications. No blanket support lower for such arbitrary proofs follows from the original-linear theorem.
