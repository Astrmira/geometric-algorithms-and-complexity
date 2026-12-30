# Exact minimum quadratic equation rank four for three independent three-bit blocks

This is an exact new finite-field continuation of the preceding scalar/F4 independent-block AMO rank and general quadratic Gauss divisibility theorems. The support is three GIVEN independent three-dimensional GF2 blocks, i.e. F8^3 with at most one nonzero block. No general unknown-block acquisition or higher-field extrapolation. Two predeclared complete finite construction-family tests are recorded, and a closed-form analytic construction attains the arbitrary quadratic lower bound. No physical raw stock.

## 1. Sharp rank lower

Identify K=GF(8) in a fixed GF2 basis, and consider S={vectors (A,B,C) with at most one nonzero field element}. This set has 1+3(8−1)=22 points and full affine hull of dimension nine (it contains zero and every bit unit). Hence independent quadratic polynomial equation count equals nonlinear coefficient rank for any defining bank: a combination whose quadratic parts cancel would be affine vanishing on the full affine hull, hence the identically zero polynomial.

By the previous general quadratic Gauss divisibility lemma, r quadratic equations on n free binary variables can have positive solution count C only with r≥ceil(n/2)−v2(C). Proof again: count is 2^(-r) times sum of the 2^r scalar quadratic Gauss sums; each nonzero Gauss sum has magnitude 2^(n−s) for even polar rank 2s≤n, so divisible by 2^ceil(n/2); exact division gives the inequality when the exponent is positive. Here n=9,C=22,v2(C)=1, so r≥5−1=4. This lower is for ALL exact scalar quadratic defining equations, not just the particular construction family.

## 2. Explicit sharp upper by a Frobenius twist and trace of inverse

Take K represented by GF(2)[alpha]/(alpha³+alpha+1), absolute trace Tr(x)=x+x²+x⁴∈GF2. Every nonzero field element satisfies x^7=1. Impose the three GF2 coordinate equations of the K-valued quadratic
```
Q(A,B,C)=(AB)²+(A+B) C=0
```
and one further scalar quadratic
```
p(A,B,C)=Tr(B C²)=0.
```
Both squaring maps are GF2-linear, and every multiplication here is a product of two actual linear maps on distinct input blocks. Hence these are exactly four scalar degree-at-most-two equations, with no cubic or hidden auxiliary variables.

If at most one of A,B,C is nonzero, all equations vanish. Exactly two nonzero are rejected by Q alone: for A,B nonzero,C=0, Q=(AB)² nonzero; for A,C nonzero,B=0 it is AC; for B,C nonzero,A=0 it is BC. If all three nonzero and A=B then Q=A⁴ nonzero. Remains A,B,C nonzero,A≠B. When Q=0 set t=A/B, so t∈K minus {0,1} and
```
C=(AB)²/(A+B)=t² B³/(t+1).
B C²=t⁴ B⁷/(t+1)²=t⁴/(t+1)².
```
Trace invariant under squaring, so
```
Tr(B C²)=Tr(t²/(t+1))=Tr(x+x^(-1)), x=t+1∈K minus {0,1}.
```
The second identity uses t²/(t+1)=(t+1)+1/(t+1) in characteristic two.

Now prove Tr(x+x^(-1))=1 for EVERY x∈K minus {0,1}. If a nonzero x has trace zero, division of x+x²+x⁴=0 by x gives x³+x+1=0. If its inverse also trace zero, multiplying the same relation for x^(-1) by x³ gives x³+x²+1=0. Subtract: x+x²=0, hence x=0 or1, impossible (Tr(1)=1 in degree three). Absolute trace is a nonzero linear functional on the three-dimensional binary field, so there are exactly three nonzero trace-zero elements and exactly three trace-one elements other than one. Inversion permutes the six nonidentity nonzero elements, and maps the three trace-zero ones to trace-one ones by the preceding contradiction; hence it bijects the two classes, and the trace XOR is one throughout. This proves p=1 on every allnonzero input accepted by Q, so the last equation rejects every such input.

Consequently the four equations define S EXACTLY. Combined with arbitrary-system rank lower four, the minimum nonlinear equation rank is exactly four. This is a genuine improvement over ordinary field-product-only compression rank2d=6 (previous restricted boundary) and over the simple five-equation mixed sector compression described below. It is not just a successful numerical search: the proof covers every field tuple algebraically. In a semantic row model whose support is verified to be the union of these supplied independent blocks, this is an exact target-safe rank-four bank. No claim arbitrary zero-risk rows acquire that block structure.

## 3. Full predeclared restricted-family construction tests, no input stock

Two finite abstract tests were predeclared, each exhaustive across its stated coefficient list. Both use representation F4=GF(2)[beta]/(beta²+beta+1) (integer polynomial encoding7), F8 as above (encoding11). The final explicit analytic witness above is independently verified at all512 F8 input triples, polynomial coefficient Gaussian rank4, support exactly22. Absolute trace/inverse pairs of nonidentity field elements checked in exact arithmetic (three inverse pairs of opposite trace).

**Sector compression test.** Split each three-bit block into two-bit F4 component A_i and one-bit scalar x_i. Exact F4 ternary AMO trace gate (two output bits) and scalar ternary AMO gate (one bit) enforce at most one active block in each sector, but the active sector categories could differ. For each of the 3^6=729 choices of six nonzero coefficients c_ij ∈F4*, i≠j, append two coordinates of H=sum_{i≠j} c_ij A_i x_j. Under sector conditions this is zero iff active sector categories agree or one sector absent: in any mismatch exactly one nonzero summand occurs. Therefore the combined five-bit bank is exact for each coefficient choice. If its image missed a nonzero five-bit syndrome, quotienting the output by that line would preserve the zero fiber with rank four. Tested all 729 choices and all 512 inputs (373248 checks); ALL images have size32, no nonzero syndrome missing for ANY choice. Exact restricted-family failure. This does not negate the explicit rank-four construction above or exclude other five-bit banks.

**First-three Frobenius pattern plus one cross-bilinear bit.** Predeclare all 3^6=729 patterns of exponents (r1,...,r6)∈{0,1,2}^6 and use
```
Q_r=A^(2^r1) B^(2^r2) + A^(2^r3) C^(2^r4)
                                      + B^(2^r5) C^(2^r6)
```
with all three coefficients fixed to field one, no multiplier search. All exactly-two nonzero inputs are rejected automatically by a single nonzero product. For each pattern exhaust all 7³=343 allnonzero triples and collect those with Q_r=0. A scalar quadratic equation valid on the three coordinate block axes has no constant, no linear terms and no within-one-block quadratic terms: restricting to each entire coordinate subspace forces those squarefree coefficients zero. Thus every possible further scalar equation in this family is a cross-bilinear form with 3·3·3=27 binary coefficients on products of bits from distinct blocks. To reject all bad triples solve the exact GF2 LINEAR system requiring its bit be one on each collected triple. Gaussian consistency is a COMPLETE test for an extra scalar equation for this fixed first-three field bank. Verify each found solution by checking all512 input triples.

All 729 patterns have exactly 42 bad triples (250047 allnonzero input tests overall). Joint results over all patterns:
* rank of linear coefficient system18: 108, all inconsistent;
* rank24: 378, all inconsistent;
* rank23: 243, ALL consistent, each yielding a verified four-equation exact AMO bank.
In particular the standard first-three field sum AB+AC+BC (all Frobenius exponents zero) has 42 bad triples, inconsistent extra-bit system rank18. The first successful fixed pattern in the listed base-three exponent index order is index4 with (1,1,0,0,0,0), exactly Q=(AB)²+(A+B)C. Its recovered extra scalar uses only BC coordinates and equals Tr(B C²) (verified directly in the field basis; analytic proof in §2). The frozen exact result contains records for ALL 729 coefficient assignments in the sector test and ALL 729 first-three Frobenius patterns, including every successful scalar coefficient mask and every inconsistent rank, plus independent explicit trace-pair and coefficient-rank check. No tuned raw stock, arbitrary higher-dimension claim, or generic complexity implication. The sharp rank4 conclusion follows from the explicit analytic construction and general lower, not from selecting a fortunate finite experiment.
