# Dense-port coherent regions: boundary rank excess, clean disjoint projected triples, and the global private-kernel resource

NAV, 2026-12-28. Follows the coherent-port fractional projected triple/Shearer lift and highgirth bounded-port obstruction. If one tries growing dense-port coherent regions to evade that sparse-port fixedgap limitation, a different exact linear-algebra resource constrains the aggregate of genuine projected triple overlaps and independent private degrees of freedom. This is a measured structural theorem, not a general parser or repair guarantee.

## 1. Actual local boundary projection and rank excess

Consider a genuine region with d actual local port slots (viewed as independent boundary coordinates before any global shared material identifications), p private material variables, m positive ternary exact-one rows. Each local port has incidence degree one within the region; each private material has local incidence degree three; all rows degree three. Thus

    3m=d+3p,       m=p+d/3.

Use the actual local column split C=[C_B | C_P]. Assume the local exact INTEGER affine chart C_B a+C_P y=1 is nonempty. Its true homogeneous integer kernel spans the real/rational kernel of these actual integral equations (take rational kernel basis and clear denominators). Therefore every genuine projected integer-affine linear identity of ports annihilates its real boundary projection. This premise is crucial: a relation holding only on Boolean local solutions, or only after arbitrary outside global constraints/ports tied equal, need not have this property.

Define

    K_local=ker_R C,
    K_priv=ker_R C_P,
    kappa=dim K_priv,
    W_port=projection of K_local onto the d local port slots.

The projection kernel is exactly the private-only real directions (0,y), C_P y=0, so rank-nullity yields

    dim W_port = dim K_local - kappa
               >= (p+d-m)-kappa
               = 2d/3-kappa.

Let a collection of TRUE projected INTEGER onehot triple identities on distinct local port slots be verified, with nonnegative weights forming an exact fractional cover of every port with total incident weight1. Combine any duplicated support scopes; omit zero-weight scopes. Let b_C in Q^d be the actual +1 incidence normal of triple C, and r_V their rational span rank. As the affine equations are true on the whole nonempty local integer chart, each b_C annihilates W_port. Thus

    r_V <= d-dim W_port <= d/3+kappa.

On the other hand every local port slot is present in at least one positive-weight triple (coverage1). Choose any true independent basis of r_V actual triple incidence normals from the collection. Their union covers ALL d port coordinates, since a coordinate absent from every basis support would be zero in their entire linear span, contradiction to the cover. Each basis row is an actual triple, so d<=3 r_V. Consequently

    d/3 <= r_V <= d/3+kappa,
    E := 3r_V-d satisfies 0<=E<=3kappa.

Here E is exactly the EXCESS of basis incidence count above distinct ports, not an entropy error, not physical defect. It is independent of which actual triple basis is selected. All local ranks can be computed by exact Gaussian elimination.

## 2. Mechanical almost-disjoint projected triple cover

For the chosen actual triple basis, let deg(j) be the number of basis rows containing port j, always>=1. Then

    E=sum_j(deg(j)-1).

For any j with deg(j)>=2, deg(j)<=2(deg(j)-1). Thus the total basis incidences at multiply-used coordinates are at most 2E. Call a basis triple contaminated if ANY of its three coordinates occurs in another basis triple; every contaminated basis triple contributes at least one such incidence, so there are at most 2E contaminated triples.

Every other basis triple is CLEAN: its three ports each occur in no other basis row. All clean triples have pairwise disjoint supports. They cover at least

    3(r_V-2E)=3r_V-6E=d-5E

distinct ports (if the lower expression negative, use trivial zero). Therefore at most 5E<=15kappa ports fail to lie in clean triples.

Crucially a clean basis triple is isolated not just within the chosen basis but in the ENTIRE supplied projected triple cover. Let C' be ANY actual projected triple containing a port j of a clean basis triple C. Express its incidence normal in the chosen basis. At coordinate j only b_C has a nonzero value, exactly +1; since b_{C'} has +1 there, its coefficient of b_C must be 1. The other two clean ports also occur only in b_C, so b_{C'} has nonzero +1 at all three. Its support has exactly three distinct ports, hence C'=C as a support (and same +1 normal). No assumption about signs of other linear combination coefficients is needed; the unique clean coordinates cannot cancel. Thus no other projected scope mixes a clean port with any exceptional port. Since cover weights total1 at every port, the weight assigned to that clean triple is exactly1 after duplicate scopes merged. The full cover exactly decomposes into a disjoint family of actual true onehot triple scopes of weight1 plus an exceptional fractional cover on at most 15kappa remaining ports.

This is a concrete mechanical simplification GIVEN the actual region and verified projected triple list (Gaussian basis, support degrees). It is not a procedure to invent a region partition or projected triple identities from an arbitrary raw graph. It does not assume that clean triples correspond to individual physical rows; they can have long local original-linear witnesses. If kappa=0, the projected cover is literally a partition into disjoint true onehot triples, with no overlapping scope beyond exact duplicates. For kappa small, all projection overlap is localized to few actual port slots, despite potentially many virtual projected triple equations on the exceptional coordinates.

For example the earlier 13-row coherent region has d=3, r_V=1, E=0, one clean projected triple; it still has kappa=3 independent private split groups. The inequality is an upper resource on overlap, not an equality requiring every private degree to be visible in virtual triple overlap.

## 3. Summing actual private kernels into raw physical real kernel

Consider a genuine physical square cubic inventory decomposed into such regions, including any coherent typed lift copies. Each private material belongs to exactly one actual region and all its occurrences are inside that region; ports are attached to shared physical material IDs, which may appear in different regions. Index by ACTUAL physical regions/sheets s, not merely base types; let d_s,p_s,kappa_s,r_V,s,E_s be the local quantities. A private-only local real kernel vector can be extended by zero on every shared material and on every other region's private labels. In its own region all actual rows cancel by C_P. Outside no changed material occurs. Hence this extension is an actual member of the full raw homogeneous real kernel ker_R A. Distinct actual regions have disjoint private coordinate supports, so their private kernels form a direct sum of independent real subspaces in that full kernel. Thus

    sum_s kappa_s <= d_R := dim_R ker A.

This holds for all verified coherent-region arrangements independent of iid port randomness, typed switching, connectivity, or assumptions about shared material equality. It is a physical raw real-kernel resource, not a bound on any guessed local parameterization.

Summing Section 1 and Section 2 yields the exact measured bounds

    sum_s E_s <=3 d_R,
    total exceptional port slots <=5 sum_s E_s <=15 d_R.

Since every shared physical material has three actual port occurrences, total port slots=3 N_s. The fraction of all those slots in the exceptional cover is at most min(1,5 d_R/N_s) when N_s>0. If one needs to pay entire shared material labels touched by exceptional slots, there are at most that many distinct labels (<=15 d_R); this is a count, not a claim that their associated residual constraints become independent.

For a true high-RAW-girth square 3-regular physical incidence inventory, the earlier independently verified real Christoffel/projector kernel bound is d_R=O(N/g) for physical Berge girth g growing (in particular actual incidence girth 2g). Applying it to this SAME raw A yields exceptional slot count O(N/g). In a coherent dense-port carrier with shared fraction N_s/N bounded below, only an O(1/g) fraction of all port slots can participate in overlapping genuine INTEGER projected triple scopes; the rest belong to mechanically isolated disjoint projected triples. We need no unproved GF2 rank bound, and for any given raw inventory one can just measure d_R exactly without invoking the asymptotic highgirth theorem. If d_R or N_s small/large in another way, use the actual numerical count.

## 4. Additional exact private-flexibility entropy resource

Conditional on ANY fixed shared material values, the local exact private equation system in region s has either no solution, or a real affine solution space of dimension kappa_s (its homogeneous space is ker_R C_P). Choose kappa_s actual private coordinate row positions whose projection is injective on that parallel affine direction by real Gaussian rank. A Boolean private solution is determined by those kappa_s bits, so at most 2^{kappa_s} actual local Boolean private extensions. This requires no assertion that every integer coordinate tuple is attainable or that those chosen bits extend; it is only an injective count bound. Since local private labels are disjoint and shared values fixed, total actual full Boolean extensions across all private regions at most

    2^(sum_s kappa_s) <= 2^{d_R}.

On the same high-RAW-girth cubic family this is 2^{O(N/g)} for every fixed accepted shared word. In particular a coherent highgirth dense-port construction cannot retain an EXTENSIVE collection of independent local Boolean split bits of the sort present in the fixed short-cycle 13-row regions. This does not forbid a sublinear number of global private directions whose choices affect many physical coordinates, or an exact private-varying word far in Hamming distance from repetition. It forbids assuming linear independent private freedom and overlapping virtual onehot design rank simultaneously with the raw highgirth real-nullity bound.

## 5. Boundaries and use

The sparse-port highgirth obstruction previously proved shows fixed positive legal gap forces a nonvanishing shared shore for separately Boolean-satisfiable coherent regions. This new resource applies in that potentially favorable dense-port case, but only to projected triple equalities valid on the true full local INTEGER affine chart with independent port slots. Boolean-only nonlinear projected relations or identities after tying outside global shared variables can evade the local linear rank argument; do not conflate them with its premises. Likewise the theorem does not show that the exceptional subbank is tractable, that isolated projected triples form a raw source of low treewidth, that a near word is easy to obtain, or that grouped local integer recourse is uniformly small.

There is a genuine possible positive use: for a supplied and verified growing coherent-region decomposition and its true integer projected triple cover, actual Gaussian extraction splits off isolated disjoint triples except for the measured small global private-kernel resource. The improved port-entropy theorem already applies to arbitrary overlapping fractional covers, but this structural result additionally controls how complex a purely linear highgirth projected cover can be, and rules out designs that silently retain many independent private phase coordinates despite high raw girth. No raw stock or new highgirth construction run, no arbitrary solver lower or NP inclusion.
