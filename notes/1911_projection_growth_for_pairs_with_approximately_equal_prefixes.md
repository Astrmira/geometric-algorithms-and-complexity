# 1911　前缀只近似相等的两端，固定次数的正交投影检验

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [任意域的精确分开](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#main) · [实数读数](1910_local_evaluation_ranks_from_real_chord_heights_with_two_shifted_grids.md#main) · [有限核验](../experiments/handbook_20261223/projection_growth_and_stopped_readouts.py) · [English proof](#english)

<a id="main"></a>

## 1　结论

$I>0$ 个端点配成对并分布在若干位置。端点 $f$ 携带实或复向量 $z(f)$，每项模至多一。每对 $(f,g)$ 指定一个坐标 $\ell$ 作层，要求
$$
 |z_i(f)-z_i(g)|\le\tau\quad(i<\ell),\qquad
                |z_\ell(f)-z_\ell(g)|\ge\rho,\qquad 0<\rho\le1 .
$$
后续坐标任意。$b_p$ 是位置 $p$ 在同一层的最大端点数。只留用作层的坐标，长度记为 $L\le I/2$。约定矩阵上星号表示共轭转置，单位阵写作 $\mathrm{Id}$。

取任意正整数 $D$。令 $\Phi_{i,d}$ 的行为各端点的前 $i$ 个坐标的所有总次数至多 $d$ 的单项式，每个一次，含常数。定义
$$
 \begin{split}
 M_{i,d}&=\Phi_{i,d}\Phi_{i,d}^*,\qquad
 K_{i,d}=M_{i,d}(\mathrm{Id}+M_{i,d})^{-1},\\
 V_p(d)&=\log\det\big(\mathrm{Id}+(I+1)K_{L,d}[p]\big),\qquad
 R_p(d)=\operatorname{rank}\Phi_{L,d}[p,:].
 \end{split}
$$
$[p]$ 取该位置的主子矩阵，$[p,:]$ 只取其行。$K$ 是把 $\Phi$ 下接单位阵后向列空间作正交投影所得的上主块。

**定理 1。** 若 $\tau\le\rho(2I)^{-D-4}$，则有绝对常数 $C$ 使
$$
 \boxed{\begin{aligned}
 I&\le C\rho^{-2}(I+1)^{1/D}\sum_p b_p\sum_{d=1}^D V_p(d)\\
  &\le C\rho^{-2}(I+1)^{1/D}D\log(I+2)\sum_p b_p R_p(D).
 \end{aligned}}                                                     \tag{1}
$$
代价 $(I+1)^{1/D}$ 使得现在可以在**固定次数**检验。实数二进词能直接用 $\rho=1,\tau=0$。相比 [1907](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#main)，这里用到了域的绝对值和分开处的定量下界。

<a id="gain"></a>

## 2　一对读数使一个对角元相对增大

写 $\Phi=\Phi_{i,d}$。对任何列 $u$，
$$
 u^* K_{i,d}u
       =\max_{v\ne0}\frac{|u^*\Phi v|^2}{\|v\|^2+\|\Phi v\|^2}.
                                                                    \tag{2}
$$
这是带正定内积的 Cauchy 不等式及其取等式。增加前缀或次数只添加列，故 $K$ 在两个参数上分别按半正定序非降。由常数列及 $K\preceq\mathrm{Id}$，
$$
                  (I+1)^{-1}\le k_{i,d}(f)\le1,\qquad
                  k_{i,d}(f)=(K_{i,d})_{ff}.
$$

固定一对，写 $i=\ell-1,\ u=e_f-e_g$。每个旧单项式的差至多 $d\tau$，单项式数至多 $(I+1)^d$。所以对 $0\le d\le D$，
$$
     (u^*K_{i,d}u)^{1/2}\le \|\Phi_{i,d}^*u\|
      \le D\tau(I+1)^{D/2}\le \rho/(32\sqrt{I+1}).                 \tag{3}
$$
特别地，同阶的两个旧对角元开根后相差也至多此量，由 $K^{1/2}$ 的两列作三角不等式即可。

次数从零升到 $D$，对角元至多共增大 $I+1$ 倍。可取 $1\le d\le D$ 使
$$
                     k_{i,d-1}(f)\ge (I+1)^{-1/D}k_{i,d}(f).
$$
用 (2) 在 $e_f$ 及旧次数 $d-1$ 处取等，令 $P=\Phi_{i,d-1}v$，归一到 $\|v\|^2+\|P\|^2=1$。有 $|P_f|=\sqrt{k_{i,d-1}(f)}$，由 (3) 有 $|P_f-P_g|\le\rho |P_f|/32$。

将这个多项式乘以新坐标 $z_\ell$，每个旧单项式进到不同的新列中。系数范数不变，求值范数不增。但两端的求值差至少是 $\rho |P_f|-|P_f-P_g|$。再次用 (2)，减去 (3) 的平方，得到
$$
 u^*(K_{\ell,d}-K_{i,d})u
     \ \ge\ \tfrac12\rho^2 k_{i,d-1}(f)
     \ \ge\ \tfrac12\rho^2 (I+1)^{-1/D}k_{i,d}(f).                 \tag{4}
$$
半正定矩阵在 $e_f-e_g$ 上的二次型至多是两个对角元和的两倍。两个旧对角元又相差至多常数倍，故可把该对记在一个端点 $a=f$ 或 $g$ 和这个 $d$ 上，使
$$
            k_{\ell,d}(a)-k_{i,d}(a)
               \ge c\rho^2 (I+1)^{-1/D} k_{i,d}(a) .              \tag{5}
$$

<a id="volume"></a>

## 3　同一位置的所有端点共享一次行列式增长

对每个 $p,d$ 跟踪 $\log\det(\mathrm{Id}+(I+1)K_{i,d}[p])$。若有 (5) 在本层记到账上，正定矩阵从 $B$ 变为 $B+E$，$E\succeq0$。有
$$
 \frac{\det(B+E)}{\det B}
 \ \ge\ 1+\lambda_{\max}(B^{-1/2} E B^{-1/2})
 \ \ge\ 1+\frac{E_{aa}}{B_{aa}}
 \ \ge\ 1+c'\rho^2(I+1)^{-1/D}.
$$
末步用 $(I+1)k_{i,d}(a)\ge1$。这层在此位置、此次数至多记 $b_p$ 对，而对数行列式增加至少 $c''\rho^2(I+1)^{-1/D}$。沿层相加再对 $p,d$ 求和即得第一式。末端主块特征值在 $[0,1]$，秩不超过 $R_p(d)$，给出第二式。$\square$

<a id="approx"></a>

## 4　允许局部列空间有小尾部

若 $\Phi_{L,d}[p,:]$ 离某个秩至多 $r$ 的矩阵的 Frobenius 距离至多 $\xi$，则
$$
                       V_p(d)\le r\log(I+2)+(I+1)\xi^2.             \tag{6}
$$
事实上 $K\preceq M$，向近似矩阵列空间的正交补压缩后，$M[p]$ 的迹至多 $\xi^2$。由极小极大原理，$K[p]$ 的前 $r$ 项以外的特征值和也至多 $\xi^2$，用 $\log(1+x)\le x$。

更直接地，设该位置全部端点的原向量逐项误差 $\epsilon\le1/D$ 内落在同一个 $r$ 维仿射空间。该位置有 $n_p$ 个端点。把近似向量代入所有次数至多 $d$ 的单项式，所得矩阵的秩至多 $\binom{r+d}d$，且逐项误差至多 $e d\epsilon$。所以
$$
 V_p(d)\le \binom{r+d}d\log(I+2)
                  + e^2 (I+1)^{d+1} n_p d^2\epsilon^2.             \tag{7}
$$
这允许在原读数上做数值近似。近似向量之间不必再验证任何分开关系。

---

<a id="english"></a>

# 1911　A fixed-degree projection test for pairs agreeing only approximately on a prefix

## 1　Statement

Pair up $I>0$ ends distributed among sites. An end $f$ carries a real or complex vector $z(f)$ with entries of modulus at most one. For each pair $(f,g)$ designate a layer $\ell$ such that
$$
 |z_i(f)-z_i(g)|\le\tau\quad(i<\ell),\qquad
                    |z_\ell(f)-z_\ell(g)|\ge\rho,\qquad 0<\rho\le1 .
$$
Later entries are arbitrary. Let $b_p$ be the largest number of ends at $p$ in a single layer. Keep only the coordinates used as layers, of total number $L\le I/2$. A star denotes conjugate transpose and $\mathrm{Id}$ the identity matrix.

Fix any positive integer $D$. Let $\Phi_{i,d}$ evaluate all monomials of total degree at most $d$ in the first $i$ coordinates, each once, including the constant, with ends as rows. Set
$$
 \begin{split}
 M_{i,d}&=\Phi_{i,d}\Phi_{i,d}^*,\qquad
 K_{i,d}=M_{i,d}(\mathrm{Id}+M_{i,d})^{-1},\\
 V_p(d)&=\log\det\big(\mathrm{Id}+(I+1)K_{L,d}[p]\big),\qquad
 R_p(d)=\operatorname{rank}\Phi_{L,d}[p,:].
 \end{split}
$$
Here $[p]$ is the principal submatrix at the site and $[p,:]$ takes the indicated rows. The matrix $K$ is the top principal block of orthogonal projection onto the column space obtained by stacking the identity below $\Phi$.

**Theorem 1.** If $\tau\le\rho(2I)^{-D-4}$, then an absolute $C$ gives
$$
 \begin{aligned}
 I&\le C\rho^{-2}(I+1)^{1/D}\sum_p b_p\sum_{d=1}^D V_p(d)\\
  &\le C\rho^{-2}(I+1)^{1/D}D\log(I+2)\sum_p b_p R_p(D).
 \end{aligned}                                                       \tag{1}
$$
The factor $(I+1)^{1/D}$ allows a test in **fixed degree**. Binary words over the reals admit $\rho=1,\tau=0$. Compared with [1907](1907_first_differences_of_pairs_and_local_polynomial_evaluation_ranks.md#english), we use the absolute value on the field and quantitative separation.

## 2　Relative growth of one diagonal entry

Write $\Phi=\Phi_{i,d}$. For every column $u$,
$$
 u^*K_{i,d}u=\max_{v\ne0}
            \frac{|u^*\Phi v|^2}{\|v\|^2+\|\Phi v\|^2}.              \tag{2}
$$
This follows from Cauchy–Schwarz with the indicated positive definite form and its equality case. Extending the prefix or raising the degree just adds columns, so $K$ is nondecreasing in both indices in the positive semidefinite order. By the constant column and $K\preceq\mathrm{Id}$,
$$
              (I+1)^{-1}\le k_{i,d}(f)\le1,\qquad
              k_{i,d}(f)=(K_{i,d})_{ff}.
$$

Fix a pair and put $i=\ell-1,\ u=e_f-e_g$. Each old monomial differs by at most $d\tau$ on the pair, and there are at most $(I+1)^d$ monomials. Thus for $0\le d\le D$,
$$
  (u^*K_{i,d}u)^{1/2}\le \|\Phi_{i,d}^*u\|
      \le D\tau(I+1)^{D/2}\le\rho/(32\sqrt{I+1}).                   \tag{3}
$$
This also bounds the difference of the square roots of the two old diagonal entries at the same degree, by the triangle inequality on columns of $K^{1/2}$.

From degree zero to $D$ the diagonal grows by a factor at most $I+1$. Choose $1\le d\le D$ with
$$
                    k_{i,d-1}(f)\ge (I+1)^{-1/D} k_{i,d}(f).
$$
Take equality in (2) for $e_f$ at old degree $d-1$, put $P=\Phi_{i,d-1}v$, and normalize $\|v\|^2+\|P\|^2=1$. Then $|P_f|=\sqrt{k_{i,d-1}(f)}$, and (3) gives $|P_f-P_g|\le\rho|P_f|/32$.

Multiply this polynomial by the new coordinate $z_\ell$. The old monomials map to distinct columns. The coefficient norm is unchanged and the evaluation norm cannot increase. The two evaluations now differ by at least $\rho |P_f|-|P_f-P_g|$. Use (2) again and subtract the square of (3) to get
$$
 u^*(K_{\ell,d}-K_{i,d})u
     \ \ge\ \tfrac12\rho^2 k_{i,d-1}(f)
     \ \ge\ \tfrac12\rho^2 (I+1)^{-1/D} k_{i,d}(f).                 \tag{4}
$$
A positive semidefinite form on $e_f-e_g$ is at most twice the sum of the corresponding diagonal entries. The two old diagonal entries are comparable. Hence charge the pair to some end $a=f$ or $g$ and this $d$ with
$$
            k_{\ell,d}(a)-k_{i,d}(a)
               \ge c\rho^2 (I+1)^{-1/D} k_{i,d}(a) .              \tag{5}
$$

## 3　One determinant per site and degree

Track $\log\det(\mathrm{Id}+(I+1)K_{i,d}[p])$ for each $p,d$. If a charge occurs at the next layer, the matrix in this determinant goes from $B$ to $B+E$ with $E\succeq0$. We have
$$
 \frac{\det(B+E)}{\det B}
 \ \ge\ 1+\lambda_{\max}(B^{-1/2} E B^{-1/2})
 \ \ge\ 1+\frac{E_{aa}}{B_{aa}}
 \ \ge\ 1+c'\rho^2(I+1)^{-1/D}.
$$
The last step uses $(I+1)k_{i,d}(a)\ge1$. There are at most $b_p$ such charges in this layer at the given site and degree, and the log determinant increases by at least $c''\rho^2(I+1)^{-1/D}$. Telescope in the layer index and sum over sites and degrees for the first inequality. The final principal block has spectrum in $[0,1]$ and rank at most $R_p(d)$, proving the second. $\square$

## 4　Small tails in local column spaces

If $\Phi_{L,d}[p,:]$ is within Frobenius distance $\xi$ of a matrix of rank at most $r$, then
$$
                       V_p(d)\le r\log(I+2)+(I+1)\xi^2.             \tag{6}
$$
Indeed $K\preceq M$, and compressing $M[p]$ to the orthogonal complement of the approximating column space gives trace at most $\xi^2$. By the min-max principle the eigenvalues of $K[p]$ after the first $r$ sum to at most $\xi^2$. Use $\log(1+x)\le x$.

In particular suppose all original vectors at a site are within entrywise error $\epsilon\le1/D$ of one affine space of dimension $r$. Let $n_p$ be the number of ends there. Evaluating on the approximants gives a matrix of rank at most $\binom{r+d}d$ with entrywise error at most $e d\epsilon$. Thus
$$
 V_p(d)\le\binom{r+d}d\log(I+2)
                   + e^2(I+1)^{d+1} n_p d^2\epsilon^2.             \tag{7}
$$
No separation property needs to be checked on the approximants.
