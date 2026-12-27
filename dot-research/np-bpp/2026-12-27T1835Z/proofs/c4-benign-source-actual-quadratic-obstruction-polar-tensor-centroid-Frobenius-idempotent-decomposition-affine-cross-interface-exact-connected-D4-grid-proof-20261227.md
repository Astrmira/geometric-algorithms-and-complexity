# Actual quadratic obstruction decomposition by a polar tensor centroid, Frobenius idempotents, and affine cross-block interfaces

2026-12-27. C4. An exact mechanical algebraic composition backend for the previously verified class-two center-lift quadratic obstruction chart (also applies to any complete actual binary quadratic equation chart). This is not a coordinate support-graph decomposition: it obtains intrinsic direct-sum blocks of the actual vector-valued alternating polar map by solving linear centroid equations and splitting its commutative algebra using Frobenius fixed idempotents. The quadratic functions, not just their polar forms, are then handled exactly: cross-block contributions are actual linear readouts, whose measured joint interfaces can be enumerated and backfilled independently. A strict proper degree-bounded connected D4 grid source has many independent nonlinear equations and polar blocks hidden by arbitrary affine changes of quotient coordinates; exact centroid acquisition recovers them. Spectator products make the physical graph connected and wide but intentionally leave the nonlinear semantic blocks independent, so this is an informative easy control, not an irreducible hard-core solution. No universal low interface rank or small centroid blocks, no general NP inclusion.

## 1. Actual quadratic chart and safe preprocessing

Start from the full actual verified quadratic system P(t)=0, t in a binary vector space V, equation coordinates in E. For the class-two source application this is P=Y Q from the actual central system Mz=Q(t), with Y spanning the full left kernel and with all actual quotient/group/physical backfills retained. Use an independent basis of its polynomial function span (constant, actual linear, actual squarefree pair terms). All true constraints and original physical backfill remain recorded. A constant-one function in the span gives exact NO on this complete chart.

Define B(u,v)=P(u+v)+P(u)+P(v)+P(0), an actual E-valued alternating symmetric bilinear map, and q(v)=P(v)+P(0), with q(0)=0. The polar coefficient tensor is mechanically read from the actual quadratic coefficients. We first arrange two essential properties, namely span B(V,V)=E and common radical zero. It would be incorrect to assert the following centroid is commutative without these hypotheses.

### 1.1 Pure affine output equations

Compute E_B=span{B(u,v):u,v in V} by actual pair evaluation on a basis. The quotient projection pi:E->E/E_B sends P to an affine linear function, because its polar vanishes. Solve pi P(t)=0 by Gaussian, returning exact NO if inconsistent, else restrict and substitute the resulting actual affine parameterization into all equations P. Recompute their polynomial coefficient span and retain its independent basis. The restricted chart is target-complete, and its true word backfill to the previous chart is exactly this affine substitution.

If E_B was proper and the independent polynomial basis nonempty, the nonzero annihilator of E_B contains an actual nonzero affine combination of equations. It either forces a proper affine restriction or is constant one (inconsistent). Identically zero equations, if introduced by substitution, are removed by the new basis. Consequently this step makes progress unless E_B=E. Any new pure affine equations are processed again as needed.

### 1.2 Common radical elimination, including nonzero linear action

Compute the simultaneous radical R={r : B(r,v)=0 for all v}, by Gaussian using the actual coefficient tensor. If it is nonzero, choose an explicit complement T in V and write t=u+r. The restriction r->q(r) to R is linear (polar vanishing); for all u,r,

P(u+r)=P(u)+q(r).

Put J=q(R), the actual image of that linear map. Solve instead the complete projected quadratic equations pi_J P(u)=0 on T, where pi_J:E->E/J is the quotient. This projection is exact for existence because for each feasible u the actual equation q(r)=P(u) has a solution r in R by the definition of J. Backfill r by Gaussian; if J=0 it is harmless to take r=0. In particular one may not simply discard a nonzero radical's linear action without eliminating its image. The quotient/output equations may acquire dependencies or new purely affine combinations; re-reduce and repeat.

Alternate these two safe operations until neither applies. Every genuinely active operation decreases dimension of a domain or equation space; the number of dimension decreases is at most the initial sum of dimensions, and all work is polynomial in actual coefficient data. If there are no remaining equations, choose any point and backfill. If there is no remaining domain, check the constant vector. Otherwise the resulting exact chart satisfies

span B(V,V)=E,          rad B={0}.                          (1)

All backfills in this preprocessing involve only actual affine substitutions or witnessed linear solves, and the earlier full source/central reconstruction follows after solving this final chart. No improvement in general nonlinear dimension or favorable structure is inferred from preprocessing alone.

## 2. Mechanical centroid algebra of the actual alternating tensor

On a nontrivial chart satisfying (1), consider the set of all binary linear endomorphism pairs

A: V->V,     C: E->E,

satisfying the exact bilinear identities

B(Au,v)=B(u,Av)=C B(u,v)                                    (2)

for all u,v in V. It suffices to impose (2) on every pair of basis vectors; the unknown matrix entries of A,C enter linearly. Compute a full basis of the solution space by Gaussian. This is the actual polar TENSOR CENTROID algebra. All coefficients and tests are mechanical, polynomial in dimensions. Do not confuse it with centralizer of a guessed tensor factorization; it is the full verified linear solution space.

It contains the pair of identity maps and is closed under binary linear addition and composition. Indeed for pairs (A,C),(A',C'), both B(AA'u,v) and B(u,AA'v) equal CC' B(u,v) by successive use of (2); hence (AA',CC') satisfies (2). Associativity is inherited from linear map composition.

Crucially it is COMMUTATIVE under (1). Compute B(Au,A'v) first by moving A from the first argument to the output, then A' from the second: it is CC' B(u,v). Reversing the order gives C'C B(u,v). Since the image values of B span E, CC'=C'C on all E. Now

B((AA'-A'A)u,v)=(CC'-C'C)B(u,v)=0

for all u,v; radical zero forces AA'=A'A. Thus componentwise composition is commutative. Also either coordinate representation of a centroid pair is faithful: if A=0, image span forces C=0; if C=0, radical zero forces A=0. Nonzero centroid pairs therefore have both coordinates nonzero.

This proof avoids any generic classification of alternating tensor algebras. It only invokes the actual span and radical tests above. In particular the algebra may be large or indecomposable, and no assertion of semisimplicity is required.

## 3. Frobenius fixed space and complete primitive-idempotent splitting

Write the computed finite-dimensional commutative GF2 algebra as L. Its square map S:a->a^2 is GF2-linear: in characteristic two and a commutative algebra, (a+b)^2=a^2+b^2. Compute matrix products in the actual pair representation and express them in the acquired basis of L. The full space

I={a in L:S(a)=a}

is obtained by Gaussian from S-Id. These are precisely ALL the actual idempotents. They commute. No factorization of a degree-growing symbolic polynomial system or search over 2^dim L is needed.

Take a basis f_1,...,f_h of I, and start a list containing the identity e=1. For each f_j, split every current e into ef_j and e(1-f_j), keeping nonzero parts only. The two products are commuting idempotents, sum to e and multiply to zero. By induction the current list is a collection of mutually orthogonal nonzero idempotents summing to 1. Every nonzero split strictly increases its length. Viewed on V (or E), the nonzero idempotents are nonzero projections with independent images; hence at most min(dim V,dim E) survive. The procedure takes polynomial operations on actual matrices.

After all basis elements, for each surviving e and each f_j one has ef_j either 0 or e, since subsequent refinements preserve this property. The same holds for every f in I by linearity over GF2. Consequently e admits no further nonzero proper idempotent split inside L: if an idempotent g satisfies eg=g, then eg is either 0 or e, so g is 0 or e. Each e is primitive, and the list is a complete primitive orthogonal idempotent decomposition of 1. This is the strongest decomposition into such centroid idempotents, not a heuristic based on an arbitrary chosen projection. The primitive list is intrinsic up to ordering: if another complete primitive list is given, all products of members of the two lists are idempotents, and each primitive e can have exactly one nonzero product with that list; orthogonal sums then identify the same e.

Let e_i=(A_i,C_i) be this list. Define actual subspaces V_i=im A_i, E_i=im C_i. Both coordinate systems decompose as direct sums over i. For i!=j,

B(A_i u,A_j v)=C_i C_j B(u,v)=0,

and B(V_i,V_i) lies in E_i. Moreover its span is ALL E_i, by summing these block restrictions to recover the full actual image B and projecting to E_i. The restricted form on V_i is radical-free: if a vector in V_i is orthogonal to V_i it is orthogonal to every other block automatically, so (1) makes it zero. Thus this is an exact decomposition of the quadratic POLAR tensor.

Any invertible linear change of V or E carries (2) by conjugation to an isomorphic centroid preserving its primitive projections and resulting subspaces. An affine shift of the quotient origin does not change polar forms (it only alters the linear and constant terms of P), so the decomposition is invariant under arbitrary invertible affine changes of actual quotient coordinates and invertible equation basis changes of this final chart. The prior safe preprocessing may choose different complements/affine origins; we assert invariance for a fixed final actual chart up to these invertible changes, not for arbitrary inequivalent physical formulations.

## 4. Actual quadratic functions and affine cross-block interface

The tensor decomposition does NOT by itself mean the full system factors. We now account for the actual linear and constant terms.

For v=sum_i v_i with v_i in V_i, cross polar zero and q(0)=0 give the exact identity

q(v)=sum_i q(v_i).                                         (3)

For i!=j, the E_j-readout of q on V_i, namely L_{ji}(v_i)=C_j q(v_i), has zero polar and is zero at zero, hence is a LINEAR map V_i->E_j; this includes every actual cross-block affine contribution after constants have been separated as P(0). Obtain these matrices by evaluation on actual bases. Write f_i(v_i)=C_i q(v_i) for the genuine local quadratic function V_i->E_i.

Projecting P(v)=0 onto E_j now yields exactly

f_j(v_j) = C_j P(0) + sum_{i!=j} L_{ji}(v_i).                (4)

All signs are binary. This is a full original-equations equivalence, not a polar relaxation. Define each actual outgoing interface

L_i:V_i -> direct sum_{j!=i} E_j,     L_i=(L_{ji})_{j!=i},

with measured rank p_i, and p=sum_i p_i. For each interface profile ell_i in im L_i (enumerate its p_i independent binary coordinates), enumerate the product of all such possible profile values. There are exactly 2^p tuples. Because V is a direct sum, interface choices for different blocks are independent before (4), and each single ell_i's exact domain is its actual image, not a falsely enlarged arbitrary bit box.

Once all outgoing profiles are fixed, every block sees a fixed actual right-hand side in (4), and the same block is also required to satisfy L_j(v_j)=ell_j. Solve the latter linear pin equation exactly, substitute an affine parameterization of its complete fiber, and solve the remaining at most k_j=dim E_j genuine quadratic equations. One available exact backend is the earlier character-count theorem: 2^k_j polynomial-size quadratic Gauss sums give the exact zero count, and coordinate conditioning reconstructs a true solution. An independent exact backend such as common-isotropic affine-fiber complete enumeration or verified one-sided random acquisition can also be used with the corresponding guarantees. If using the deterministic quadratic-count backend in each block, all failed block fibers are actual NO, and exhaustive interface enumeration proves exact YES/NO on this chart in time

poly(input) * 2^p * sum_j 2^k_j.                             (5)

This includes genuine block backfill: take solved v_j, sum the V_j vectors, then undo all actual preprocessing, solve original central equations, reconstruct coherent group states and finally check every original physical row. If a randomized capped block solver is substituted, its failure is UNKNOWN unless its own complete test certifies NO. No false NO from a trial cap.

One can reduce the enumeration further by connecting i,j only where L_{ji} or L_{ij} is nonzero. Connected components of this actual graph have independent systems including their constants; apply (5) independently to components with their own sum of ranks. If there are no cross terms, solve each primitive block independently, so time poly times sum_j 2^k_j even if total equation number is linear. If p+max_j k_j is O(log N), (5) yields conditional polynomial exact solving, and O(log^2 N) yields conditional quasipolynomial. The same conclusion applies component-by-component if only component interface sums are small.

Translation of quotient origin by t0 changes q(v) to q(v)+B(t0,v). This additional linear function respects the polar blocks: on V_i it lies in E_i. Consequently the actual off-block linear maps and their ranks are unaffected. Equation constants and local f_i terms may change; equations (4) retain them. This shows that the measured cross-interface graph/rank of the fixed final chart is not an artifact of choosing a favorable affine origin.

## 5. Strict actual connected D4 source control

Take any finite connected graph G on m>=1 vertices, for example an expanding square grid family with unbounded side length (here an ordinary t-by-t grid suffices; no expansion needed). We construct a true proper bounded-occurrence OR3 source where every vertex is one nonlinear semantic block, but actual physical graph connectivity deliberately links the blocks. This is an easy structural control with verified group relation layout, not a new hard source reduction.

At each vertex i use four actual D4 generators A_{i,1},B_{i,1},A_{i,2},B_{i,2}. Restrict each A to the four-element rotation axis, each B to the four-element reflection/center axis, as in the earlier field-product control. Their quotient bits are independent x_{i,1},y_{i,1},x_{i,2},y_{i,2}, and their four center bits are free. Create genuine inverse and commutator products for both pairs, using distinct intermediate/constant group variables and actual ordered multiplication as before. Aggregate the two central commutators from an actual identity-start group by two successive multiplications, and pin the final to r^2. Thus exactly one residual central-lift obstruction at block i is

P_i=x_{i,1} y_{i,1}+x_{i,2} y_{i,2}+1=0.                   (6)

There are six true quotient profiles of the four bits solving (6) (one of the two pair products is 1, the other 0), and all sixteen generator center-bit choices extend uniquely to the actual module group word. All inverse, intermediate and aggregate group variables are real categorical variables with true multiplication relations.

For every graph edge ij, add a new actual spectator product S_{ij}=A_{i,1} A_{j,1}, using a fresh group output with no other restriction. This is an actual Latin factor, not a tautological fake edge or a deleted row. For every actual assignment to its two input groups it has exactly one output, hence imposes no new obstruction on their true states. Its quotient and center equations have fresh output variables with unit coefficients; eliminate them and the actual added constraints introduce no remaining polynomial. All physical rows will nevertheless be enforced on backfill. Thus the source physically connects the modules while their exact nonlinear semantic zero-set constraints factor independently. This explicit distinction is necessary; high structural width of the physical incidence graph is not high nonlinear coupling.

The complete quotient chart after actual elimination has dimension 4m. The full central left-kernel polynomial span is exactly the m independent polynomials (6), as follows by applying the same acyclic forward multiplication / inverse pivot argument, with spectator outputs additionally eliminated. Hence E=F2^m, V=direct sum of the m four-dimensional local spaces V_i, and the polar map is

B(u,v)=sum_i e_i B_i(u_i,v_i),

where B_i is the nondegenerate alternating scalar form which is the sum of the two actual hyperbolic pair forms. It spans E and has radical zero. Each individual module P_i has nonzero polar. The total number of independent actual nonlinear equations and domain dimension both grow unboundedly with m.

### 5.1. Exact centroid recovery, even after arbitrary mixing of quotient coordinates

For any centroid pair (A,C) of this actual polar tensor, take u in V_j, v in V_i with i!=j. B(u,v)=0, so B(Au,v)=0 by (2). Nondegeneracy of B_i forces the V_i projection of Au to vanish for every u in V_j. Thus A preserves every V_j.

Next fix i and choose u,v in V_i with B_i(u,v)=1. Since A preserves V_i, C e_i=B(Au,v) lies in the one-dimensional output space spanned by e_i. Thus C e_i=c_i e_i for c_i in F2. For every u,v in V_i, B_i(Au,v)=c_i B_i(u,v), which by nondegeneracy forces A|V_i=c_i Id. Conversely every independent scalar choice of these c_i plainly satisfies (2). Therefore the centroid algebra is precisely F2^m acting by independent block scalars, and its primitive idempotents are the actual module projections.

The linear/Frobenius acquisition of Sections 2-3 therefore recovers ALL the m semantic blocks exactly, even when the actual central-elimination Gaussian coordinates have been arbitrarily mixed together and equation coordinates use any other basis. In this chart all L_{ji}=0 for i!=j: each local polynomial in (6) depends solely on that block, with no cross terms. The same fact holds after arbitrary invertible affine coordinate changes by the invariance argument. Thus p=0, k_i=1, and the complete physical word is solved in deterministic polynomial time by independent small quadratic fiber reconstruction, despite the high global k=m.

There are exactly (6*16)^m categorical solutions after identifying all actual equality clones and deterministic spectator products. Private physical helpers may multiply the number of Boolean solutions; they are not included in this count. No hidden satisfying word is used.

For comparison, the previous standalone global common-isotropic random-fiber backend can have exponentially small success on the SAME chart for a valid choice of greedy W. Take W to consist of all x_{i,1},x_{i,2} directions across all modules, with all y directions zero. It is a common isotropic subspace of dimension 2m, and maximal because its simultaneous orthogonality equations force every y direction to zero. It can be produced by the greedy acquisition using that direction order. A random parallel coset fixes independently the two y bits of each module. Equation (6) is solvable in its x bits exactly when those two y bits are not both zero. Hence that particular global random-fiber success probability is (3/4)^m. This is not a bound on all choices or algorithms; it demonstrates why mechanically recovering independent semantic factors can be materially stronger than only finding one global common isotropic space.

### 5.2. Actual proper bounded-occurrence physical OR3 encoding and counts

Use exactly the fixed D4 onehot8 packet and actual factor truth encoding from the previous proof. One semantic module uses 4 generators, 4 inverse groups, 4 inverse identity result groups, 6 commutator intermediate groups, one aggregate identity start and two aggregate product groups: 21 semantic group variables. It has four inverse multiplications, six pair-commutator product factors, two aggregate product factors, total twelve multiplication factors. It has four axis unary domains and six singleton pins (four inverse identities, aggregate start, final). Let a=|E(G)| actual spectator edges. The semantic group count is g=21m+a, semantic multiplication count M=12m+a, and number of unary factor incidences 10m.

As before create a distinct physical onehot8 packet at EVERY semantic group/factor incidence (multiplication or unary), with actual equality-chain factors joining each semantic variable's occurrence packets. Thus there are K=3M+10m=46m+3a packets and K-g equality factors. Every packet is one original multiplication or unary port and at most two equality ports. Each actual packet occupies 41 Boolean variables, 62 clauses; every multiplication 448 actual forbidden-triple clauses; every equality 56 private Boolean helpers and 112 actual proper clauses; every axis restriction 8 helpers and 16 rows; every singleton restriction 14 helpers and 28 rows. Hence actual counts are

Boolean variables = 41K+56(K-g)+8(4m)+14(6m) = 97K-56g+116m,
OR3 rows = 62K+112(K-g)+448 M+16(4m)+28(6m)
        = 174K-112g+448 M+232m.

For any packet indicator its physical degree is at most 15+56+2*14=99; private helpers occur at most four times. These are the same verified true encodings, with all proper distinct signed rows, and no exact5 claim. The actual size is linear in m+a. Every semantic assignment satisfying the true factor constraints extends to an actual satisfying Boolean word, and any satisfying physical word projects to those exact factor constraints.

For clarity, connectivity and grid structure are actual rather than diagrammatic. The onehot at-least-one chain connects all eight indicators through actual rows/helpers; all per-packet pair auxiliaries are attached. Every equality factor of two packets has actual rows meeting both sets, hence connects their chain. Every semantic multiplication factor including spectator products has actual forbidden-tuple rows meeting all three distinct physical port packets. Individual module subformula with its own clone chains is connected. Spectator input clones belong to those module connected subgraphs; a spectator clause connects specific physical indicators from the two modules. Distinct spectator factors give separate internal row vertices along these connections. Contract each module's connected branch and choose/contract a spectator path for each edge. This gives G as a minor of the real physical incidence graph. For a t-by-t grid this supplies unbounded grid width while the exact nonlinear semantic factors remain independent. We do not claim high girth, and we do not infer difficulty merely from a grid minor.

The construction and proof apply to this verified source relation layout. It illustrates coordinate-free discovery of actual semantic independence after Gaussian elimination rather than automatic recognition of arbitrary raw OR3 factor encodings. No universal favorable centroid rank or small affine interface is asserted.

## 6. Refinement of the previous field-product random-affine-fiber control

The previous immutable field-product D4 proof gave a uniform conservative lower bound 1/4 for greedy isotropic fiber acquisition. There is a simple stronger bound, independently noted and replayed by root on all nonzero targets and projective line directions for k=2,...,5. For q=2^k field size and b!=0, the hyperbola XY=b has q-1 points, and each affine coset of any greedy common-isotropic line contains at most two. Thus the NUMBER of hit cosets is at least ceil((q-1)/2)=q/2, since q is even. Consequently exact affine restriction success probability is >=1/2, expected at most two independent trials. This refinement uses the same actual at-most-two-root argument incl axis cases, and no new assumption or raw rerun. The old conservative bound remains correct. This is separate from the present many-factor grid, where solving one global random coset without centroid splitting can have exponentially small success.

## 7. General scope

The polar tensor centroid is fully acquired by linear equations, commutative algebra multiplication and binary Frobenius linear fixed space. It can recover direct-sum nonlinear decomposition under arbitrary changes of actual quotient coordinates without an obvious coordinate graph partition. The crucial new exact interface is not just polar independence: all off-block contributions of the true quadratic obstruction functions are mechanically extracted as linear maps, and their actual finite profiles are honored in complete backfill. It may happen that the centroid only has the identity idempotent, or that one block/combined affine interface is huge. Then (5) is not a quasipolynomial guarantee; the safe result is only the measured decomposition and available conditional solver. No unresolved arbitrary balanced exact5 or native log-girth B2 input is presumed to have this favorable structure.