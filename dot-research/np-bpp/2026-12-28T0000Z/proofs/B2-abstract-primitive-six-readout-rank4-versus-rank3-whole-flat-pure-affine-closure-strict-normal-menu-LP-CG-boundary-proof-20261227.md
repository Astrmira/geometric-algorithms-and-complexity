# Strict whole-normal-flat rank4 versus rank≤3 pure affine closure on a six-readout primitive chart

2026-12-27. Fixed analytic abstract example; no native cubic carrier, no stock search, no unrestricted integer-cut or solver lower. Complements universal rank≤4 pure affine hull theorem.

## Chart and full menu

Initial integer chart Z^4, independent physical/profile coordinates x1,x2,x3,x4. Require six genuine integer-valued linear readouts Boolean:

    x1, x2, x3, x4,
    f=x1+x2+x3+x4,
    g=x2−x3+2x4.

The full normal rank is 4. Simultaneous Boolean menu exactly 0000,1000,0100: f Boolean permits only zero or singleton ones; g rejects e3 (−1) and e4 (2), accepts 0,e1,e2. Full rank4 flat integer hull imposes x3=x4=0, rank drops from4 to2, and the remaining x1,x2 integer affine span is full Z² (their joint Boolean target condition f still matters globally). This is pure real affine refinement, as universal rank≤4 theorem predicts.

## Complete smaller flat audit

All normals have indicated actual integer coordinates. No proportional pairs. Every triple of labels has independent normals:
- all basis triples obvious;
- f plus two basis labels has two omitted nonzero coefficients;
- g plus two basis labels has support3, at least one omitted nonzero coefficient;
- f,g plus one basis label are independent because the three remaining g coefficients are distinct whereas remaining f coefficients all1.
Thus rank1/2 flats have just their independent labels, and all triple generators rank3.

The only proper normal flat containing four or more labels is C={x2,x3,x4,g}, of rank3. To see this exhaustively, every four-label subset is either four basis labels (independent), three basis labels and f (independent), three basis labels and g (dependent exactly when omitted coordinate x1 since its g coefficient0), or two basis labels plus f,g (independent since g coefficients at the two omitted coordinates distinct, so f/g restrictions independent). There are no other four-label subset types. No fifth label belongs to span C: x1 has nonzero coordinate1, as does f, whereas C lives coordinate1=0. This proves complete flat classification: all rank≤3 flats are singleton/pair/three-label independent closures except triples generating C, whose closure is exactly C. Empty flat has no constraints.

Integer projected images for generator subsets of size≤3:
- basis-only: full Z^r.
- f with one/two independent basis labels: full Z^r because some omitted coordinate coefficient1.
- g with one basis: omitted g coefficients have gcd1. With two basis labels, the two omitted g coefficients have gcd1 except omitted {x1,x4}, where they are 0,2.
- f,g with no basis or one basis: the remaining columns of the ordered pair (f,g) are (1,g_i); g coefficients [0,1,−1,2] all distinct. For any remaining three, the gcd of pairwise differences is1 (check each omitted index: {1,−1,2}, {0,−1,2}, {0,1,2}, {0,1,−1}), and therefore the pair column image is full Z². For no omitted index likewise. This yields full corresponding projected lattice, because fixed basis coordinates can be prescribed first and remaining contributions independently fill Z².

Thus every independent ≤3-label projection is primitive full integer image, EXCEPT the actual triple {g,x2,x3}. Its true projected lattice is g−x2+x3 even, index2 (since g expression has omitted free x4 coefficient2; every integer vector satisfying congruence lifts). Its Boolean menu is the four even parity points on these three readouts; integer affine hull equals exact old lattice by determinant2 of differences. For primitive full-image projections with closure equal to chosen labels, full Boolean cube obviously generates exact lattice. There is no change.

It remains to check the WHOLE exceptional normal flat C, not just each triple. Use independent actual basis (x2,x3,x4), whose projected old image is full Z³. Requirement that dependent g=x2−x3+2x4 be Boolean gives exactly

    000,100,110,011.

For x4=0, x2−x3∈{0,1} gives first three; for x4=1 only x2=0,x3=1 gives g=1. The differences (100,110,011) have determinant1, so full integer affine hull Z³. Thus the rank3 four-label flat also leaves the old chart unchanged. Any alternative independent basis of this same flat yields the same pullback, since actual affine dependency map between bases is injective on the full profile span and takes exact actual integer images and menu into one another.

All rank≤3 whole-normal-flat closure tests therefore stall on the original primitive Z⁴ chart, even after any number of repeated scans; rank4 strict dimension drop as above. This is a strict method-rank separation, stronger than merely checking at most three individual labels. It does not say a lower-order procedure introducing additional derived readouts or different constraints cannot solve the chart.

## LP and integer cutting boundary

The ordinary linear relaxation requiring every displayed readout in [0,1] is full-dimensional: x=(1/10,1/10,1/10,1/10) gives each basis coordinate strictly between0 and1, f=2/5 and g=1/5 strictly between0 and1. A sufficiently small open real neighborhood remains feasible by continuity of the finite linear list, so no additional affine equality holds on the entire LP polytope. The two pure rank reductions genuinely use the simultaneous integer/Boolean semantics, not Gaussian consequences or LP-real affine hull.

We make NO claim of a Chvatal-Gomory rank lower or arbitrary integer linear inference lower. Other integer-cut, branch, or Boolean methods may derive the same pins. The statement is precisely fixed-bank whole-normal-flat integer hull rank≤3 versus4 and ordinary real box LP. No native physical construction, high-girth, generic solver lower, or arbitrary NP claim.
