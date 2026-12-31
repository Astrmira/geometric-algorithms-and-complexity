# Complete canonical-versus-noncanonical existence spectrum through dimension sixteen, and infinitely many further globally optimal noncanonical intervals

The explicit two-normal construction of164 is not limited to scalar denominator kernels. It extends to any kernel block for which two additional normed coefficient matrices are available. This gives an exact existence/nonexistence classification of genuinely noncanonical globally dimension-optimal continuous W through source dimension sixteen, though it does not enumerate all the noncanonical congruence moduli in the dimensions where they exist.

## 1. Statement

For D a power of two, let \(\rho(D)\) be the real Hurwitz–Radon function, defined by \(\rho(2^{4a+b})=8a+2^b\) for 0≤b≤3. By163a the globally least nontrivial quadratic dimension \(k_{\min}(m)\) for an entire-space continuous exact ordinary-ball lift into minimal finite ambient dimension equals D+2 on \(D+1\le m\le D+\rho(D)\).

**Theorem.** Suppose \(D\ge4\) is a power of two and
\[
                        1\le t\le \min(\rho(D)-2,\ D-3).
                                                               \tag{1}
\]
For source dimension \(m=D+t\) there exists an explicit positive-definite-containing W of dimension k=D+2 which admits an entire-space continuous exact ordinary-ball lift at its minimal finite ambient dimension and is **not** linearly congruent to any canonical norm-composition block space, at **any** positive denominator split. In fact W has no distinct pair of nonzero PSD rays whose actual source matrix ranks sum to m.

Consequently the exact existence of a noncanonical globally least-dimensional W in each source dimension 2≤m≤16 is:
\[
 \begin{array}{c|c|c}
 m& k_{\min}(m)&\text{Existence of noncanonical optimum}\\\hline
 2&3&\text{No}\\
 3,4&4&\text{No}\\
 5&6&\text{Yes}\\
 6,7,8&6&\text{No}\\
 9,10,11,12,13&10&\text{Yes}\\
 14,15,16&10&\text{No}.
 \end{array}                                                    \tag{2}
\]
In the No cases every globally optimal continuous W is canonical, not merely that some canonical examples exist. The Yes cases are explicit constructions. This is an exact existence spectrum, not a full classification of noncanonical congruence classes in m9..13. Theorem161 gives the additional intrinsic rank-locus trichotomy in m5.

For all higher powers of two, (1) similarly exhibits a noncanonical optimal interval, for example m17..23 when D=16, m33..40 when D=32, and indefinitely many further intervals. No claim is made about the remaining gaps or end regions of those higher intervals.

## 2. Extend the two-normal Clifford residual construction to any admissible kernel block

More generally take real s≥4 for which a real square norm composition of size (t+2,s,s) exists, with t≥1. Suppose also \(t\le s-3\). We will prove an explicit optimum for the prescribed denominator rank s and kernel t. The powers-of-two case then follows from the exact global minimum theorem163a and the classical square-Hurwitz–Radon construction used there.

Choose a real orthogonal multiplication coefficient frame of length t+2 on R^s: square matrices \(A_1,\ldots,A_t,J_1,J_2\) with
\[
         \left|\sum_{i=1}^t v_i A_i u+h_1J_1u+h_2J_2u\right|^2
                              =|u|^2 (|v|^2+h_1^2+h_2^2)
\]
for all real u,v,h. Normalize A₁ to I by a common output orthogonal transform if needed; the remaining matrices, in particular J₁,J₂, are skew-orthogonal and pairwise anticommuting. The real square composition existence is guaranteed for s=D and t+2≤ρ(D). In the usual real Clifford construction such matrices can be chosen signed-permutation (we only need their actual orthogonal properties for the general proof).

Take real unit w∈R^s and \(\mu>0\). Set \(L_1=\mu J_1 w,\ L_2=-\mu J_2 w\), define \(\ell_j(u)=L_j\cdot u\), and for u∈R^s,v∈R^t put
\[
 \begin{split}
              U&=|u|^2,\qquad E=|v|^2+\ell_1(u)^2+\ell_2(u)^2,\\
      B(u,v)&=\sum_{i=1}^t v_i A_i u,\\
              F&=B(u,v)+\ell_1(u)J_1u+\ell_2(u)J_2u,\qquad
                          W=\operatorname{span}\{U,E,F_1,\ldots,F_s\}.
                                                               \tag{3}
 \end{split}
\]
The t+2 frame vectors applied to any u are pairwise orthogonal of the same norm |u|. Therefore \(|F|^2=UE\) identically. The s mixed feature components are independent because just the first v-coordinate coefficient \(A_1u=u\) spans all s coordinate linears (any linear dependence among F components would have zero coefficient of v₁, forcing it trivial). The forms E and U add independent pure-v and pure-u blocks. Thus W has dimension s+2, contains the positive definite U+E, and its source dimension is m=s+t.

It admits a direct entire-space continuous exact ordinary-ball chart as in158, now with a t-dimensional v block. Choose C>0 and invertible real R with \(R^TR=C I+L_1L_1^T+L_2L_2^T\), and put
\[
             d=1+U,\qquad
          \Lambda=(F,v,\sqrt C,Ru),\qquad
                       X=\Lambda/d \in\mathbb R^{2s+t+1}.
\]
Indeed
\[
     |\Lambda|^2=UE+|v|^2+C+CU+\ell_1^2+\ell_2^2=(1+U)(E+C).
\]
The full homogeneous feature basis \((d,\Lambda,E+C)\) is independent and spans the entire original degree≤2 feature space (recover 1 from constant component, all u,v linears, and all U,E,F). X is everywhere finite and injective (recover d from constant numerator quotient, then linear coordinates). Dimension \(2s+t+1=m+k-1\) is the minimal finite ambient ball dimension by154.

For every genuine PD source W-ellipsoid power \(q=aU+cE+b\cdot F+D\cdot u+G\cdot v+H\), one has c>0 by u=0. Dividing by d yields
\[
 q/d=a+c|X|^2+b\cdot X_F+D\cdot R^{-1}X_u+
                        G\cdot X_v+(H-a-cC)X_{\sqrt C}/\sqrt C .
\]
This is a real ordinary-sphere power of strictly positive quadratic coefficient c; after normalization the radius is genuinely positive because the source ellipsoid has an enclosed point. All interior/exterior/boundary signs agree exactly. Thus the construction is an actual Euclidean ordinary-ball lift, not a thin limiting representation. Since t≤s and mixed output spans s, the prescribed-split composition number p_min(s,t)=s (lower bound by max(s,t), achieved by the mixed frame), so k=s+2 is optimal for this split by156. In the power-of-two case s=D, m=D+t lies in the sharp global interval of163a, so it is globally optimal.

## 3. True PSD cone and rank formulas with arbitrary t

For a homogeneous source form \(q_2=aU+cE+b\cdot F\), PSD requires c≥0 by u=0. If c=0, the free v₁ term and A₁=I force b=0 (otherwise choose u with b·u≠0 and vary v₁), leaving a≥0.

For c>0 and b≠0, define the (t+2)-dimensional subspace
\[
          P_b=\operatorname{span}(A_1^T b,\ldots,A_t^T b,
                                      J_1^T b,J_2^T b)\subset\mathbb R^s .
\]
Its vectors are pairwise orthogonal of common norm |b|. This follows for the transposed frame as well: for square orthogonal coefficient maps A,L, the identity \(A^TL+L^TA=0\) implies \(AL^T+LA^T=0\) by multiplication on left/right by the appropriate invertible matrices (equivalently A^TL skew-orthogonal); hence their transpose actions on b are orthogonal. Completing squares gives
\[
 \begin{split}
 q_2={}&c\sum_{i=1}^t(v_i+(A_i^Tb)\cdot u/(2c))^2\\
       &+c\sum_{j=1}^2(\ell_j(u)+(J_j^Tb)\cdot u/(2c))^2
                   +aU-\frac{|b|^2}{4c}|\pi_{P_b}u|^2 .
 \end{split}
\]
If b=0 omit the projected subtraction. This is PSD iff \(a\ge|b|²/(4c)\): sufficiency is immediate; for a smaller a and b≠0 choose nonzero u in P_b killing the two residual linear forms (dimension t+2>2), then choose v to cancel all first t squares, giving negative q₂. For b=0 with a<0 use a nonzero u in ker L₁∩ker L₂ and v=0. Thus the cone is exactly Lorentz \(a,c\ge0,\ 4ac\ge|b|²\), with interior full rank m as usual. Its c=0 nonzero endpoint is U of rank s.

At a c>0 boundary ray parameterize by c=1, \(y=b/2\), \(a=|y|²\). The y=0 ray is E, of rank t+2 because L₁,L₂ are independent. For y≠0, write \(T(y)\) for the two rows \(L_j+J_j^Ty\). The completed source form consists of t free-v squares, the residual rows' squares, and \( |y|²|\pi_{P_y^\perp}u|²\). Free v makes the first t rows independent of all u-only rows; the projection to the complement of P_y contributes rank s−(t+2); the additional contribution on P_y is exactly rank of the restricted two rows. Therefore
\[
               \operatorname{rank}Q_y=s-2+
                    \operatorname{rank}(T(y)|_{P_y}),\quad y\ne0.
                                                               \tag{4}
\]
This formula includes all missing dimensions, not just the scalar case.

The chosen L_j obey \(J_1L_1+J_2L_2=0\). If the residual restriction in (4) had rank zero at y≠0, its j-th row would annihilate \(J_j^Ty\in P_y\). Thus
\(\langle J_j L_j,y\rangle+|y|²=0\) for j=1,2. Summing forces \(2|y|²=0\), contradiction. Hence every nonzero PSD ray other than E has rank at least s−1 (the y≠0 boundary rank is s−1 or s; c=0 U rank s; interior rank m).

Since t≤s−3, two distinct PSD rays both different from E cannot have ranks summing to m=s+t: their sum is at least \(2(s-1)>s+t\). If one equals E (rank t+2), the other requires rank s−2, impossible for any other PSD ray. This proves the absence of a distinct complementary rank pair.

Every canonical norm-composition block space on R^m has its two distinct pure squared-norm PSD rays with ranks summing to m for whatever positive block split is chosen. Real source congruence preserves PSD and actual matrix ranks and transports distinct rays to distinct rays. Thus (3) is genuinely noncanonical at all splits. This proof is stronger than a lower bound on minimum PSD rank; it works even when that rank is well below m/2.

For D a power of two with (1), take s=D and the classical available coefficient frame length t+2; the full argument proves the main theorem. Standard block coefficient choices for p=4,8 can be made rational (e.g. quaternion/octonion signed coefficient matrices, w a standard coordinate vector, \(\mu=3/4\), then R is diagonal rational with 5/4 in the two indicated coordinates and one elsewhere). The general result requires only real coordinates.

## 4. Complete the low-dimensional spectrum

For D=4, ρ(4)=4, (1) allows t=1, so m5 exists (as also independently shown by161). The nonexistence of noncanonical globally optimal W in m6,7,8 follows from the complete theorem162. For D=8, ρ(8)=8, (1) allows every t=1,...,5, proving existence in m9..13. The nonexistence in m14,15,16 follows from the complete theorem166.

For m2 and m4, the global minimal composition dimensions from163a are p=1 (m2), p=2 (m4), with only splits (1,1) and (2,2), respectively. Both are square-output t=p, so the square-output theorem157 makes every optimal W canonical. For m3, p=2 and possible splits (1,2),(2,1). The first is square-output. For the second, use the general optimal graph reduction165 with s=2,t=1,p=2:
\[
               W=\operatorname{span}(|u|^2,v^2+H(u),
                                               u v+w(u)),
\]
where mixed multiplication is isometric scalar-u multiplication after a feature isometry, \(w(u)\perp u\) and \(|w|^2=|u|^2H(u)\). In the real two-plane w is parallel to Ju, for a fixed quarter-turn skew-orthogonal matrix J. As in161, homogeneous quadratic components and coprimality of u₁,u₂ force \(w(u)=\lambda(u)Ju\) with real homogeneous-linear λ and H=λ². If λ=0 this is already canonical. If λ≠0 rotate source u so \(\lambda(u)=l u_1\) with l>0 and choose \(Ju=(-u_2,u_1)\). Set new variables \(w_0=v,w_1=l u_1,z=u_2-v/l\). Direct substitution gives the original squared form E as \(w_0^2+w_1^2\), the mixed forms as \(-w_1 z,\,w_0 z+(w_0^2+w_1^2)/l\), and the original pure U as \(z^2+2w_0z/l+(w_0^2+w_1^2)/l^2\). Hence the entire W is exactly
\[
                   \operatorname{span}(|w|^2,z^2,-w_1z,w_0z),
\]
a canonical norm-product block subspace (same formula as the more general single-J re-splitting of158, here checked directly at s2). Thus every optimum in m3 is canonical. This proves all No entries of (2), together with the explicit Yes witnesses above.

The result separates the exact existence question from full congruence classification. In particular m9..13 have genuine globally optimal noncanonical examples but may have many further rank-topological types. No claim regarding the absent regimes beyond the proven intervals follows simply from \(\rho(D)\).

## 5. Controls

Independent exact native replay uses every t=1,...,5 for the eight-dimensional full square Clifford frame, the real 4-dimensional t=1 case and additional larger square frames where available, verifies the polynomial norm/basis and actual positive ordinary sphere powers, tests the full partial-frame source PSD rank formula for genuine matrices, and the exact rank-partition obstruction to complementary pure norms. Low-dimensional m3 linear re-splitting is also replayed. The proof's universality and the exact existence spectrum derive from the stated prior classification theorems and the present algebra, not finite sampling.
