# 1960　闭路多项式权的联合检验，二至十二次的最短偶数长度

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [权的基](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#basis) · [长路分段](1947_joint_polynomial_tests_for_all_readings_of_a_long_closed_walk.md#main) · [全部点坐标](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) · [有限核验](../experiments/handbook_20261223/polygon_jacobian_certificates.py) · [English proof](#english)

<a id="main"></a>

## 1　五个三次读数从八步起

假设一般平面弱网主幂为 $3/2$。在 [1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) 的早图上取有起始位置和方向的 $l=2n$ 步闭游走，允许回退。固定 $d\ge2$，取 [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#basis) 的多项式基
$$
 \mathcal B_d=\{x^a s^j b^k:a\ge1,\ j,k\ge0,\ a+j+k\le d,\
                           k\ge1\ \text{或}\ j>a\},\qquad r_d=|\mathcal B_d|.
$$
每项沿点到行取正，行到点取负，记所有交错和合成的向量为 $V_d$。

**定理。** 在下列偶数长度上，$V_d$ 满足 [1959 式 (1)](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) 的联合检验。即固定参数组维数上限，有 $C,\sigma>0$，对 $2\le D\le m^\sigma$、$H\ge1$、$B=D^C(H+\log(2m))\le L$，从至多 $m^\sigma$ 组公共参数任取一组，逐路另选一个总次数至多 $D$、系数绝对值和至多 $e^H$ 的整式。代参后 $P\ne0$ 且
$$
                    |P(V_d)|\le e^{-B}\|P\|_\infty
$$
的闭游走至多 $m^{l-\sigma}$ 条。常数可依赖 $d,l$ 及参数维数。

* $2\le d\le12$ 时，恰从 $l=2\max(4,\lceil r_d/2\rceil)$ 起成立。
* $d\ge13$ 时，$l\ge 2(r_d-156)$ 足够。仍有必要条件 $l\ge r_d$。

这里的最短长度针对全图闭游走计数和逐路换式，不对任意一对固定端点断言相同门槛。尤其在 $d=3$ 时，$xb,x^2b,xsb,xb^2,xs^2$ 的五个交错和从八步起即可联合检验。原来 [1947](1947_joint_polynomial_tests_for_all_readings_of_a_long_closed_walk.md#main) 按独立段求和从三十六步起适用，另有指定起止标号的结论。此处八步下界来自六步原路返回，所有交错和同时为零。两步和四步各自选半程再返回，计数也不小于相应的完整主幂。

<a id="rank"></a>

## 2　只须一张多边形的雅可比满秩

相邻两点 $p=(x,y),q=(z,w)$ 横坐标不同时，令 $s=(y-w)/(x-z)$，$b=y-xs$。记
$$
         K_{a j k}(p,q)=(x^a-z^a)s^j b^k,\qquad
         \mathcal V(P_1,\ldots,P_n)=\sum_{h=1}^n K(P_h,P_{h+1})
$$
其中 $K$ 取全部基项，$P_{n+1}=P_1$。这是多边形坐标上的有理函数。若某处 $D\mathcal V$ 的秩为 $r_d$，像含开集。此后点数每增加一都保持有此性质。在任一边内部插入中点，细分两项相加还原原项。原映射是新映射与插入映射之复合，微分秩不会高于新映射的秩。

按 [1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) 对相邻横坐标之差的检验，零分母只占有固定幂节省的闭游走。其余分母绝对值至少 $1/m$，$V_d$ 与 $\mathcal V$ 相差至多 $m^{O_{d,l}(1)}\tau$。沿反例子列 $C\to\infty,\sigma\downarrow0$，把 $P$ 与 $\mathcal V$ 复合后清分母。按 [1959 第 3 节](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#coordinates) 的整数矩阵子式论证，开像使复合后仍非零，系数范数至多损失 $\exp(D^{O_{d,l}(1)})$ 倍，误差仍可忽略。故 1959 给出定理的检验。

若 $l<r_d$ 且 $l\ge8$，则 $\mathcal V$ 的 $r_d$ 项是 $l$ 个变量的有理函数，必有固定非零整式关系。直接取次数至多 $t$ 的全部输出单项式，清公共分母后落在维数 $O_{d,l}(t^l)$ 的空间，单项式数为 $\Omega_{d,l}(t^{r_d})$，取充分大固定 $t$ 即可。该关系在 $m^{l+o(1)}$ 条无零分母的实际游走上残差至多 $m^{O_{d,l}(1)}\tau$，取充分大的固定 $D,H$ 和任一固定 $C$ 即否定所述检验。因此维数下界适用于要证明的统一预算结论。

<a id="certificate"></a>

## 3　十一张精确的子式证书

按 $(a,j,k)$ 递增字典序排列输出，输入依次为 $x_0,y_0,x_1,y_1,\ldots$。取有理点
$$
       P_h=(h,\,3^{h^2+h+1}\bmod 1009),\qquad 0\le h<n,
$$
第二坐标用最小非负剩余。下表给出雅可比前 $r_d$ 列的行列式模 $1009$ 的值。相邻横距及首尾横距均非零且模 $1009$ 可逆。每个非零剩余都证明原有理行列式非零。

| $d$ | $r_d$ | $n$ | 最短 $l$ | 子式模 $1009$ |
|---:|---:|---:|---:|---:|
| 2 | 1 | 4 | 8 | 933 |
| 3 | 5 | 4 | 8 | 281 |
| 4 | 12 | 6 | 12 | 812 |
| 5 | 24 | 12 | 24 | 328 |
| 6 | 41 | 21 | 42 | 558 |
| 7 | 65 | 33 | 66 | 147 |
| 8 | 96 | 48 | 96 | 512 |
| 9 | 136 | 68 | 136 | 115 |
| 10 | 185 | 93 | 186 | 279 |
| 11 | 245 | 123 | 246 | 61 |
| 12 | 316 | 158 | 316 | 789 |

复算每一行只需如下运算。对每条边写 $g=s^j b^k$，
$$
    A=\frac{x^a-z^a}{x-z}(g_s-zg_b),\qquad
    C_1=-\frac{x^a-z^a}{x-z}(g_s-xg_b).
$$
在 $x,y,z,w$ 四列加
$$
                 (a x^{a-1}g-sA,\ A,\ -a z^{a-1}g-sC_1,\ C_1).
$$
这是对 $K$ 直接求导。首尾边循环计列，最后高斯消元，换行时变号。有限算术在此只用于证明指定子式非零，关联计数和精度来自第 2 节。

<a id="slide"></a>

## 4　一般次数，平移一个位置排除秩停滞

固定 $d$。对开链 $P_0,\ldots,P_{t+1}$，只对内部的 $t$ 个点求导。第 $i$ 个两列块为
$$
           H_i=D_{P_i}\big(K(P_{i-1},P_i)+K(P_i,P_{i+1})\big).
$$
记这些块的最大联合列秩为 $k_t$。因各项有理，最大秩在稠密开集上取得。

**引理。** 若 $k_t<r_d$，则 $k_{t+1}\ge k_t+1$。

若两秩相同，在一般位置的 $t+1$ 个连续块中，前 $t$ 块和后 $t$ 块的列空间都等于总列空间。把窗口逐位平移，有限多个窗口的满秩开集仍有稠密交。因此两个使用完全不交点变量的 $t$ 块窗口有相等的列空间。这迫使它为固定空间。具体地，所有拼接矩阵的 $(k_t+1)$ 阶子式在一般位置为零，故作为有理式恒零。固定一边取得秩 $k_t$ 的输入，另一边任取，所有列都落在该固定空间。

取非零线性泛函消去它，对应基的非零组合 $f$。于是对任意三点，中点的两列导数被它消去。对三角形的三个顶点轮流使用，三角形交错和的所有偏导恒零，故该有理函数为常数。反向变号，常数为零。这与 [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#main) 的三角形判据和基的独立性矛盾。引理得证。

对 $d\ge13$，在 $t=158$ 的开链中，把 $P_0$ 取为 $P_t$，$P_{t+1}$ 取为 $P_1$，内部块就与第 3 节最后一个闭多边形的导数块一致。只看次数至多十二的行，得 $k_{158}\ge316$。由引理 $k_{158+r_d-316}=r_d$。取满秩开链且使两端横坐标不同，将两端相连，内部导数块不变。所得点数为 $158+r_d-316+2=r_d-156$。使用第 2 节的细分即可得到所有更大长度。$\square$

---

<a id="english"></a>

# Shortest even lengths for joint tests of polynomial weights through degree twelve

Assume exponent $3/2$ on the fixed early graph of [1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#english). Consider all oriented $l=2n$ step closed walks with a start, allowing backtracking. For fixed $d\ge2$ take the basis of [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#english)
$$
 \mathcal B_d=\{x^a s^j b^k:a\ge1,\ j,k\ge0,\ a+j+k\le d,\
                            k\ge1\ \text{or}\ j>a\},\qquad r_d=|\mathcal B_d|.
$$
Let $V_d$ collect their alternating sums, positive from point to row.

**Theorem.** At the following even lengths $V_d$ satisfies the joint test of [1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#english). For fixed parameter group dimension there exist $C,\sigma>0$ such that for $2\le D\le m^\sigma,H\ge1,B=D^C(H+\log(2m))\le L$, at most $m^{l-\sigma}$ walks satisfy $P\ne0,\ |P(V_d)|\le e^{-B}\|P\|_\infty$. Choose per walk one of at most $m^\sigma$ common parameter groups and a polynomial of integer coefficients, total degree at most $D$ and coefficient sum at most $e^H$ before substitution. Test after substitution. Constants may also depend on $d,l$.

* For $2\le d\le12$ the first possible even length is exactly $2\max(4,\lceil r_d/2\rceil)$, and all larger even lengths work.
* For $d\ge13$ it suffices that $l\ge2(r_d-156)$. The necessary condition $l\ge r_d$ still holds.

These are counts over all closed walks. In particular the five cubic readings $xb,x^2b,xsb,xb^2,xs^2$ are jointly tested from eight steps. The independent-segment result of [1947](1947_joint_polynomial_tests_for_all_readings_of_a_long_closed_walk.md#english) starts at thirty-six for closed walks and also treats individually fixed ends. At six steps retracing gives $m^{6+o(1)}$ walks with all sums zero.

**Rank criterion.** For consecutive points $p=(x,y),q=(z,w)$ with $x\ne z$, take $s=(y-w)/(x-z),b=y-xs$ and $K_{ajk}(p,q)=(x^a-z^a)s^j b^k$. The cyclic sum $\mathcal V$ of the vector $K$ is rational in the polygon coordinates. One Jacobian of row rank $r_d$ implies open image. This persists when adding vertices, since inserting the midpoint on an edge gives the old map by composition and the two new terms telescope.

By the linear tests of 1959, zero denominators cost a power saving. Otherwise horizontal gaps are at least $1/m$, and $V_d$ differs from $\mathcal V$ by at most $m^{O_{d,l}(1)}\tau$. Along counterexamples with $C\to\infty,\sigma\downarrow0$, compose with $\mathcal V$ and clear denominators. By the integer minor argument in 1959 the open image ensures injectivity and coefficient norm loss of at most a factor $\exp(D^{O_{d,l}(1)})$. The normalized error remains negligible, contradicting 1959.

If $8\le l<r_d$, the $r_d$ rational functions of $l$ variables satisfy a fixed nonzero integer relation. Indeed the $\Omega_{d,l}(t^{r_d})$ output monomials of degree at most $t$ lie after clearing denominators in dimension $O_{d,l}(t^l)$. Take sufficiently large fixed $t$. On $m^{l+o(1)}$ walks without zero denominators the residual is at most $m^{O_{d,l}(1)}\tau$. Sufficiently large fixed $D,H$ contradict the proposed uniform test for any fixed $C$.

**Exact certificates.** Order rows by increasing lexicographic $(a,j,k)$ and columns by successive $x_h,y_h$. At $P_h=(h,3^{h^2+h+1}\bmod 1009)$ with least nonnegative residues, $0\le h<n$, the table in Section 3 gives $d,r_d,n,l$ and the determinant of the first $r_d$ columns modulo $1009$. All edge denominators are units. Each nonzero residue certifies a nonzero rational determinant. For each edge put $g=s^j b^k$, $A=(x^a-z^a)(g_s-zg_b)/(x-z)$ and $C_1=-(x^a-z^a)(g_s-xg_b)/(x-z)$. Differentiation adds $(a x^{a-1}g-sA,A,-a z^{a-1}g-sC_1,C_1)$ to the four endpoint columns, wrapping the closing edge. Gaussian elimination with row signs gives the entries.

**General degree.** On an open chain $P_0,\ldots,P_{t+1}$ take just the $t$ interior two-column blocks $H_i=D_{P_i}(K(P_{i-1},P_i)+K(P_i,P_{i+1}))$. Let $k_t$ be their maximum joint rank, attained on a dense open set by rationality. If $k_t<r_d$ then $k_{t+1}>k_t$. Indeed equality would make the first and last $t$ blocks of a generic string of $t+1$ span the same space. Slide one position at a time, using the dense intersection of finitely many maximal-rank open sets. Two windows on disjoint variables then have equal spans. All minors of order $k_t+1$ in their concatenation vanish identically as rational functions. Fix one window at full rank. All columns of any other window must lie in its fixed span.

A nonzero functional annihilating this span gives a nonzero basis combination annihilating the middle-point derivatives of every triple. Applying this at all three vertices of a triangle makes every derivative of its rational alternating sum zero. This sum is constant, hence zero by reversal, contradicting the triangle criterion and independence in 1939.

For $d\ge13$ set $t=158$, $P_0=P_t,P_{t+1}=P_1$ at the final polygon of Section 3. The interior blocks in degrees through twelve give $k_{158}\ge316$. Hence $k_{158+r_d-316}=r_d$. Take such a full-rank chain with distinct endpoint abscissae, then close it without changing the interior blocks. There are $r_d-156$ points. Subdivision gives all larger lengths. $\square$
