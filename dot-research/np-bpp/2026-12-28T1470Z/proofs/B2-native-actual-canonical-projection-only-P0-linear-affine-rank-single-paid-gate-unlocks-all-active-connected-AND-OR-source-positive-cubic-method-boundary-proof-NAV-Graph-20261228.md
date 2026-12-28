# The canonical projection-only backdoor can have linear rank despite one paid gate unlocking the whole bank

2026-12-28. NAV/Graph scope boundary for the previous mechanical P0 acquisition. This is a genuine analytic connected proper cubic native YES family, not a generic solver lower. No raw log-girth transfer is claimed.

## 1. One conflicting gate propagates projection-only status throughout a connected source

Take any connected simple cubic graph G on t vertices (growing families exist, t even). One actual shared Boolean port label x_e per edge, so m=3t/2 such labels. At every vertex choose one incident edge as the output coordinate z and the remaining two x,y as inputs (any deterministic local order is fine). The semantic factor at that vertex is the complete Boolean graph of z=x AND y, except at one distinguished vertex v* where it is z=x OR y. Every such table contains the all-zero tuple. Thus the original semantic factor system has a known global Boolean YES (all edge bits zero). Its factor incidence is connected.

Consider ANY globally preserving coordinatewise idempotent operation of ANY common finite arity n. At an AND gate, preservation gives
\[
f_z(a\wedge b)=f_x(a)\wedge f_y(b)
\]
on ternary or larger input words a,b in {0,1}^n. Set b=1^n, use idempotence, to obtain f_z=f_x; similarly set a=1^n to obtain f_z=f_y. Thus all three local port operations coincide and the common one preserves coordinatewise meet. At an OR gate do the same with a or b=0^n: all port operations coincide and preserve join. Connectivity then forces exactly the same Boolean n-input operation f at EVERY edge label. There is at least one AND and one OR gate, so f preserves both coordinatewise AND and OR.

A Boolean idempotent function f:{0,1}^n→{0,1} preserving both meet and join must be a projection. For singleton vectors e_j, idempotence f(0)=0 gives f(e_i)∧f(e_j)=f(e_i∧e_j)=0 for i!=j, hence at most one singleton has value one. Join preservation and f(1)=1 give f(1)=OR_j f(e_j), hence at least one. The unique singleton with value one determines f on every Boolean tuple by join preservation. This is the corresponding projection. This argument covers all arities, not only P7.

By the exact P0 definition from the parent proof, every actual edge label of this bank is projection-only. In particular P0 consists of all m edge labels, and any symmetric mixed tag certificate is impossible on the whole unconditioned system. On the other hand, pay/delete just the single OR gate. Every remaining AND factor is preserved by uniform AND3 on every actual shared label. This remains true for edge labels no longer constrained by any retained factor (they can choose that same tag). All original zero targets remain feasible.

For further clarity, each AND gate's P7 admissibility table consists precisely of the uniform A tag tuple and the three uniform projection tuples; each OR gate similarly uniform O or one uniform projection. This follows from the equal-local-operation argument and direct classification of meet/join homomorphisms among P7. For meet, f(1)=1 and monotonicity imply its ones form a principal filter, i.e. f is conjunction of some nonempty subset of input coordinates; within P7 these are only A and the projections. Or check M and X by concrete meet violations and O trivially by disjoint input ones. Join duality gives the OR case. Thus the projection-only propagation can also be read directly from the actual P7 relation bank, but the proof above is stronger across all arities.

## 2. Actual complete positive source and linear affine rank

Use exactly the prior nine-positive-logical-row private selector gadget for each four-tuple complete AND/OR graph: four selectors b_1,...,b_4, two selector complement bits u,u', and a private complement label for each of the three port bits. One shared forced-zero F from the three rows (P,F,G0),(P,F,H0),(P,G0,H0) ensures F=G0=H0=0,P=1 on every true Boolean exact word. The per-gate rows are:
- Selector one-hot: (b_1,b_2,u),(b_3,b_4,u'),(u,u',F).
- Port complements: (x_k,x'_k,F) for each of the three actual port labels.
- Readout row per port. If a port has ones in two allowed tuples, use its complement with the two corresponding selectors. If one one, use complement, sole selector and F. If three ones, use the port itself, sole zero-selector and F.

These are the same actual proper positive rows proved in the signed-gate comparator note. In AND/OR truth tables inputs each have two ones and output respectively one/three ones, so all rows are defined. Exact Boolean truth of these nine rows with F=0 is equivalent to the complete gate table, with private witnesses for each allowed tuple. Distinct private labels make every logical row proper and distinct. The total source has R=9t+3 logical rows. Its standard explicitly checked 21-fold degree-three occurrence-cloud compiler has N=21R=189t+63 physical rows/materials. Each gate owns the 189 rows corresponding to its nine logical rows under the partition of three payload plus both occurrence groups per logical row; the force motif owns 63 more rows. The physical graph is proper, square cubic and connected, and the all-zero shared ports have actual complete private witnesses and legal D=0. The equality-cloud construction was fully checked in the earlier signed-gate note. No growing-girth property asserted here.

We now prove rank is large for the actual affine normal chart, not only number of semantic labels. Over the reals OR over GF(2), impose the true necessary force pin F=G0=H0=0,P=1. At a gate, the nine logical affine equations with these fixed constants admit a solution for ANY assigned port values x,y,z in the field, with no Boolean restriction on the private variables in that algebraic solution.

For AND, order the four allowed tuple selectors by (000),(010),(100),(111). The port readout equations and sum b_l=1 are
x=b_3+b_4, y=b_2+b_4, z=b_4. Thus choose
\[
b_4=z,\quad b_3=x-z,\quad b_2=y-z,\quad b_1=1-x-y+z.
\]
For OR, order the four allowed tuples by (000),(011),(101),(111). The port readouts are x=b_3+b_4, y=b_2+b_4, z=b_2+b_3+b_4 (the output readout row actually uses z plus the unique zero-selector b_1). Hence choose
\[
b_4=x+y-z,\quad b_3=z-y,\quad b_2=z-x,\quad b_1=1-z.
\]
These identities hold in either field, including GF(2) with minus as plus. They verify affine surjectivity directly, with an integer unit determinant on the local four-selector system. In both gates the three port complements are 1−x_k, and u=1−b_1−b_2, u'=1−b_3−b_4, so u+u'=1 and every one of the nine actual logical equations holds. All private labels remain local. Consequently arbitrary independent choices of the m shared edge port values extend jointly to an affine solution of the complete logical source over either field, under the verified force pattern.

Repeat each logical value coherently on all its physical clone materials and choose the private cloud pair with sum one minus that value (e.g. choose one private value zero and the other the required sum). All original physical payload and cloud equations then hold over the same field. Thus the true physical affine equation chart projects surjectively onto all m selected representatives of the distinct shared edge labels. Equivalently the m actual homogeneous normal readouts of those labels are linearly independent on the actual kernel, both over the reals and GF(2), even after the indicated necessary force pins. This argument does not infer Boolean solvability for arbitrary port values from affine surjectivity; the exhibited logical assignment only needs to be affine for the rank claim.

In the canonical complete semantic bank, every shared edge label is in P0 from Section 1, so the rank of the span of their actual affine normals is
\[
k= m=3t/2=\Theta(N).
\]
Thus the mechanically acquired canonical pin-only P0 strong backdoor can have linear rank, even though removing/pay one actual semantic gate of owner cost 189 yields a full common mixed tag certificate with no projected labels left. Under retained canonical backfill, a true YES always supplies a retained solution, and only those paid gate owner rows may fail; actual legal output is checked. This example does not claim the P0 backdoor is uniquely minimum among all possible conditioning or decomposition mechanisms. It demonstrates precisely why the unconditioned canonical projection-only rank need not be small and why owner payment can dramatically change it.

# Scope

Any general algorithm relying solely on enumerating every phase of the initially acquired P0 normal span has no universal subpolynomial rank guarantee on these actual proper cubic YES sources. The exact owner payment comparator on the same declared complete semantic bank may be far smaller. The example does not constrain other native solvers (the all-zero logical target here is explicit), nor does it transfer the method lower bound to arbitrary high-girth raw inventories. It is a reason to investigate joint paid-and-projection acquisition, not a complexity lower bound for NP.
