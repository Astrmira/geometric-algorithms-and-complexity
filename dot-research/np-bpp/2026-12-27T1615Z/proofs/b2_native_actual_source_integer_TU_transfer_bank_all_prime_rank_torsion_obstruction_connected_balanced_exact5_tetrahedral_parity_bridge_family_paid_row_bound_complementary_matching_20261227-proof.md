# Exact torsion boundary for all integer TU transfer banks, and a complementary actual matching solver

2026-12-27 B4. Complement to the actual integer TU transfer-bank global Frobenius/high-moment near primal theorem and its two-sided factor-two supplement. This is a strict obstruction to their MEASURED TAIL CERTIFICATE, including arbitrary candidate selection and arbitrary moment cap, not an algorithm/lower bound, nor an actual minimal-defect obstruction. A growing connected balanced exact-five YES family admits an easy different raw-only solver. No native highgirth statement is made here, and the proper source includes repeated unsigned supports with distinct physical signed clauses, permissible for the actual exact-five source. No ETH claim.

## 1. Universal rank boundary from the actual integer image

Let D be any actual signed incidence m-by-n integer matrix, and B any independent TU integer row transfer bank with true integer preimages D Z=B. If B has rank r over Q, it has an r-by-r minor of determinant +/-1. Thus for EVERY prime p the reduced B has rank exactly r over GF(p). Reduction of the actual equality gives

    r <= rank_GF(p) D    for every prime p.

No real-span-only transfer is admissible. In particular if an actual SNF has nonzero invariant factors divisible by some p, full-rank capture is impossible. Conversely if any full-span TU bank with integer preimages exists, the actual image Lambda=D Z^n is saturated: every integer vector in its real span can be expanded integrally in the bank using its unimodular row minor. Saturation alone does not imply existence of a full TU bank (the unscaled count coordinates matter).

For any orthogonal Q complementary to the actual real span of B, the measured residual energy ||QD||_F^2 is at least the sum of the smallest rank(D)-r nonzero squared singular values of D, by the variational trace bound (or spectral decomposition into the eigenvectors of DD^T and the fact that the capture projector has rank r). Consequently torsion rank deficits and actual spectral lower bounds obstruct the tail certificate regardless of the transfer support cap or acquisition method. This lower bound is on the numerical sufficient-bound expression used by the theorem, not on the actual returned word's defect.

## 2. Actual connected balanced exact-five source with a macroscopic torsion rank gap

Take M>=3, with indices modulo M. Actual variables are a_i,b_i,c_i for i=0,...,M-1. For each group i use the following four distinct proper signed original clauses:

    (a_i, b_i, c_i),
    (a_i, not b_i, not c_i),
    (not a_i, b_i, not c_i),
    (not a_i, not b_i, c_i).

For every i also add the bridge clause

    (not a_i, not b_(i+1), not c_(i+2)).

All are proper (three distinct variables). Each of the four group clauses uses its group's three variables but has a different sign pattern; no two signed physical clauses coincide. A bridge row has three different group IDs, is distinct from every group row and every other bridge row. Each variable occurs exactly four times in its group (two positive and two negative) and once in a bridge (negative). The actual source is balanced exact-five, all variables with two positive/three negative occurrences. It has n=3M, m=5M. Its actual incidence is connected: each group is connected internally, and bridge i joins groups i, i+1, i+2 along a cycle. This is not a high source girth family since its four signed clauses repeat the unsigned triple.

The four group clauses are satisfied exactly when the three variable bits have odd parity. Indeed the four forbidden bit words are 000, 011, 101, 110 respectively. Selecting a_i=1 and b_i=c_i=0 in each group gives one true variable per group and a single true variable per bridge; every bridge has two true negative literals. Thus the actual source is YES with h=0. Its majority word is all zero, with exactly M bad group rows (the all-positive ones), but the certificate obstruction below is independent of a reference choice.

Compute actual real and GF2 ranks. For each group the four actual sign vectors are the rows of the 4-by-3 matrix

    [ 1  1  1]
    [ 1 -1 -1]
    [-1  1 -1]
    [-1 -1  1].

The three columns are orthogonal of squared length 4. Therefore the group rows contribute 4I_(3M) to D^T D. Every actual variable occurs in exactly one bridge and bridge supports partition the 3M variables, each on three coordinates. The bridge row outer products give M disjoint rank-one matrices of sole eigenvalue 3. Hence D^T D has eigenvalues 7 (multiplicity M) and 4 (multiplicity 2M); in particular rank_Q D=3M and ||D||_op^2=7.

Over GF2 the four group rows reduce to the same all-one triple. Remove duplicate row copies for computing rank, leaving one row per group and one per bridge. Regarding group and bridge IDs as the bipartition of a graph and each actual variable as the edge connecting its unique group and bridge, this reduced matrix is ordinary GF2 vertex-edge incidence. The graph is connected cubic bipartite (for M>=3, each bridge joins the three distinct groups, each group contributes one variable to each of its three incident bridges). Its row rank over GF2 is exactly 2M-1: every column has two ones, and a vector in the left kernel must have equal values at both endpoints of each edge, so the only left kernel is the constants. Thus the actual GF2 rank deficit is M+1 relative to the real column rank. Equivalently M+1 nonzero Smith invariants are even, as is seen by reducing SNF modulo two.

## 3. A macroscopic lower boundary on the sufficient bound, even for unbounded bank search and all moment caps

Every verified TU transfer bank B has rank at most 2M-1 by §1. With Q orthogonal to its real span, the spectral inequality gives

    ||QD||_F^2 >= 4(3M-r) >= 4(M+1).

Therefore the two-sided Frobenius-tail certificate h<=||QD||_F^2/16 can never certify a bound smaller than (M+1)/4, i.e. a fraction asymptotically 1/20 of the physical m=5M clauses on this family. This is true even if the transfer pool includes ALL integer lattice members and bank selection is optimal.

The higher-moment certificate also has a positive extensive lower boundary, not merely failure of the quadratic special case. Let S_j=||(QD)_{j,:}||_2^2. Since ||D||_op^2=7 and Q is a projection, every S_j<=7. Their sum is at least (4/5)m. If L is the number of rows with S_j>=2/5, then

    (4/5)m <= sum S_j <= 7L+(2/5)(m-L),

so L>=2m/33. For each of these actual rows, and every p>=1, consider an auxiliary real centered Gaussian Z of variance S_j/4 >= 1/10, solely for an analytic lower on the numerical moment expression. The scalar inequality of the earlier theorem is pointwise:

    (|Z|-1/2)_+ <= c_(2p) Z^(2p).

The Gaussian even moment is exactly (2p-1)!! (S_j/4)^p. Therefore every candidate half-moment term
(1/2)c_(2p)(2p-1)!!(S_j/4)^p is at least (1/2) E[(|Z|-1/2)_+], uniformly in p. This is in particular at least (1/4) P(|Z|>=1). For standard Gaussian G, P(|Z|>=1)>=P(|G|>=sqrt(10))>=2 phi(sqrt(10)+1), integrating over the interval of length one above sqrt(10), where phi(t)=(2pi)^(-1/2) exp(-t^2/2). Thus the row contribution at every p is at least phi(sqrt(10)+1)/2, and even the sum of the infima over arbitrary p is at least

    m phi(sqrt(10)+1)/33 > 0.

This proves an actual fixed positive per-row lower boundary on the SUFFICIENT higher-moment expression. It does not prove the corresponding rounding cannot give h=0. Indeed a particular bank/reference/optimization may still return exact by luck or structure. The true source optimum is zero, as verified.

## 4. Row-paid preprocessing alone does not remove the obstruction cheaply

Suppose one deletes any q physical clause IDs while retaining the original material variables and considers the new actual signed incidence D'. Its GF2 rank is still <=2M-1. Write D'^T D'=D^T D-E^T E, where E consists of precisely the q deleted actual rows. Since rank E<=q, on the subspace ker E of dimension at least 3M-q the quadratic form D'^T D' is at least 4||u||^2. By the eigenvalue min-max principle, D' has at least (3M-q)_+ squared singular values >=4. For any remaining actual TU transfer bank B', r'<=2M-1. Thus its Frobenius residual satisfies

    ||Q'D'||_F^2 >= 4(M+1-q)_+.

The straightforward certified total physical paid-near expression q+||Q'D'||_F^2/16 is therefore at least (M+1)/4 for all q: if q<=M+1, it is at least q+(M+1-q)/4; otherwise it is at least q. This is not a lower bound on the actual best paid-backfill loss.

Likewise the uniform higher-moment certificate cannot evade a positive linear boundary by a sublinear paid row budget. For q<=M/2, the surviving m'=5M-q rows have total S'_j>=2M, hence average at least 2/5, and each remains <=7. At least (1/5)/(7-1/5)=1/34 fraction of surviving rows have S'_j>=1/5. The same Gaussian bound with variance at least 1/20 gives a fixed positive contribution per such row, independently of the cap. For q>M/2 the paid term alone is linear. This is a limitation of the paid-row tail certificate with the original variable coordinates and no further nonlinear preprocessing. It does not constrain a different solver or degree-reducing rechart.

## 5. Complementary raw-only exact solution, not a hardness construction

The same stock illustrates why failure of this transfer-bank certificate should trigger a complementary structural route, not be called a complexity lower bound. From actual signed clauses alone, group rows by unordered three-variable support. Here every size-four group has exactly the four sign patterns written above (verify directly), hence imposes odd parity. These group supports partition the actual variables. The remaining bridge rows are all negative and likewise partition the variables. Construct the actual group/bridge bipartite graph with each material variable its corresponding edge; verify cubicity. It has a perfect matching by Hall (three times |X| incident edges from any left subset X, each right neighbor accepts at most three). Polynomial bipartite matching finds such a set. Select exactly the matched material labels, with all other bits zero. Every group then has exactly one selected variable, hence odd parity satisfying all four actual clauses; every bridge has exactly one selected variable and two true negative literals. Direct physical check returns h=0. No hidden source labels, target assignment, or small total rank is required. This also works for any connected or disconnected actual cubic bipartite group/bridge graph with these verified local clause types.

Thus a macroscopic actual torsion gap, even under all integer TU banks and all moment caps, needs no hard residual. The remaining challenge is to mechanically detect and solve more general residuals, or construct high-quality transfer banks where the rank/energy permits, not infer NP consequences from this certificate boundary.
