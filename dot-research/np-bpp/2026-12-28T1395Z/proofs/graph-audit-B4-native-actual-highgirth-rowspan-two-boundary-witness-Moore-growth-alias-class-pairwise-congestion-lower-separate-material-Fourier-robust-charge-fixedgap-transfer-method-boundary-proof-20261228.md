# High-girth lower bound for two-boundary row witnesses and separate alias-material charge congestion

2026-12-28. Graph/B4. A quantitative limitation of the specific raw one-stage robust Fourier lift using separately charged material-to-representative XOR witnesses. It does not refute the robust soundness theorem, cancellation or grouping improvements, transport with signed coefficients, tracked-pin chains, or other fixed-gap certificates. No raw stock or new lift.

## 1. Exact row-witness growth from only two odd boundary columns

Let A be an actual proper 3-regular bipartite row/material incidence graph. Each row has three distinct material neighbors, each material three row neighbors. Let g be its ordinary BIPARTITE INCIDENCE girth, measured in graph edges (thus a Berge cycle of length b corresponds to incidence length 2b). For distinct material IDs i,j, suppose a subset R of actual rows is a GF(2) witness

    XOR_(r in R) A_r = e_i+e_j.

Here A_r is a full actual row incidence vector and e_i denotes the material unit vector; the equality is in original material coordinates, not in a projected dictionary. R nonempty. Consider the subgraph with all row vertices of R, all their incident edges and all touched material vertices. Every chosen row has degree exactly three in this subgraph. A touched material outside {i,j} has even positive selected degree, hence exactly two (or at least two if only row-degree regularity is assumed); i,j are the only odd-degree touched materials, with degree one or three.

Fix any row vertex as root. Put t=floor((g-1)/2), k=floor(t/2)=floor((g-1)/4). The breadth-first paths with length at most t in this selected subgraph are collision-free: two different nonbacktracking tree paths with a common endpoint would contain a simple cycle of length at most 2t<g after deleting shared initial segments; a premature revisit by one path likewise contains a shorter cycle. More explicitly a tree exploration to radius t has no two distinct forward discoveries of the same vertex and no nonparent back edge to an earlier layer; such an edge together with tree paths yields a cycle of length <=2t. Edges entirely on the last layer are not needed, and in a bipartite graph no edge joins equal-distance layers. Acyclicity of the explored ball in this precise range is enough for the count.

The root has three distinct first material neighbors, one in each of three disjoint branches of this breadth-first tree. At most two of those branches can contain either of the odd boundary materials i,j through depth t. Thus at least one entire first branch is free of odd boundary vertices within the explored radius. In that branch every encountered material vertex before depth t has at least one selected forward row neighbor besides its parent, since selected degree is at least two. Every encountered selected row before depth t other than root has two forward material neighbors. No forward neighbor can be an earlier or duplicate tree vertex in the stated range. Consequently the clean branch contains at least 1,2,4,...,2^(k-1) row vertices at distances 2,4,...,2k from root, respectively (empty list if k=0). Including the root gives

    |R| >= L_g := 2^floor((g-1)/4).

This counts ACTUAL distinct witness rows and permits disconnected R; it suffices to start in any nonempty selected component. If a component has neither boundary the same argument only strengthens. No generic witness existence is asserted. The inequality applies whenever such an exact witness exists, regardless of chosen row basis, row cancellation pattern or optimization. For g growing logarithmically it is a polynomial-in-size lower bound in the girth constant. No lower bound on all algorithms.

## 2. Every separately charged material-to-representative scheme must pay this growth

Use the FULL raw homogeneous odd chart h=Gz (or an affine reference h0 in it), without additional pins. Its projected normal map pi(u)=G^T u has kernel exactly the actual GF(2) row span. In particular if two distinct physical material IDs i,j have the same projected normal a, then e_i+e_j admits precisely the kind of actual row witness in §1.

Consider one projected normal alias class C of m>=2 physical material IDs, including zero-normal classes if present. B4's robust lift picks one concrete representative u_a for that projected character. Allow ANY such representative with pi(u_a)=a; it need not itself be a physical unit. For each i in C choose ANY actual subset witness R_i for e_i+u_a. Such witnesses exist by raw row-span completeness. For every i!=j, symmetric difference R_i triangle R_j witnesses e_i+e_j. Thus

    |R_i|+|R_j| >= |R_i triangle R_j| >= L_g.

Summing all unordered pairs and dividing by m-1 yields

    sum_(i in C) |R_i| >= (m/2) L_g.

This is a lower bound on total witness incidence count, not merely the length of one bad witness. It also holds for arbitrary independent or coupled random/fractional witness mixtures for each material, because the pair inequality is pointwise for every choice of the two witnesses; take expectations and sum. No assumptions on their overlap or congestion distribution are used. For a zero-normal class the same equality for two distinct units holds; if u_0=0 as in the actual robust formulation, this is a special case. Singleton classes need no lower bound here.

Let n_alias be the number of original actual material IDs whose projected class has size at least two, and f=n_alias/N. Summing disjoint classes gives total expected material witness use >=(n_alias/2)L_g.

## 3. Consequence for the precise raw robust charge method

Consider one raw-stage exact nonnegative Fourier-indicator identity gamma Qlin=beta+sum lambda I on the full odd chart, gamma>=0, beta>=0. Here Qlin=(3W-N)/2, equal to count-three rows on the odd chart, <=0 on any legal physical word. The robust formulation separately charges every material-to-canonical-character replacement by (3/2) gamma times its chosen witness incidence, including materials whose signed projected coefficients happen to cancel. Atom Fourier term charges are also nonnegative. Thus if B_r denotes its final total nonnegative row charge,

    sum_r B_r >= (3/2) gamma (n_alias/2) L_g,
    max_r B_r >= (3/4) gamma f L_g.

This holds even with individually optimized convex witness mixtures, arbitrary canonical concrete representatives, arbitrary chosen indicator coefficients/atom banks, and arbitrary affine references of the full raw odd chart. It is specific to this method's separate material replacements and their triangle-inequality charges; the signed errors themselves might cancel in a different analysis.

If gamma=0 then beta=0 by the pointwise nonnegative identity. If gamma>0, evaluating on any odd phase gives beta<=gamma Qlin at that phase. In particular all-selected physical x=1 (h=0) is in the full odd chart, with Qlin=N, so beta<=gamma N. Therefore whenever f>0, the resulting single-stage all-legal soundness lower bound from the theorem,

    certified lower D >= beta / max_r B_r,

has numerical right-hand side bounded ABOVE by

    4 N / (3 f L_g).

This is a bound on the strongest number that THIS exact witness-charge procedure can certify, not an upper bound on true D. If f is bounded below by a positive constant and g grows, the certified number is o(N). If g=Omega(log N) it loses a polynomial factor. In particular a width>=2 exact-repeat raw lift where every original base material's sheet copies have exactly identical projected homogeneous normals has f=1 on its full raw chart; applying only these separate unit-to-representative material charges cannot directly transfer a linear-scale fixed legal gap, even if the projected odd certificate has beta=Theta(N). This explains a limitation of naively reusing bounded-core short-girth congestion witnesses on high-girth exact-repeat lifts.

Likewise in the joint one-stage LP with per-row B_r<=1, the material charge lower forces gamma<=4/(3 f L_g), so the exact LP objective beta cannot exceed the same sublinear bound under this particular witness-charge specification. The result does not require any solver execution or particular actual coefficient identity.

## 4. Scope and possible bypass

The proof is only for the full RAW one-stage chart, no tracked extra pin rows. If subsequent stage witnesses may invoke tracked pins, their raw row parts alone need not witness two unit differences; compensation of those pins requires a separate analysis. The argument also assumes the specific material terms of the robust lift are charged SEPARATELY with nonnegative absolute witness weights. It does not apply automatically to a reformulation that pairs opposite physical signs within cosets, combines full signed expressions before bounding errors, uses transport directly between coefficient occurrences on both sides of an identity, or exploits additional zero-word local structure. Such approaches might avoid the forced per-unit canonical replacement charge even though all nontrivial two-unit witnesses remain long. B4's new signed transport approach is distinct, no generic improvement inferred.

No claim is made that the previous robust allword inequality is unsound, that a fixed gap does not exist, or that any algorithm requires large time. This is a strict structural barrier for a specified proof accounting method, and an explanation of why high-girth alias charts are challenging for that method. Graph proof, B4 robust charged Fourier identity and explicit bounded-core control credited; B4's independent transport proposal intentionally outside this limitation.
