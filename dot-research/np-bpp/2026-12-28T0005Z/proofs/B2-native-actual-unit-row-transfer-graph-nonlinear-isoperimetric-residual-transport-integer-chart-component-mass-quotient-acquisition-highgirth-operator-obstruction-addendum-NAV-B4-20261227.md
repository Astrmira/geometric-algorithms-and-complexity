# Actual unit row-transfer graph: nonlinear residual transport into the integer native chart, and highgirth operator obstruction

NAV, 2026-12-28 (continuation of Dec27 proofs), coordinated with B4. This extends the preceding graph-flow isoperimetric correction to an arbitrary actual square cubic native integer chart if a bank of genuine integer row-transfer vectors is acquired. It is a measured structural framework, not a claim that native matrices themselves are graphic, or that the required transfer operator is bounded. B4 independently confirms this is distinct from prior row quotient redistribution/TU frame theory.

## 1. Actual row transfer bank and exact component condition

Let A be the actual N by N proper cubic incidence matrix (N divisible by three), x a legal physical binary word of weight W<=N/3, and e=A x-1. A verified row-transfer graph H has the ORIGINAL physical row IDs as vertices. For each oriented graph edge from row u to row v, carry an actual integer material vector z_e satisfying

    A z_e=e_u-e_v

where e_u,e_v are physical row coordinate units. Write Z for the matrix of these actual material vectors and B_H for the oriented graph incidence matrix, positive at tail. The entire bank is verified by actual AZ=B_H. No row transfer is an invented independent material flip or a new physical owner. Since physical A columns each sum to three, every such transfer vector has integer coordinate sum zero.

First fill the weight deficiency k=N/3-W by adding any k currently unselected physical material bits, obtaining x_0, still binary, with weight exactly N/3. Such bits always exist. For legal physical counts q_i, -sum e=3k=q_0-q_2-2q_3<=q_0<=D, so k<=D/3, where D=q_0+q_2 is the original actual legal parity defect. Actual new residual r=A x_0-1 sums to zero and has entries in {-1,0,1,2}. Moreover

    ||r||_1 <= ||e||_1+3k <=3D,

using the original legal bound ||e||_1<=2D. Thus K=||r||_1/2<=3D/2 and every vertex supply s=-r has absolute value <=R=2.

If H is disconnected require EXACTLY that actual r entries sum to zero in EVERY graph component. Check this directly on the filled word; isolated vertices require r=0. This condition is necessary and sufficient for a graph flow correction on the chosen transfer graph. It is not implied by global balanced sum if there are multiple components. If it fails, the present measured transport returns UNKNOWN, unless an independently verified choice of initial fills or additional actual transfers resolves it. No such fill selection is asserted always possible.

For each nontrivial component take a verified expansion bound gamma (uniform minimum suffices), max degree d. Apply the exact signed-cap nonlinear graph-flow algorithm of the preceding theorem to required divergence s=-r. It gives integral f with B_H f=-r and bounded edge correction cap C=ceil(2R/gamma). If component positive masses K_i and sizes n_i, its proof yields

    ||f_i||_2^2 <= C K_i [4 + 2(1+log(n_i R/K_i))/log(1+gamma/(4d))].

Zero mass components use zero. Combine without a spurious number-of-components factor: for K=sum K_i>0, log-sum/Jensen with weights K_i/K gives

    sum_(K_i>0) K_i log(n_i R/K_i) <= K log(N R/K),

since sum n_i<=N. Thus the SAME aggregate bound with N,K holds. If K=0 f=0.

Set actual integer material vector Y=x_0+Z f. Then A Y=A x_0+B_H f=1 exactly on every true physical row. Its integer weight automatically N/3; it is not necessarily Boolean. All correction coefficients and final original row sums can be checked. Let sigma_Z^2 be a certified PSD operator upper bound Z^T Z<=sigma_Z^2 I. From actual squared fill distance k and norm triangle,

    ||Y-x||^2 <=2k+2 sigma_Z^2 ||f||_2^2.

For fixed measured d,gamma and R=2, using K<=3D/2 and K<=N (balanced bounded supplies), this is O(D+sigma_Z^2 D(1+log(N/D))) for D>0, with log scale constants adjusted by fixed factors (D<=N). At D=0 k=r=0 and return x itself. No false assumption that unit material change transfers one row to another; every such signed transfer is the stored actual vector z_e, possibly with many positive and negative material changes.

This is nonlinear graph-flow INTEGER retraction into the original physical affine chart, conditional on actual graph component balance, verified bank, measured expansion and operator. It can feed common exact-lattice-energy transport: any verified exact integer chart energy lower L>E_*=2N/9 implies required physical correction distance^2 >=(sqrt(L)-sqrt(E_*))^2, to compare with the measured upper above. It does not find an arbitrary near word or Boolean target.

## 2. Mechanical row quotient acquisition and limitations

Let Lambda=A Z^N, the actual integer row image lattice. For original physical row labels u,v, existence of an integer unit transfer A z=e_u-e_v is EXACTLY equality of the two actual quotient classes [e_u],[e_v] in Z^N/Lambda. Compute this by Smith normal form of A: retain both free quotient coordinates and torsion residues of actual row coordinate generators under its left transform. Equal full quotient class is necessary and sufficient; no merely modular alias or rational rank comparison substituted. Thus graph of ALL feasible unit transfers is a disjoint union of complete graphs on actual quotient classes. Given a chosen pair from one class, Smith/integer solving gives explicit integer material preimage; it may have large norm. One may choose any verified sparse graph inside each class and store such actual vectors, compute expansion lower (e.g. via spectral test), verify rational PSD Gram upper bound of resulting physical Z bank. No generic favorable choice of preimages or small operator norm follows from equal quotient classes. Multiple classes may not admit needed component mass balance even though an integer solution exists, because an integer image relation between distinct quotient labels need not be generated by same-class differences.

This makes acquisition genuinely target-free and physical: row IDs, quotient classes, preimages, graph edges, residual flow and final material vector all actual. It is broader than requiring original equations themselves be a graph incidence matrix; graph lives on actual row residual transport directions. It is weaker than general nonlinear repair because this particular linear transfer bank must exist with measured bounds.

## 3. Precise high-source-girth obstruction to a uniformly bounded whole unit transfer operator

Use Graph's independently audited direct original-linear low-boundary Moore support theorem, stem graph-audit-native-actual-highgirth-exponential-low-boundary-witness-Moore-growth-cyclomatic-cycle-packing-torsion-density-proof-20261227.md, Section 1. The physical incidence graph of square cubic native matrix and its transpose are same bipartite graph with sides exchanged. Thus theorem applies to nonempty actual material-column combination z whose resulting row boundary has size k<=3. A unit row transfer A z=e_u-e_v for distinct rows has exactly k=2 nonzero boundary entries over Q (indeed integers), and cannot be scalar multiple of a single actual material column (three distinct row incidences). For actual Berge girth g>9 Moore bound gives support at least

    (6-2) * 2^(floor((g-1)/2)-2) >= (3/8) 2^(g/2)

(the weaker common constant suffices). Every selected coefficient is NONZERO INTEGER, so

    ||z_e||_2^2 >= |supp z_e| >= (3/8) 2^(g/2).

Consequently any nonempty unit transfer bank has full Euclidean operator norm squared at least this amount: test its input coordinate unit corresponding to any actual transfer edge. On genuinely logarithmic physical Berge girth g>=gamma_0 log_2 N, this grows as positive power of N. Hence preceding transport cannot generally supply a constant squared whole-bank operator bound on that highgirth class merely by choosing clever individual unit preimages or expander topology. Even a single actual unit transfer costs many selected material coordinates in this norm.

This is a precise DIRECT-LINEAR-UNIT-TRANSFER method limitation. It does not show a particular larger actual residual has no short preimage: several long unit transfers may cancel, a different nonlinear correction using larger residual packets may avoid them, and actual legal near residuals need not contain arbitrary unit row differences. Nor is it a generic lower on exact lattice repair, near-word solving, robust gap, or NP inclusion. This motivates looking for nonlinear grouped residual corrections rather than repeating a fixed expensive linear row-transfer bank. No new raw stock/highgirth carrier run.
