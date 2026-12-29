# Roster-46 rigidity under arbitrary Latin relabeling and a robust linear-family upper bound

This strengthens the existing free-location lower certificate of 46 of 49 requests in the seven-label three-column problem. It concerns **only those fixed 21 sites and a certified small perturbation neighborhood**. It does not settle the free-location optimum (46–49).

The source positive certificate is from the repository's frozen revision bdcb7db20ae98fe25def9969ead6121b6e23984e866afcc2aad415e93ca4f60f, path experiments/frontier_followup/c7-p7-full-layout-46-coplanar-direction-obstruction/cert.txt. It is included unchanged as positive.txt. The new independent negative certificates and cross-column-pair cover are in negative.json.

**Theorem.** At the known 46-trace 21-site layout, and after any independent coordinate displacements of absolute value at most \(10^{-10}\), every linear family of open-ball traces meeting each of its fixed three seven-point classes exactly once has at most 46 members. Here linear means no pair of sites occurs in two triples. Thus even assigning middle labels by an arbitrary Latin square (not necessarily cyclic) cannot achieve 47 on this layout or its certified neighborhood.

Moreover among the cyclic Latin-square relabelings of these three fixed classes, up to the standard global affine reparameterization of the row and column indices with the induced symbol reparameterization, the original labeling is the **unique** assignment attaining 46. The same uniqueness holds in the stated neighborhood.

## 1. Exact negative certificates for the 343 possible transversal triples

Index the three physical classes A_i,B_j,C_k, i,j,k=0,…,6. A chosen triple T is an open-ball trace only if every site a in T is strictly nearer the center c than every b outside T. Writing the physical coordinates as integer vectors P_u/D, each comparison is
\[
  2c\cdot (P_a-P_b)/D+
        (\|P_b\|^2-\|P_a\|^2)/D^2>0 .
\]
The included certificate gives, for each of 208 different transversal triples, four pairs (a,b) and positive **integer** weights w_{ab} satisfying
\[
 \sum w_{ab}(P_a-P_b)=0,\qquad
 \sum w_{ab}(\|P_b\|^2-\|P_a\|^2)<0 .
\]
Consequently those triples are impossible for ordinary open balls. Each certificate's four support differences are affinely independent, as verified by a nonzero integer determinant. The finite search initially used floating point linear programming to find the support, but then reconstructed the exact rational solution, cleared denominators and checked the actual integer inequalities. The proof requires only the exact weights, not any numerical LP conclusion.

For the upper bound we may conservatively treat all 135 remaining triples as eligible, without needing to certify a ball witness for each. The replay checks that each forbidden triple is distinct, all sign weights are positive and valid, all support determinants are nonzero, both sums have their claimed exact values, and the remaining inventory is exactly the complement.

## 2. Cross-pair cover of size forty-six

A cross-pair is indexed by 7i+j for A_i B_j, 49+7i+k for A_i C_k, or 98+7j+k for B_j C_k. The following 46 distinct cross-pairs hit every eligible triple:
\[
\begin{gathered}
0,1,2,3,4,6,7,8,9,10,14,15,16,17,18,20,21,23,24,25,\\
35,36,37,38,39,40,41,42,43,44,45,47,48,62,72,79,80,81,82,83,\\
131,134,136,137,139,140.
\end{gathered}
\]
This cover was found by a linear program, but its validity is a direct finite integer check of all 135 eligible triples. In any linear selected family, no two triples can be charged to the same cover pair. Hence its cardinality is at most 46. Every Latin square gives a linear triple system, with or without relabeling. The unchanged positive source certificate checks 46 ordinary balls by 966 strict integer distance-power comparisons and gives equality.

## 3. Cyclic-labeling rigidity, independent of the cover

An arbitrary cyclic labeling corresponds to bijections a_i,b_j of the physical row and column labels to the field \(\mathbb F_7\), and a bijection \(\pi\) from field sums to physical symbols. Its requested triples are \((i,j,\pi(a_i+b_j))\). This includes the specified middle label \(4(i+j)\) by a choice of \(\pi\).

By replacing \(a_i\) by \(\lambda(a_i-a_0)\), \(b_j\) by \(\lambda(b_j-b_0)\) and adjusting \(\pi\) accordingly, choose a_0=b_0=0 and a_1=1, using the nonzero difference a_1−a_0. Thus at most \(5!\cdot6!=86,400\) normalized row/column bijection pairs need be inspected.

For each such pair form its integer 7 by 7 count matrix
\[
 C_{rk}=\#\{(i,j):a_i+b_j=r,\ (i,j,k)\text{ eligible}\}.
\]
Even allowing the symbol for each field sum r to be chosen independently (rather than as a bijection), the number of realized requests is at most \(\sum_r\max_k C_{rk}\). The complete exact enumeration records all 86,400 row-maximum sums. Their maximum is 46, attained **once**, when both normalized endpoint bijections are the identity. For that case the full matrix, in row order, is
\[
\begin{pmatrix}
5&2&2&2&2&2&5\\
2&2&2&2&7&2&2\\
3&6&6&2&2&2&2\\
1&2&1&1&3&7&2\\
1&1&7&2&2&2&2\\
1&1&2&2&2&4&7\\
2&2&2&7&3&2&2
\end{pmatrix}.
\]
Reaching 46 requires that every row attain its maximum. The five uniquely maximizing rows force symbols 4,5,2,6,3 respectively; of the two tied rows, the bijection constraint then forces row 0 to use symbol0 and row2 to use symbol1. Thus the only full symbol assignment is \(0,4,1,5,2,6,3\), i.e. \(4r\bmod7\). This proves the claimed rigidity.

## 4. Certified coordinate neighborhood

For a negative four-pair support normalize its weights to sum one. In physical coordinates let M have first row all ones and the next three rows the four signed difference vectors \(p_a-p_b\). It is invertible, with \(w=M^{-1}e_0>0\). Write \(B=\|M^{-1}\|_\infty\), \(w_{\min}=\min_jw_j>0\), \(P_*=\max_{u,d}|(p_u)_d|\), \(C_j=\|p_b\|^2-\|p_a\|^2\), and \(\gamma=-C\cdot w>0\). Put \(K=12P_*+6\), \(C_* =6P_*^2\).

Under a coordinate perturbation of size at most \(\epsilon\le1\), the matrix changes by at most \(8\epsilon\) in infinity norm, and each C_j by at most \(K\epsilon\). If \(16B\epsilon\le1\), the inverse Neumann bound gives
\[
 \|w'-w\|_\infty\le16B\epsilon.
\]
If additionally \(32B\epsilon\le w_{\min}\), all new weights remain positive, sum to one, and still annihilate the perturbed differences. The weighted negative constant changes by at most
\[
 |(C'-C)\cdot w'|+|C\cdot(w'-w)|
       \le (K+64 C_* B)\epsilon .
\]
Hence \(2(K+64 C_*B)\epsilon\le\gamma\) preserves a strictly negative constant.

The replay evaluates these three rational inequalities exactly for all 208 supports at \(\epsilon=10^{-10}\), using adjugates and integer determinant comparisons in the original scale D. For the positive witness balls, each site's power changes by at most
\[
                \epsilon(2\|p-c\|_1+3)
\]
at \(\epsilon\le1\); all 966 strict signed powers exceed this value by exact integer comparison. Thus every excluded triple stays excluded and all 46 positive traces persist, proving both robust statements.

## 5. Reproduction and scope

Run node replay.mjs alongside negative.json and positive.txt. The independent BigInt verifier checks 208 nonzero support ranks, 832 positive Farkas terms, 135 cross-pair cover memberships, 208 robust negative tests, 966 robust positive tests, 86,400 normalized cyclic order pairs and the unique symbol optimum. The exact histogram and optimal count matrix are in results.json. No floating-point feasibility result is used in the proof. Continuous optimization trials did not produce a certified 47-trace free arrangement, so the global 46–49 range remains unchanged.
