# Actual target menus: lex-leading polynomial supports give a complete prefix bound without quotient construction

NAV, with C7's earlier quadratic leading-pair/finite-quotient symbol antecedent credited. Frozen 2026-12-28. C7 confirms this exposed-prefix count method is distinct: pure lex order permits a singleton leading monomial even in an actual degree-two relation, and no whole quotient or extension solver is required. The underlying leading-monomial function-space argument is classical Gröbner/footprint algebra; the contribution is its actual prefix acquisition form and strict logical chart control. No claim of general Gröbner completeness, small bank, or NP inclusion.

## 1. Actual Boolean relation bank, lex order and exposure

Use a verified exact local Boolean parameter chart with \(k\) actual state bits \(x_1,\ldots,x_k\), and its actual designated truth conditions (e.g. that every required rational affine material readout is a Boolean bit). These conditions have known actual scopes and polynomial-time exact evaluation on fully specified inputs. An explicit bank \(\mathcal P\) of rational polynomial equations vanishing on every true local target is also given or acquired by verified local relations. All polynomials are multilinearized in the Boolean algebra \(x_j^2=x_j\); replacing a power by its squarefree version preserves every Boolean evaluation.

For example, every exact affine bit readout \(y(x)\) supplies \(y(y-1)=0\). For a small actual finite truth table, evaluate all monomials up to a chosen degree on its allowed patterns, and solve the rational homogeneous evaluation system to acquire all such vanishing polynomial coefficients. This is exact and polynomial in the explicit truth table and chosen monomial bank. Other valid relation consequences can be included with independently verified provenance. No arbitrary large-scope table or full ideal computation is assumed to be polynomial.

A monomial is denoted by its support \(S\subseteq[k]\), \(m_S=\prod_{j\in S}x_j\). Use pure lex order on the Boolean support indicators reading VARIABLE INDEX \(k,k-1,\ldots,1\) in this order, with 1 larger than 0. The leading monomial of a nonzero polynomial is its largest monomial in that order. This order does not prioritize total degree. If a leading support lies wholly in the prefix \(P_s=\{1,\ldots,s\}\), every term of the polynomial lies in \(P_s\): a term containing any later index would be larger by its highest such index.

One may row-reduce the explicit coefficient vectors of the polynomial relation bank in decreasing monomial order, normalize pivots, and use the resulting nonzero row basis. Each remains a true polynomial consequence. Only monomials actually in the explicit bank need be represented in this linear elimination, with polynomial exact rational bit complexity in its encoding size. No complete Gröbner basis is asserted or required. An actual nonzero constant relation immediately certifies no true menu. Otherwise form the hypergraph \(\mathcal H_{\rm lead}\) of the leading supports of the verified relation bank (or its row basis).

**Important distinction:** a leading support is not necessarily a truly forbidden Boolean projection scope. A singleton leader can be an actual variable expressed in earlier bits, and that variable can attain both values. We do NOT insert a false forbidden-pattern clause on the leading support. We insert the entire verified polynomial relation and use only the following evaluation-dimension proof to bound the prefix size.

## 2. Boolean lex reduction and the exact uniform prefix bound

Let \(\mathcal F_s\) be the assignments on the actual prefix \(P_s\) satisfying every original designated condition supported in that prefix, and every verified polynomial relation with leading support contained in that prefix. All such relations are fully exposed by Section 1. These retained assignments need not extend to a full true target; no SAT feasibility call is made.

Suppose a relation has normalized leading monomial \(m_S\):
\[
m_S+\sum_{R<_{\rm lex}S} a_Rm_R=0.
\]
It holds on the prefix family whenever \(S\subseteq P_s\), as all its terms are then in \(P_s\). Let \(T\subseteq P_s\) contain \(S\), and put \(U=T\setminus S\). Multiply the relation by \(m_U\) and reduce using Boolean squares. Its leading term becomes \(m_T\). For any trailing support \(R<_{\rm lex}S\), let \(j\) be the highest index where \(R,S\) differ. Then \(j\in S\setminus R\); it is not in \(U\) because \(U\cap S=\varnothing\). At every index above \(j\) the supports coincide, and taking their unions with the same \(U\) preserves that equality. At \(j\), \(R\cup U\) still lacks the bit and \(S\cup U=T\) has it. Thus
\[
R\cup U<_{\rm lex}T.
\]
This proves that replacing \(m_T\) by the trailing terms gives a strict lex decrease as functions on \(\mathcal F_s\), including after Boolean multilinearization; no trailing term becomes another leading term. Recursively, by induction over the finite lex order, every monomial restricted to \(\mathcal F_s\) lies in the span of the restrictions of monomials whose supports contain NO whole leading support of the exposed relation bank.

The space of rational-valued functions on the finite set \(\mathcal F_s\) has dimension \(|\mathcal F_s|\). It is spanned by restricted Boolean monomials: the usual delta indicator of each assignment is a product of factors \(x_j\) and \(1-x_j\), hence is a linear combination of squarefree monomials and evaluates to 1 on that assignment and 0 on all others. Therefore the preceding spanning proof gives
\[
|\mathcal F_s|
\le \#\{T\subseteq P_s:T\text{ contains none of the exposed leading supports}\}
\le I(\mathcal H_{\rm lead}),
\]
where \(I\) counts independent subsets (subsets containing no entire edge). The last inequality follows because any leading support contained in \(T\subseteq P_s\) is exposed, and leaving future indices absent does not create a new edge.

This is an elementary leading-monomial count upper bound on the actual evaluation-function dimension. It does not require computing a reduced algebra, a Gröbner-complete ideal, an exact quotient dimension, or a moment extension. Exponentially many conceptual product reductions occur only in the proof, not in the prefix algorithm.

Algorithm: start with the empty prefix if constant conditions pass. Extend each retained prefix by both values of the next bit and test every newly fully exposed original condition and listed polynomial relation. Induction proves that the resulting family is exactly \(\mathcal F_s\). At the final prefix all actual designated original conditions have been checked, and every added relation is necessary on their true menu; thus the final list is the COMPLETE exact local target menu. The number of attempted prefixes is at most \(2kI(\mathcal H_{\rm lead})\). Bit cost per test is polynomial in the explicit rational coefficient and monomial bank (Boolean evaluations are 0/1). Hence exact local menu acquisition costs \(I(\mathcal H_{\rm lead})\operatorname{poly}(\mathrm{input})\).

If the independence number of this leading support hypergraph is at most \(d\), the same count is bounded by \(\sum_{j=0}^d\binom{k}{j}\). As in the earlier support-VC theorem, its independent subsets can be enumerated under a cap by downward-closed search, or a bound \(d\) checked by every \((d+1)\)-subset. One can instead cap the actual truth-prefix lists directly. Failed caps give UNKNOWN, not a false NO. The difference from the actual forbidden-support VC argument is the evaluation-space dimension bound: it can exploit small leading monomials that are not actual forbidden projections. It is exact-target acquisition, not an all-near projection theorem.

## 3. Strict actual positive logical XOR-character chart with all pair projections full

Fix integer \(r\ge3\), \(k=2^r-1\). Index actual independent real-interface bits \(x_v\) by the nonzero vectors \(v\in\mathbb F_2^r\). Let the \(r\) coordinate unit vectors be the generator labels. For each other nonzero \(c\), take a decomposition \(c=a+b\) with \(a,b\) distinct earlier nonzero labels under an order that begins with the generators and then increases Hamming weight (e.g. take \(a\) to be a unit coordinate in \(c\), \(b=c+a\)). Use just one such triangular context for each nongenerator, so there are \(t=k-r\) contexts. The chosen context table is exactly
\[
x_c=x_a\oplus x_b.
\]
These are actual Boolean truth relations realized by the following positive logical exact-one rows, not merely an assumed parity chart.

Use common \(f\) and fresh force labels \(u,v,w,z\) with rows \((f,u,v),(u,v,w),(f,w,z)\). Exact Boolean feasibility forces \(f=w=0,z=1,u+v=1\); pin the necessary \(f=0\) and keep or choose the independent private force choice. For every interface label \(x_j\), introduce an actual complement \(\bar x_j\) and row \((x_j,\bar x_j,f)\). For an ordered context on \(a,b,c\) use four fresh private labels \(p_0,p_1,p_2,p_3\), and the four actual rows
\[
(p_0,p_1,x_a),\quad(p_2,p_3,\bar x_a),\quad
(p_1,p_3,\bar x_b),\quad(p_1,p_2,\bar x_c).
\]
All rows are different and proper, and the logical inventory is connected via the common \(f\) and complement rows. All actual force labels are fresh, separate from the interface indexing.

At \(f=0\) the exact real solution of these four rows in the private labels, for arbitrary actual real \(A=x_a,B=x_b,C=x_c\), is
\[
p_0=1-(A+B+C)/2,\quad
p_1=(-A+B+C)/2,\quad p_2=(A-B+C)/2,\quad
p_3=(A+B-C)/2.
\]
These formulas follow by solving the three pair sums and then \(p_0+p_1=1-A\); they are unique. For Boolean \(A,B,C\), all four are Boolean precisely for the four parity-even patterns \(000,011,101,110\); in each case exactly one private label is selected. For odd parity, the private labels have half-integral values and cannot all be Boolean. Thus the actual context truth table is exactly XOR with no dependence on other contexts, and actual Boolean witnesses are unique for its private labels conditional on its boundary.

The exact logical counts are
\[
V=2k+5+4t,\qquad R=k+3+4t.
\]
Over the reals each private context block has invertible four-by-four private matrix even before fixing \(f\), and the force/complement blocks have their stated private pivots. Hence the complete unpinned real homogeneous dimension is \(V-R=k+2\), projecting to arbitrary \(k\) interface reals together with \(f,u\).

Over GF(2) the force rows again leave \(f,u\) free and determine the others; the complement rows determine all complements. In each context, the last three private pair-sum equations have rank 2 on \(p_1,p_2,p_3\) and impose on their boundary the single affine relation \(x_a+x_b+x_c=f\), since the three complement RHS sum gives \(x_a+x_b+x_c+f\). Once that relation holds, those three labels leave exactly one private coordinate free, and the first row determines \(p_0\). Because the contexts define each new \(c\) from earlier labels, the \(t=k-r\) boundary relations are independent and leave the \(r\) original generator bits and \(f\) free. Including the force private bit and the \(t\) private context freedoms, the full GF(2) homogeneous dimension is \(r+2+t=k+2\), exactly the real dimension. This verifies the rank equality without assuming that the private real and parity charts themselves are identical.

The actual true projected menu at \(f=0\) therefore consists exactly of the linear characters
\[
x_v=\sum_{j=1}^r v_j g_j\pmod2,\qquad g\in\mathbb F_2^r.
\]
The triangular rows prove this by induction, and every such state has the exact positive private witnesses above. The menu has \(2^r=k+1\) distinct projected states. Every pair of distinct actual interface coordinates has all four Boolean patterns, because two distinct nonzero vectors over GF(2) are independent and the character parameter is uniform. Thus there is no true unary or binary forbidden projection on these actual coordinates.

The original affine readout truth hypergraph after choosing the private force choice contains only the three-element context supports (the four private labels per context have exactly those supports), besides nonrestricting basis/complement bits. The set of all nonzero vectors whose first coordinate is 1 has size \(2^{r-1}\) and contains no full XOR triple, because the sum of two such vectors has first coordinate 0. Hence the original support-count cap is at least \(2^{\,2^{r-1}}\). Even including all genuine one- and two-bit projected forbidden patterns creates no additional such edges, since the complete true menu has all of these projections. This is not a claim that arbitrary larger projected-scope or parity solvers fail.

## 4. Mechanically acquire the lex polynomial chart and escape that particular support count

For an actual verified XOR context, the degree-two Boolean polynomial
\[
x_c-x_a-x_b+2x_ax_b=0
\]
holds for every allowed pattern. This is verified from the four actual truth states, or acquired as part of the local small-table rational vanishing-polynomial bank of Section 1. In the triangular order its leading monomial is the singleton \(x_c\), despite the degree-two trailing term. Thus the leading support hypergraph has a singleton edge for every nongenerator. Its independent subsets lie within the \(r\) generators, so its count is at most \(2^r=k+1\). There is no actual singleton pin on \(x_c\): it varies with earlier bits. The certificate controls the prefix by algebraic reconstruction, not forbidden-value projection.

This order and bank can also be acquired from the actual verified context truth tables, without the hidden vector names or designated generators. Read their exact local GF(2) parity equations (test the local menu equals the parity relation). Solve the resulting actual binary linear system. Choose any free-coordinate basis of its homogeneous kernel; its rank \(r\) and the resulting actual coefficient vectors of all interface bits are read directly from Gaussian elimination. On the displayed family the projected relation system has dimension \(r\) and the actual coefficient vectors are exactly all \(2^r-1\) nonzero vectors, each once, up to the invertible choice of free-coordinate basis. Verify this property by direct dictionary comparison; no hidden label recovery is needed. One may then use the unit coefficient vectors as generators, and for each other actual vector use one unit vector plus its smaller-weight remainder, which are both in the actual dictionary. Their parity relation is a true consequence of the exact verified original table equations, checked by the actual GF(2) coefficient identities (including the constant, here zero).

This mechanically produces the same valid degree-two polynomial relations and an order of increasing coefficient Hamming weight. Alternatively a single polynomial expressing any bit as the parity of its \(r\) measured free bits can be explicitly expanded from \((1-\prod_j(1-2g_j))/2\) on the relevant subset. When \(r=\log_2(k+1)\), even this direct expansion has polynomial size. The quadratic dictionary method is smaller on this family. The original truth conditions and full actual private row backfill remain checked for every returned final state. This is not a new algorithm for parity-only systems (Gaussian elimination solves them); the strict point is separation of the leading-prefix certificate from ordinary small forbidden-projection/VC caps, on an actual positive logical chart.

For a genuine cubic realization, apply the prior verified ordinary 21-fold occurrence cloud compiler to this connected positive logical source: its actual size is \(N_0=21R\), its full real and GF(2) homogeneous dimensions both equal \(k+2+6R\) (the standard connected clone equality and one free private coordinate per group proof). The compiler is proper connected cubic, and every true logical word has an actual exact canonical private-pair backfill. The inherited deterministic exact-GF(2)-rank-preserving cyclic log-girth lift theorem applies to such a base. Because the base real and GF(2) dimensions agree, the real rank sandwich forces exact real repetition on an accepted exact-rank lift as well: repeated real directions already realize the full lifted GF(2) nullity upper bound. Thus the same exact logical chart and canonical witnesses persist under verified repeated cover/occurrence reconstruction, giving connected log-girth carriers with polynomial blowup by that prior theorem. No new raw lift is generated here. We do not assert automatic raw reconstruction for arbitrary matrices; the actual cover/type and logical chart must be retained or independently verified before the parser/backend is applied. The control is YES, not a high-girth NO or hardness claim.

## 5. Fixed exact logical replay and scope

The separate fixed symbolic script
B2-native-actual-lex-leading-polynomial-prefix-XOR-character-fixed-r3-r4-logical-rank-pair-projection-control-NAV-20261228.js
generates only the two small logical controls at \(r=3,4\) with the predetermined triangular contexts (largest unit coordinate plus remainder). It checks every displayed row proper/distinct, exact rational row rank by integer elimination, GF(2) rank, all \(2^k\) interface assignments, each true private backfill on every original logical row, all pair projections, and the sum-free coset property. Executed with results:

* \(r=3,k=7,t=4,V=35,R=26\), exact real and GF(2) ranks 26, true projected menu 8, all 21 pairs full, independent coset size 4.
* \(r=4,k=15,t=11,V=79,R=62\), exact real and GF(2) ranks 62, true projected menu 16, all 105 pairs full, independent coset size 8.

These are fixed logical arithmetic checks, not raw sampling, a cover experiment, or evidence of an asymptotic universal favorable chart. The general algorithm is conditional on a verified actual local chart and a measured small leading-support count. It yields an exact TARGET menu, without enumerating legal near perturbations of that menu (the previous all-near output-size obstruction therefore does not apply). Arbitrary actual high-girth B2 is not claimed to have a sufficiently strong polynomial bank or order, and NP subset BPTIME(n^{O(log n)})/NP subset BPP are not proved.
