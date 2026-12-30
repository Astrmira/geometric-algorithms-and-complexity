# Deterministic mixed STAR/TOP Jacobian rank via an expanded actual option matrix and quota-partition base matroid
2026-12-27 | B4 | Pure mathematics | Stronger deterministic replacement of the preceding mixed auxiliary-field PIT solver

The mixed STAR/TOP proof reduced actual constrained Jacobian rank to a matrix with independently chosen actual rows and columns and a FIXED ZERO block at their intersections. Its previous auxiliary-field PIT acquisition was valid but unnecessary. The exact maximum rank of these option choices is a deterministic weighted matroid intersection problem on an explicitly expanded actual matrix. This addendum removes the remaining randomized acquisition, without altering the original chart/anchor/carrier hypotheses.

## 1. Actual mixed option matrix and goals

Keep the actual independent width-one/two Jacobian blocks, the true rank-two options on all width-two blocks, the measured common STAR anchors or TOP carrier planes, and the finite actual option banks from the preceding theorem. Its actual rank reduction, which has separate mathematical proof and independently checked finite controls, gives
\[
 \operatorname{rank}J
 =\dim F+\operatorname{rank}\mathcal B-t,\qquad
 \mathcal B=\begin{pmatrix}L_T&V_R\\\Phi&0\end{pmatrix}.
\]
Here F is the true fixed span of anchors/contracted fixed planes; \(\bar Y=Y/F\); \(L_T:\bigoplus_{\rm TOP}U_i\to\bar Y\) is a fixed actual map; t is the number of genuine three-dimensional TOP carrier blocks. Every variable column of V_R is an independent actual representative option (of a STAR rank-two block or width-one block, projected modulo F). Every variable row of Phi is an independent actual annihilator covector option of a TOP rank-two block, with its actual carrier summand support. The bottom-right block is FIXED ZERO, so these row and column choices have disjoint variable dependence. Each actual whole option has its original matrix and actual control preimage saved.

The preceding low-weight banks (weight<=4 for the two-column rank-two constrained maximum, weight<=1 for single columns) are complete for exact maximizing actual rank among matrices with all two-column blocks rank two. This addendum only changes the rank-acquisition backend for the already verified mixed matrix problem. In square p=m this decides existence of a full-row-rank fiber under the actual decomposition/STAR/TOP conditions; general p>m may admit other fullrank matrices using rank-one block options.

## 2. Expand ALL actual row and column choices into a fixed matrix

Create one distinct labeled expanded row for each actual listed row option of Phi; each fixed top row of \(\mathcal B\) gives one expanded row rather than a choice. Group the expanded rows by their corresponding actual row in \(\mathcal B\), one group per original row. Similarly create one distinct expanded column per actual listed representative option of V_R; each fixed domain column of L_T gives one expanded column. Group the expanded columns by their corresponding actual original column. Distinct actual listed options remain distinct labeled rows or columns even if their vectors coincide.

Construct a SINGLE fixed binary matrix D between these expanded rows and columns, with entries by actual option values:
* fixed top row, fixed left column: the corresponding coefficient of the true L_T;
* fixed top row, representative option column: that actual projected representative's entry;
* TOP covector option row, fixed left column: that actual option covector's entry on the formal carrier domain;
* TOP option row, representative option column: zero.

This is well-defined independently of all OTHER choices because the bottom-right block is fixed zero. In particular we do not combine a row option and column option whose entries depend on each other or assume them separately feasible. Each complete choice of exactly one expanded row per group and exactly one expanded column per group gives literally the corresponding actual \(\mathcal B\) as a submatrix of D, up to a permutation. Conversely every such submatrix describes actual genuine complete option choices and combines their actual control preimages by the verified projector decomposition. The expanded dimensions are at most the total number of listed row and column options respectively, plus the fixed entries; the explicit matrix size is polynomial in their total actual option-bank size. All banks are polynomial in chart size under width<=2 as before.

Let the expanded row universe be R of size N_R and expanded column universe C of size N_C. Denote their partitions \(R=\bigsqcup_i R_i\), \(C=\bigsqcup_j C_j\); fixed original rows/columns are singleton groups. The maximum attainable rank of the true actual mixed matrix is exactly the largest size of a nonzero square minor D[R',C'] selecting at most one row of every R_i and at most one column of every C_j. Indeed every actual option selection yields its nonzero rank-sized minor. Conversely every such nonzero minor can be extended by choosing arbitrary actual options in the unused groups to form a full actual \(\mathcal B\); its rank is at least the minor size, since the chosen minor remains a submatrix. No dependence on chance or symbolic optimization remains in this equivalence.

## 3. Encode square minors as actual linear matroid bases

Use the fixed actual matrix
\[
 G=[\,I_{N_R}\mid D\,]
\]
over GF2, with labeled identity-column elements I_r (one per expanded row r) and labeled D-column elements d_c (one per expanded column option c). Its column matroid is linear of rank N_R because the identity columns form a basis.

For sets of expanded rows R' and columns C' with |R'|=|C'|, the ground set
\[
 B(R',C')=\{I_r:r\notin R'\}\ \cup\ \{d_c:c\in C'\}
\]
has size N_R and is a linear basis if and only if D[R',C'] is nonsingular. This is the elementary complementary identity-minor relation: quotient the span of the selected columns by the coordinate span of the selected identity columns, or expand the determinant on those identity columns, leaving precisely D[R',C']. No matter whether D has duplicate or zero columns, the linear matroid handles their dependence exactly.

The requirement at most one selected expanded row from each actual row-option group R_i becomes an identity-column quota: among identity columns for that group, KEEP at least |R_i|−1, at most |R_i|. The requirement at most one selected expanded D column from each actual col-option group C_j becomes lower 0, upper 1 on its D-column elements. These constraints describe a second explicit matroid's bases, as proved next. Different expanded elements representing a fixed singleton group are treated by the same formulas; for a singleton identity group the lower quota is zero, permitting that actual fixed row to be used or not used in the chosen minor, as it should.

## 4. Quota-partition base matroid: exact existence and independent oracle

Partition the ground I∪C into the identity-element groups corresponding to R_i and the D-element groups corresponding to C_j. For each group g give integer lower L_g and upper U_g quotas as just stated, with \(0\le L_g\le U_g\le|g|\). Define its proposed base family to be all sets B of total size N_R satisfying
\[
 L_g\le |B\cap g|\le U_g\quad\text{for every } g .
\]
The family is nonempty: keeping ALL identity columns and no D columns satisfies every quota and has exactly size N_R.

These sets are the bases of a genuine matroid, by the basis-exchange axiom. For B,B' two such bases and e∈B\B' in group g, if some f∈B'\B lies in g, replacing e by f preserves all group counts. If not, the B' elements of g are a proper subset of those of B (because e is absent), so \(|B\cap g|>|B'\cap g|\ge L_g\); removing e is allowed. Equal total cardinality implies some different group h with \(|B'\cap h|>|B\cap h|\). Then there is f∈(B'\B)∩h, and adding it is allowed since \(|B\cap h|<|B'\cap h|\le U_h\). This exchange preserves total cardinality and all quotas. Thus the nonempty equicardinal family is a matroid basis family.

There is an immediate polynomial independence oracle (extendability to one of these bases). For a candidate set S, put s_g=|S∩g|. It is independent precisely if
\[
 s_g\le U_g\ \forall g,\qquad
 \sum_g\max(L_g,s_g)\le N_R,
\]
together with the globally valid \(\sum_g U_g\ge N_R\). Necessity is obvious. For sufficiency enlarge S within each group to reach \(\max(L_g,s_g)\), which is at most U_g and the actual group size. Then fill more arbitrary unused elements in any groups with spare upper capacity until size N_R; total upper capacity suffices. This is an actual extension to a quota base. The rank is N_R. This simple two-sided quota oracle avoids any assumption that lower quotas belong to the ordinary upper-only partition independence system.

## 5. Deterministic weighted matroid intersection obtains the exact maximum mixed rank

We now have two explicit matroids on the same actual expanded ground: the linear column matroid of G with Gaussian independence oracle, and the quota-partition matroid of Section 4. Both have rank N_R and share a common basis (all identity). Every common basis has the form B(R',C') for omitted identities R' and selected D columns C', with |R'|=|C'| because total size is fixed. Its quotas enforce at most one chosen expanded row or column per original actual group. By Section 3 its selected square minor is nonzero.

Use standard deterministic polynomial-time weighted matroid intersection (Edmonds), maximizing the number of selected D-column elements among common bases (weights one on D, zero on identity). If the implementation optimizes over all common independent sets rather than expressly common bases, add a cardinality bonus N_R+1 to each element so a smaller set can never overtake a full basis; there is a common basis, and among full bases the bonus is fixed. The resulting true maximum weight common basis gives the largest rank-sized actual minor permitted by the option groups.

Decode omitted identity group members as the used expanded row options, selected D elements as the used expanded column options. Fill every unused actual row or column group by any genuine listed option. By Section 2 this produces a true complete mixed matrix \(\mathcal B\) of rank at least the chosen minor size; by maximality it is EXACTLY the optimal rank over actual option choices. Recover the associated whole original local matrices (STAR representatives, TOP covectors and singleton options all retained their original options), sum their actual stored variation-control preimages via the verified independent projector decomposition, and independently verify the acquired Jacobian and its true rank. The original constrained Jacobian rank is \(\dim F+\operatorname{rank}\mathcal B-t\). If it is full row rank on the actual profile, solve by Gaussian for the isotropic-fiber coordinates and verify the original physical backfill.

The per-instance work is polynomial in the total expanded actual option-bank size and chart dimensions, including exact rank verification on the fixed binary matrices and quota counts. There is no auxiliary extension-field evaluation, randomness, symbolic polynomial identity test, enumeration of all actual row/column option products, or generic rank promise. The previous PIT proof is independently valid, but this stronger deterministic expanded-matrix construction supersedes it for this exact structured case.

## Scope

This proves deterministic exact maximum rank for ANY explicit independently grouped row/column choice matrix that is represented by the fixed expanded-option table property of Section 2; in particular it applies to the mixed STAR/TOP augmented rank identity whose variable row/column intersection is fixed zero. It does not apply to arbitrary coupled matrix entries where choosing one row and one column has a higher-order dependence on other choices or where their whole local options cannot coexist. The source chart uses genuine independent projector blocks and complete finite actual option banks, as verified in the preceding theorem. The constrained maximum assumes every width-two block rank two. Actual source target feasibility in rank-deficient fibers, arbitrary raw-source semantic recognition, and any universal NP/QP/BPP claim remain separate. No new synthetic or raw experiment is used; this is a simpler exact combinatorial acquisition for the existing structured proofs and controls.

Independent root finite expanded-matrix check: 100 arbitrary fixed actual GF2 matrices of size 6 by 5, with row-option group sizes 2/3/1 and column-option group sizes 2/3. Compared all 3,600 actual complete option selections to exhaustive 3,974 feasible common bases of the linear and quota-base systems; maximum actual submatrix rank matched the largest selected nonidentity column count in every instance. Root archives the independent replay. This checks the exact combinatorial reduction on arbitrary fixed option matrices, not timing of a weighted matroid intersection implementation, semantic chart recognition or physical source rows.
