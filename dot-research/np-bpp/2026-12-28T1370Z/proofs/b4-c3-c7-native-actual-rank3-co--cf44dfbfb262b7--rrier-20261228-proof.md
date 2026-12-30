# Positive Fourier indicator LP: rank-three normal flats yield new target-safe affine pins

2026-12-28. Pure native positive exact-one / cubic Boolean incidence. Exact rational LP over mechanically acquired low-rank complete normal flats. Strict separation of the actual rank-two and rank-three indicator-certificate systems on the SAME coefficient dictionary. Rank-three certificates expose a whole unique target phase in an earlier growing high-pair projective carrier, although rank-two indicator certificates cannot have even one positive rank-one atom. This is new acquisition of necessary constraints, not a claim that these easy structured carriers were previously unsolved. C3 and C7 confirm no identical LP in their prior character-HNF or SOS work. Standard nonnegative character indicator identities and exact LP are credited. No generic small bank or LP success.

## 1. Verified complete-flat indicator bank and polynomial exact certificate

Let a verified actual target-covering affine odd chart have independent phase b in GF(2)^d, with actual material x_i=a_i+ell_i.b. The odd row constraint ensures every original physical row has either one or three selected entries. Write Q(b) for its actual number of count-three rows, and use the exact aggregate character polynomial

    Q(b)=C+sum_{a in T} c_a chi_a(b), chi_a=(-1)^(a.b).

Here T contains ALL distinct actual nonzero homogeneous normal labels, retaining even coefficient-zero labels. Both C and c are obtained exactly from actual row or material identities. For a proper square cubic inventory, Q=(3W-N)/2 on every odd chart point, where W is actual selected material count. Exact original count-one holds iff Q=0. A canonical reduced chart must separately be proven to contain a backfill of every exact existence witness; do not assume target completeness merely because a convenient chart is supplied.

For a normal subspace U of rank r, whose every nonzero vector belongs to T, and an evaluation e in U*, put

    I_(U,e)(b)=2^(-r) sum_{a in U} (-1)^e(a) chi_a(b).

This is exactly the indicator that b restricted to U equals e: character orthogonality gives 1 for matching evaluation, 0 otherwise. In particular it is everywhere nonnegative. For fixed maximum rank h (here h=3), enumerate every independent tuple of at most h actual normal labels, compute its span and deduplicate, retain only if all 2^r-1 nonzero vectors lie in T. For each retain all 2^r evaluation atoms. Time |T|^O(h) 2^O(h) times polynomial vector arithmetic. An actual rank-two row automatically supplies one such plane: its three distinct nonzero normals sum to zero, and its unique count-three phase is the corresponding e. Rank-one/zero rows supply a rank-one atom or constant (or identically zero) as appropriate; this is verified directly on their at most two source bits. Hence the actual row count Q itself initially gives a feasible nonnegative decomposition when h>=2, including constant rows.

Seek the coefficient identity

    Q = beta + sum_(U,e) lambda_(U,e) I_(U,e),
    beta>=0, lambda_(U,e)>=0.                         (1)

Match the constant and every nonzero coefficient a in T in exact rational arithmetic. Every atom's Fourier support lies in {0} union T by construction, so no extra character can hide an identity error. Uniqueness of characters on the full independent phase cube makes this equality pointwise. Solve the finite rational LP maximizing beta. For fixed h this is polynomial in the encoded actual chart and bank size; the variables are bounded because the constant equation is beta+sum lambda 2^(-r)=C, all terms nonnegative. Verify output multipliers and exact coefficient equations before use.

If beta>0, (1) gives Q>0 on the whole chart, hence exact NO by target completeness. This is not by itself a fixed-gap lower on arbitrary legal words off the odd chart. If beta=0, every positive atom is necessarily zero at every exact target. All rank-one atoms thereby give exact affine necessary pins. Specifically I_(<a>,e)=0 implies b(a)=1-e(a), not an arbitrary guess. For mechanical complete acquisition of pins accessible to this certificate bank, after the beta test maximize lambda_a,e separately for each rank-one atom with beta fixed to zero. A positive maximum gives that pin, even if a previous optimal LP happened to omit it. All these necessary pins hold simultaneously for every exact target; certificates can also be averaged to form one common certificate. This uses at most 2|T| LPs, not exponential selection. One may also keep other positive atom phase exclusions as actual necessary finite menus. If all pins inconsistent, exact NO; otherwise restrict the independent phase chart by Gaussian elimination, recompute actual signatures/coefficient dictionary and continue, at most d strict pin-rank drops. If rank becomes zero, verify the one actual physical word and its legality. A feasible LP at beta=0 with no new informative atom or pin merely yields UNKNOWN for this method.

For any near odd word with Q<=q, each atom with lambda>q must also be zero at that word, and the weighted sum of violated atoms is bounded by q-beta. These statements follow from (1) and nonnegativity and can be used as measured near-phase constraints. No generic low-dimensional residual or favorable optimizer is asserted.

## 2. Strict rank-two certificate limitation

Consider an all-one-reference chart where every nonzero row contribution is the count-three indicator on a rank-two plane with forbidden evaluation 0, and all other rows contribute identically zero. This includes the canonical payload charts below. Then Q has nonnegative coefficients, constant C, and

    sum_{a in T} c_a = 3C.                           (2)

For any rank-r atom, the sum of its nonzero Fourier coefficients divided by its constant coefficient is 2^r-1 if e=0, and -1 otherwise (sum over all of U of a nontrivial character is zero, subtract the coefficient at 0). Thus for r<=2, every atom has signed nonzero coefficient sum at most 3 times its constant, with equality only when r=2 and e=0. If (1) uses rank at most two, its nonzero coefficient sum is <=3(C-beta). Equation (2) forces beta=0 and every positive lambda to have rank exactly two, e=0. In particular this entire rank-two indicator LP system cannot certify beta>0 or expose ANY rank-one pin, even when all nonphysical complete rank-two flats and all phase signs were included. This is a certificate-system limitation only: combining ordinary row constraints by some other algorithm, or using different nonnegative functions, may still solve a source.

## 3. Actual high-pair projective source: rank-three system generates the complete target phase

Let k>=3, V=GF(2)^k, H a rank k-1 subspace, O a nonzero coset of H, m=|O|=2^(k-1). There are n=2m-1 nonzero logical labels, one for every nonzero element of V. Include each unordered distinct pair o,o' in O exactly once as the proper positive row (X_o,X_o',X_(o+o')). There are M=m(m-1)/2 distinct logical rows, connected through O and every nonzero H label. Each o in O has degree m-1; each h in H nonzero degree m/2 (the unordered pairs with difference h). No degree regularity claimed until physical completion.

With homogeneous y=1+X, actual odd constraints are y_o+y_o'=y_(o+o'). Choose any reference o0 in O. Rows with o0 give y_(o0+h)=y_o0+y_h, h in H nonzero, also valid at h=0 by y_0=0. Then the rows between o0+p and o0+q give y_(p+q)=y_p+y_q for distinct p,q in H, also valid for equal or zero arguments. Consequently y is an arbitrary additive functional on H extended by its value at o0, i.e. precisely the full independent k-dimensional dual phase on V. Converse direct from row sums. Thus the normal dictionary is exactly all nonzero elements of V; h and O are used for the analytic construction only, not supplied to the solver.

For logical count-three Q_log, actual all-one reference and rank-two row indicators give exact Fourier coefficients

    C=m(m-1)/8,
    c_a=m/8 for nonzero a in H,
    c_o=(m-1)/4 for o in O.                          (3)

The unique true target phase is the nonzero functional annihilating H and equal to one on O. Indeed each row has two O labels and one H label. This phase gives the two O selected bits zero and H selected bit one. We now expose its uniqueness mechanically via positive atoms, not by supplying this functional.

Take all rank-three subspaces U not contained in H. Each intersects H in a rank-two plane P, so U contains precisely three nonzero H labels and four O labels. For a fixed nonzero a in H, there are (m/2-1) rank-two planes P in H containing a (nonzero lines of H/<a>); for every such P, the O cosets of P, m/4 possibilities, produce distinct U. Thus each a lies in

    r_H = m(m-2)/8

such rank-three flats. For a fixed o in O, every rank-two plane P in H produces exactly one U=P+<o>. Number of such planes is (m-1)(m-2)/6, by ordered independent vectors divided by the six ordered bases of a binary plane. Hence each o lies in

    r_O = (m-1)(m-2)/6.

The total number of these flats is (m-1)r_H/3=m(m-1)(m-2)/24, consistent counting each outside occurrence four times.

For each of these rank-three flats put positive multiplier 8/(m-2) on I_(U,0), giving Fourier coefficient t=1/(m-2) at each of its eight vectors, including zero. Its total contribution per nonzero H label is r_H*t=m/8, exactly (3). Its contribution per O label is r_O*t=(m-1)/6. Add a positive rank-one atom I_(<o>,0) for EVERY o in O with multiplier (m-1)/6, giving Fourier coefficient (m-1)/12; this fills each O coefficient to (m-1)/4. The associated constants are

    number-of-flats * t = m(m-1)/24,
    m*(m-1)/12 = m(m-1)/12,

whose sum is exactly C. Therefore these atoms give an explicit feasible certificate (1) with beta=0, using exclusively rank-three phase-zero flats and rank-one phase-zero atoms. Every exact target must have I_(<o>,0)=0, i.e. b(o)=1 for all o in O. The O labels span V (their differences generate H plus any representative outside H), so these pins determine the complete phase uniquely. No true target bits supplied; the polynomial bank scans all complete normal flats of rank at most three, and the individual rank-one multiplier LPs must find positive values for these pins, since the analytic certificate is a feasible witness. The exact target means no beta>0 certificate is possible. Thus the mechanical acquisition can recover the unique phase by Gaussian elimination; independent physical verification follows.

By §2 the entire rank-two LP system on exactly this dictionary and objective cannot reveal a rank-one phase or a positive beta, although the true target is unique. This strict growing separation does not rely on coefficient cancellation between opposite offsets or on large atom rank. It also does not say the rank-two actual row constraints have no consequences, only that this specified nonnegative decomposition system cannot display a unary consequence. The earlier core-star, drift, and high-pair projective methods also solve some versions; the contribution here is rank-three LP acquisition.

## 4. Actual positive proper cubic physical carrier and blind canonical readout

Use the established occurrence completion: three actual copies of every logical payload row with fresh occurrence clones. For a logical label degree d_a, the 3d_a clones are distinct edge IDs of a connected bipartite graph with d_a vertices each shore and matchings of shifts j=0,1,2 (parallel IDs allowed). Each vertex group of three incident clones receives a fresh private pair p,q and one row (clone,p,q) per member. Shift 0 and 1 already connect the graph (d_a=1 is also connected). A clone has one payload row and two cloud rows; every private material has its three cloud rows. All rows are distinct proper triples: payload clones fresh, each group has its own private pair and different clones, different groups have disjoint private pairs. Number of logical incidences is 3M, so 9M clones and 6M private pair groups (12M private materials), 3M payload and 18M cloud rows, N=21M rows/materials. Connected because logical incidence and all equality clouds connected.

Oddness forces clone equality per group and through connected cloud graph. Each cloud private pair has one free split bit with required odd sum, independently of other groups; hence full GF(2) homogeneous nullity k+6M. The true logical phase is exactly its high projection. Pin one private split material to zero per group. This preserves exact existence and gives a canonical affine chart with only k independent bits; private complement is 1-X, and all cloud rows count exactly one. On this chart the actual physical count-three objective is Q_phys=3Q_log and actual W=N/3+2Q_log. Thus the positive LP identities scale by 3 unchanged, including rank-one pins. No inference about arbitrary legal words from this canonical odd objective.

The blind parser of the earlier projective chart applies: actual full homogeneous normal dictionary distinguishes each private material frequency one (both private normals distinct since group high normal is nonzero), each high logical label frequency 3d_a>=3; every row all-high or two low plus one high, and all observations of a low signature have the same unique reciprocal partner and common high signature. Verify these facts from actual row IDs. Pin one class per pair to zero, which retains existence by swapping low bits in every actual row of the pair together. Verify high projection admits the all-one reference, all high material IDs each have exactly one payload incidence, and each cloud is exact on the pinned chart. Obtain the actual aggregate polynomial Q from physical rows and the derived chart; no hidden H or source IDs required for rank-three LP. Both true target completeness and mechanical parser are conditional on those checked data; no claim about arbitrary raw inputs. The cyclic cloud here is short-girth. No new lift stock is generated.

## 5. Independent all-lines NO comparison

On the projective all-lines logical source (all ternary triples {a,b,a+b}) of §2 of the preceding robust projective note, n=2^k-1, d0=(n-1)/2, M=nd0/3. Its verified logical chart has every nonzero normal label, all coefficient c=d0/4, C=nd0/12. Take ALL rank-three flats of V. Every nonzero label belongs to the same positive number J of such flats by transitivity of GL(V), and total flats count nJ/7. Put flat multiplier 8*c/J at phase0. Its Fourier coefficient at each nonzero normal is c, and the constant expenditure is (nJ/7)*(c/J)=nd0/28. Therefore (1) with this bank yields

    beta = nd0/12 - nd0/28 = nd0/21 > 0.

This is an actual exact odd-objective positive lower bound, not merely a TV test. At k=3 it is tight (Q_log>=1). At larger rank it need not be tight. In canonical physical payload charts it scales by 3. Rank-two certificate obstruction §2 still applies. The independently proven arbitrary-legal fixed-gap robust expansion compiler and conditional earlier accepted high-girth lift in the preceding projective note are separate theorems; do NOT infer legal allword gap from this LP alone. This comparison uses only rank-three indicator atoms.

## 6. Fixed finite replay and exact data

Companion replay predeclares k=3,4 for each of high-pair and all-lines constructions. For each, builds actual N=21M proper distinct cubic connected inventory, recovers full GF(2) homogeneous signatures, checks blind low reciprocal/high owner pattern, canonical private pins and full pinned rank, then recovers high all-one reference in this fixed finite cube (production finds it by Gaussian equations). It uses actual reconstructed coefficient dictionary on pinned physical chart, enumerates all rank-three complete flats by triples, and verifies each scaled rational Fourier coefficient identity and constant equality. For high-pair, the analytic certificate bank is chosen in the replay by measured two distinct actual coefficient magnitudes (recover H and O), not by supplied original normal labels. This finite replay constructs and verifies the primal witnesses rather than claiming it ran a general LP. Every canonical phase is checked on all physical original rows and against (1) pointwise. Results:

* High-pair k3: M6, N126, raw nullity39, 36 private pair pins, pinned rank3, one qualifying rank3 flat, r_H=r_O=1. All 8 phases, 1008 actual row checks, exactly one true target, beta0, every positive unary pin holds.
* High-pair k4: M28, N588, raw nullity172, 168 private pair pins, rank4, 14 qualifying rank3 flats, r_H=6, r_O=7. All 16 phases, 9408 row checks, exactly one true target, beta0, all unary pins hold.
* All-lines k3: M7, N147, raw nullity45, 42 private pair pins, rank3, one rank3 flat. All 8 phases, 1176 row checks, no exact word, min actual odd Q3=3, physical beta=3.
* All-lines k4: M35, N735, raw nullity214, 210 private pair pins, rank4, 15 rank3 flats, every nonzero normal in 7. All 16 phases, 11760 row checks, no exact word, minimum actual odd Q3=21, physical beta=15.

All use the exact rank-two equality barrier (2), verified on actual physical dictionaries. Short-girth bases only. No new raw large inventory, no arbitrary allword lower from this certificate, no general QP/BPP implication.
