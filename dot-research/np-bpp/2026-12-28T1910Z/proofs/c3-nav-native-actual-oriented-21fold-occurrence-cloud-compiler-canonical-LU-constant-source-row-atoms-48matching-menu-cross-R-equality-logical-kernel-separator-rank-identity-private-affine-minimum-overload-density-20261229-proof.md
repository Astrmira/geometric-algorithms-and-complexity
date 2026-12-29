# Oriented 21-fold occurrence compiler: universal source-row LU atoms, exact cross-R law and logical kernel interface

**Date:** 2026-12-29. **Scope:** the ordinary positive exact-one occurrence-compiler reduction family, before girth amplification. This is a permitted wiring of the known 21-fold physical equality-cloud compiler. It provides a canonical constant-size atom chart for *every* logical source row and identifies its remaining global interface rank exactly with the logical binary kernel separator rank. It does not solve arbitrary logical exact-one CSPs, prove a universal interaction rank, or assert small charts after arbitrary high-girth lifts. This orientation and its source-row product law were independently observed by NAV in cyclically equivalent color coordinates; co-credit.

## 1. Literal oriented occurrence wiring

Take \(M\) logical rows, each with three **occurrences** of positive Boolean variables, allowing several occurrences of the same variable in a row. Logical variables with degree zero can be discarded. For every variable \(v\) of occurrence count \(d\ge1\), index its occurrences by \(j\in\mathbb Z/d\) and let \(\sigma(j)=j+1\bmod d\). All constructions below distinguish occurrences and material IDs even if the logical variable or row is repeated.

For each occurrence create three clone material IDs \(x_{v,j,r}\), \(r=0,1,2\). For each logical row \(a\), create three payload rows \(P_{a,r}\), each using the clone with replica index \(r\) of each of its three occurrences.

For each variable make \(d\) left and \(d\) right cloud groups, indexed by \(k\in\mathbb Z/d\). Each group has its own two private material IDs \(p,q\), and three original physical rows, one for each attached clone and that pair \(p,q\). Attach the clone \(x_{j,r}\) to left group \(\alpha_r(j)\) and right group \(\beta_r(j)\), using the fixed permutations

\[
 \alpha_0=\operatorname{id},\quad\beta_0=\sigma;\qquad
 \alpha_1=\beta_1=\operatorname{id};\qquad
 \alpha_2=\sigma,\quad\beta_2=\operatorname{id}.
\tag{1}
\]

Equivalently left group \(k\) sees clone occurrence indices \(k,k,\sigma^{-1}(k)\) in replicas 0,1,2, and right group \(k\) sees \(\sigma^{-1}(k),k,k\). This is a permitted wiring of the cubic group multigraph: each clone attends one payload, one left group row and one right group row; each of the two group-private materials attends all three rows of that group. For each variable, the left/right group graph has the three perfect matchings induced by id, \(\sigma\), and \(\sigma^{-1}\), so it is connected (id connects matching left/right indices and the full cycle \(\sigma\) connects all indices). The case \(d=1\) is the trivial one-pair graph with three distinct clone occurrences, still valid.

The original compiler exact equality is preserved: within a group all three attached clone bits must equal under exact-one, because the same private sum appears in their three rows. Connectivity of the group graph forces all clones of a logical variable equal. Conversely any logical Boolean assignment can be realized consistently in the clone bits; for each variable/group, if its clone value is one the private pair is \(00\), and if zero choose one of the two privates. The payload rows are then exact-one iff the logical source rows are. Thus this orientation does not alter the logical exact-one semantics or the 21-fold physical row count.

There are \(3M\) occurrences. Hence there are \(9M\) clone materials, \(6M\) groups, \(12M\) private materials and **\(N=21M\)** physical material IDs. There are \(3M\) payload rows and \(18M\) group rows, again \(21M\) rows. Each row contains three distinct material IDs, each material has degree three, and the row scopes are distinct (different groups have their own private pair, while payload scopes have only occurrence clones). This is proper in that sense; the grouped private-pair construction has short incidence cycles and is not asserted to be linear/high-girth before lifting. A connected logical occurrence incidence gives a connected physical incidence via the connected variable clouds and the payload rows.

Give each physical row one of three colors modulo 3:
* payload row \(P_{a,r}\) has color \(r\);
* a left group row with replica-\(r\) clone has color \(r+1\);
* a right group row with replica-\(r\) clone has color \(r-1\).

Every clone has one owner of each color, and each private pair also appears in one row of every color. Thus the row colors are three mechanically supplied exact dual row covers, of \(7M\) rows each. In this note use color 0 for L, color 2 for U, and color 1 for R (these are row classes; the cloud group names left and right are separate).

## 2. Universal canonical LU atoms: one constant-size chart per logical row

Consider the actual L/U graph whose edges are material IDs. Fix one logical occurrence \(j\) in logical row \(a\), and put \(k=\sigma(j)\). Under (1) its L/U path is:

1. replica-0 clone \(x_{j,0}\) joins payload \(P_{a,0}\) to right group \(k\)'s replica-0 row (colors 0,2).
2. The two right-group private materials are parallel edges connecting that right-group row to its replica-1 row (colors 2,0).
3. Replica-1 clone \(x_{k,1}\) joins the latter to left group \(k\)'s replica-1 row (colors 0,2). Its payload row has omitted color 1.
4. The left-group private pair joins that row to its replica-2 row (colors 2,0).
5. Replica-2 clone \(x_{j,2}\) joins the latter to payload \(P_{a,2}\) (colors 0,2).

The path has seven actual material IDs, counting the two parallel private pairs, and four internal physical rows. Distinct occurrence paths share only their source-row payload endpoints when their occurrences are in the same logical row; all groups and the middle replica-1 clone are allocated bijectively by \(j\mapsto k=\sigma(j)\). Thus every selected-color physical row and material belongs to one of the described paths, with no unknown extra connection.

The canonical LU component algorithm therefore recovers **exactly one atom per original logical row**: three such paths joining the same two payload endpoints. Each atom has 21 material IDs, 14 L/U row vertices and is connected cubic bipartite (with the allowed parallel private edges). This is true for arbitrary original source incidence, including repeated variables in a row. Its binary L/U parity kernel dimension is \(21-(14-1)=8\), because the left kernel of a connected binary edge-vertex incidence consists of constants.

Its full L/U-odd chart can also be read directly. In each path the two selected rows of each group have odd parity, so their two attached clone bits agree over \(\mathbb F_2\); along the path all three clones have a common binary **occurrence selector bit** \(z_j\). Each of its two private pairs has parity \(1+z_j\), so one private bit of each pair can be chosen freely. The L/U payload rows say the three occurrence selector bits of this source row have odd sum. Thus the atom chart consists of two independent selector phase bits and six independent private bits, dimension eight.

If the atom is required to be an L/U perfect matching, its payload selector sum is exactly one, and each selected occurrence's two private pairs are forced \(00\); the two unselected occurrences have two independent private choices in each of their two pairs. The local menu has exactly

\[
 3\cdot2^4=48
\]

perfect matchings, namely three possible selected occurrence modes with sixteen private fillings per mode. This is universal local chart/menu acquisition on the oriented short-girth compiler, not an assumption of a favorable source presentation.

## 3. Exact global cross-R parity factor law, including nonmatching raw odd modes

The omitted R rows are the replica-1 original payloads and one row from each group. For an occurrence \(j\), the right group \(k=\sigma(j)\) has its omitted row with clone \(x_{k,2}\); the left group \(k\)'s omitted row contains \(x_{k,0}\). Their private pairs belong to the atom for occurrence \(j\), and each has XOR \(1+z_j\). The other clone belongs to occurrence \(k\) and has bit \(z_k\). Thus the odd parity constraint on either omitted group row is exactly

\[
 z_{\sigma(j)}=z_j .
\tag{2}
\]

There are two such constraints per occurrence, copies of the same equality. This identity holds on the **entire local L/U-odd charts**, including count-three local rows, not just their perfect matchings. Every private-pair orientation direction cancels from the omitted group parity.

An omitted source payload \(P_{a,1}\) contains replica-1 clones for occurrences \(j\) of that logical row, each belonging to the predecessor-path atom \(\sigma^{-1}(j)\) of its variable. Its odd parity test is \(\sum_{j\in a}z_{\sigma^{-1}(j)}=1\). Once (2) holds on each variable cycle, this is precisely the local odd payload test \(\sum_{j\in a}z_j=1\). Hence these omitted payload parity equations are redundant under local odd charts plus (2).

Consequently the full physical binary odd chart is *exactly* the product of the logical odd assignment chart and the \(6M\) free private orientations. Let \(B\) be the logical source row-variable incidence matrix over \(\mathbb F_2\), counting repeated occurrences modulo two, and let \(d_{\rm src}=\dim\ker B\). All-one logical assignment is odd since each row has three occurrences. Then

\[
 \boxed{d_{\rm physical}=d_{\rm src}+6M.}
\tag{3}
\]

There is no claim that arbitrary logical constraints became easy. The remaining global coupling (2) is precisely what enforces a shared Boolean assignment across all occurrences of each variable.

## 4. Exact original raw overload, private-mode removal and density

Use original L color 0 for the raw odd overload objective. For a logical odd assignment \(z\), the original color-0 payload is count three exactly for a logical row with all three selector occurrences one. Denote their number by \(q(z)\).

At each occurrence path, one right selected group row and one left selected group row are color 0. Each has clone bit \(z_j\) and its own private pair \(p,q\) with parity \(1+z_j\). If \(z_j=0\), this private pair is odd and its group row counts exactly one. If \(z_j=1\), the private pair is either \(00\) or \(11\); the color-0 row is count three exactly when its designated free private bit \(p=1\). Therefore the **literal original L overload** of a full odd physical word is

\[
 a_{\rm phys}=q(z)+\sum_{\text{logical occurrences }j}
 z_j\bigl(p_{L,j}+p_{R,j}\bigr)
\tag{4}
\]

as ordinary integer arithmetic. There is one left and one right designated pair for each path; their exact labels are determined by (1). Choosing \(p=0\) for every pair, with the other bit \(1+z_j\), is an explicit affine canonical filling for any logical odd assignment. More generally every unselected occurrence with \(z_j=0\) can choose either orientation independently in each of its two private pairs at no cost.

Thus the exact minimum original raw L overload equals the minimum logical count-three penalty among odd logical assignments:

\[
 \min a_{\rm phys}=\min_{Bz=1}q(z)=q_*.
\]

This is an exact original-weight objective reduction, not an assertion that a legal trimmed word must have this much defect. The earlier physical trim gives an upper bound \(D\le4a_{\rm phys}\).

For each logical minimizer, its number of selected occurrence bits is \(M+2q_*\) by odd payload counts. Hence \(2M-2q_*\) occurrences are unselected, with two independent free minimum-cost private orientations each, and selected groups must have private pair \(00\) for minimum cost. The number of physical raw-odd minimizers is therefore

\[
 \#\{\text{logical odd minimizers}\}\cdot 2^{4(M-q_*)}.
\]

In particular, if the source has \(t\) exact positive onehot assignments, there are exactly \(t\,2^{4M}\) exact physical targets. By (3), their density in the total uniform raw odd chart is at most

\[
 \frac{t\,2^{4M}}{2^{d_{\rm src}+6M}}\le 2^{-2M},
\]

even if every logical odd assignment is exact. This artificial private-mode factor is removed by canonical private minimization or by restricting to the actual LU perfect matching product menu. In that product menu there are \(48^M=3^M16^M\) possibilities, and the exact target density is \(t/3^M\) (uniform local matching gives uniform occurrence selector among the three). The logical selector compatibility and exact logical assignments remain the real unresolved difficulty. No universal large target basin follows.

## 5. Exact interface-rank reduction to the logical source code

The preceding canonical LU decomposition defines one atom per source row and the actual cross-R parity maps between their local charts. Include any R row whose material IDs all belong to one atom as an internal local constraint, as in the prior atom DP. Let \(V_a\) be the binary variation image from atom \(a\)'s local chart into the remaining cross-R parity coordinates. The affine offset is computed from any local odd bases (all-one gives offset zero). The contributions of all private-orientation directions cancel from every cross R row, by Section 3. Thus \(V_a\) is the image of at most the two local homogeneous occurrence-selector degrees of freedom (possibly fewer after local internal R constraints). In particular \(\dim V_a\le2\) for every source row, mechanically.

For a set \(S\) of source rows (atoms), write \(V_S=\sum_{a\in S}V_a\) and
\[
 \lambda(S)=\dim(V_S\cap V_{\bar S}).
\]
Let \(\partial S\) be the logical variables with at least one occurrence on each side of the source row partition. Let \(K_{\rm src}=\ker_{\mathbb F_2} B\) be the homogeneous logical row kernel. Then
\[
 \boxed{\lambda(S)=\dim_{\mathbb F_2} \pi_{\partial S}(K_{\rm src}).}
\tag{5}
\]

Here is an exact proof, including possible repeated logical variables and internal omitted rows. Ignore the independent private directions, which vanish identically in the cross-R maps. Let \(D_a\) denote the remaining individual atom cross-R variation map on its local selector direction subspace \(T_a\) (the homogeneous local odd payload parity and internal R constraints, if any). Let \(D\) be the sum map on \(\bigoplus_a T_a\). By Section 3 its full kernel is precisely the logical homogeneous kernel with each variable copied to its occurrences. In fact its global equations are logically homogeneous row parity and all occurrence equality constraints. A logical homogeneous vector induces a valid local selector vector in every atom, including its internal R constraints. Conversely the equality-cycle equations identify all occurrences of each variable.

For \(v\in\ker D\), split \(v=v_S+v_{\bar S}\) by atoms. Its two contribution images agree. Thus \(v\mapsto D(v_S)\) is a linear map onto \(V_S\cap V_{\bar S}\): any common contribution has a local preimage on both sides, whose sum belongs to the full kernel. The map kernel is exactly the direct sum of global homogeneous solutions supported on source occurrences confined wholly to one side or the other. Under the logical identification, those subspaces consist of homogeneous assignments zero on all variables having an occurrence outside the respective side.

Their direct sum equals \(\ker(\pi_{\partial S}|_{K_{\rm src}})\). Indeed a logical homogeneous solution zero on every shared variable splits into its values on variables confined to either side; each logical row lies entirely on one side and its other shared variables are zero, so these two parts separately satisfy every homogeneous source row. Conversely each such confined part is zero on the shared variables. Rank-nullity gives (5).

This formula identifies the exact physical atom-interface rank **with the rank of the original logical homogeneous-kernel projection on the source separator**, not with an artificially inflated private-mode count or the number of physical variables in the clouds. If a source family has this measured branchwidth polylogarithmic, the prior branchwidth plus cross-R min/count DP gives a deterministic quasipolynomial completion (or polynomial on appropriately smaller width); the local atom dimension is universally bounded here. But arbitrary source row systems still have arbitrary global incidence and kernel separator geometry, and no universal small width is asserted or obtained by the wiring itself.

## 6. Lift scope and fixed exact replay

The base is short-girth; the private pairs in LU paths in particular yield parallel edges in their L/U subgraph. Any typed cover respecting these physical edge incidences and dual row colors keeps a lifted LU component over a single **base** LU atom: no new edge can cross different base atoms. However a lifted LU component may contain many copies of its base atom, potentially of size proportional to the sheet count, and its raw LU cycle dimension is no longer universally eight. In a genuinely growing-girth lift a constant-size cubic LU atom cannot persist (Moore counting). No assertion is made that the local 48-mode chart or equation (5) survives an arbitrary typed random lift on unrestricted lifted configurations. Exact rank-repeat lifts preserve the original full odd words only as previously proved; this is a different statement from preserving local LU menus or gap. 

The independent finite replay explicitly constructs oriented physical incidence for five small logical sources: one row, two shared-variable rows, a three-row path, a repeated-variable source with two rows, and the contradictory positive exact-one row \((a,a,a)\). It does not assume distinct logical variable names within a row. It verifies all physical row IDs, three dual owner colors, canonical LU connected atom labels, raw kernel dimension, local exact matching menu, every atom cut rank versus the independently computed logical shared-variable kernel projection, and actual sample cost (4). In the small full charts it independently enumerates all actual original raw odd words to verify the minimum and its multiplicity.

The replay yields:

* 5 actual compiler instances of sizes 21,42,63,42,21, respectively;
* 9 local atoms, every one exactly 21 materials / 14 L/U rows and d=8, all 2,304 local odd modes inspected, exactly 48 LU perfect matchings in each;
* 33 logical odd assignments and 264 actual private-filling cost checks, plus all 20 source-row subset interface-rank identities, all passed;
* direct independent enumeration of 49,472 actual full odd material words in the small cases, with exact minimum/multiplicity agreement. The four YES examples have exact physical target counts 48,1280,32768,256; the size-63 count is justified by the exact verified formula without exhaustive original-word enumeration. The final contradictory one-variable example has \(q_*=1\), unique raw-odd minimizer and no exact target. These are exact claims, not a fixed-gap NO conclusion.

The mechanical LU atoms and local exact charts are therefore available uniformly for the entire oriented base compiler family. The unresolved universal step has moved to the original logical kernel separator/coupling or logical onehot selector problem, not disappeared. This is the purpose of the bridge and its honest boundary.
