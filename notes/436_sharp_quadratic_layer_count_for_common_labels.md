# 436　共同标号所需的层数门槛确实是二次量

2026-12-18 · [English proof](#english) · [方向秩](432_quadratic_directions_in_successive_affine_lifts.md#directions) · [有序仿射提升](433_long_rows_in_ordered_affine_lifts.md#main)

<a id="main"></a>

## 1　比较相同的覆盖条件

固定 $C\ge3$。对 $N\le q^C$ 个标号取 433 的有序仿射提升。行长至少 $q$，层内不交，每行在自己的新坐标中无三点共线。另要求有同一批至少 $N/2$ 个标号在每一层都出现。以 $K(C,q)$ 表示最大层数。

**定理 1。** 有绝对常数 $c_1,c_2>0$ 使
$$
           c_1 C^2\le\limsup_{q\to\infty} K(C,q)\le c_2 C^2 .
$$
下界还可以要求异行至多共用一个标号。这里先固定 $C$，再令行长增大。未给出 433 中只有平均重数假设时常数随 $C$ 的最优变化。

**上界。** 取 $h=\lfloor 2C\rfloor+1$，$t=1+\lceil h q^{C/h}\rceil$，$k=h+\binom{h+1}{2}$。若有至少 $k$ 层，取前 $k$ 层。由 [432 式 (1)](432_quadratic_directions_in_successive_affine_lifts.md#main) 共同标号数至多
$$
             \binom kh\frac{kN}{q}(7t^2+4t)=o(N),
$$
矛盾。这也允许 $B$ 是任意固定常数。

<a id="lower"></a>

## 2　先加线性坐标，再逐个指定二次项

固定正整数 $s$，取任意充分大的奇素数 $p$，令 $q=\lfloor p/4\rfloor$，$M=100sq$，用 $[b]_0=\{0,\ldots,b-1\}$。输入为
$$
               (x,u)\in[q]_0\times[M]_0^s,\qquad N=qM^s .
$$
每层指定一个函数 $a:[q]_0\to\mathbb Z^s$，取所有完整行
$$
                       (x,c+a(x))\quad (x\in[q]_0),                 \tag{1}
$$
其中 $c$ 遍历能使 (1) 留在盒内的整向量。同行的 $c$ 唯一，层内各行不交。

前 $s$ 层依次加入函数 $z_i=u_i$，该层取
$$
             a(x)=((x+q)^2\bmod p)e_i ,
$$
余数取最小非负值。先前的坐标均为常数。任意三个不同 $x$ 的二次曲线行列式模 $p$ 为非零的 Vandermonde 乘积，故实际不共线。任意两项间的割线斜率模 $p$ 是 $x+x'+2q$，介于 $2q+1$ 与 $4q-3$ 之间。特别地，余数互异，且没有割线斜率为 $0,1,2$。

其后方向表为
$$
             \mathcal A=\{0\}\cup\{e_i,2e_i:1\le i\le s\}
                  \cup\{e_i+e_j:1\le i<j\le s\}.
$$
对每个 $b\in\mathcal A$ 取一层 $a(x)=xb$。向量 $v_b=(1,b)$ 的对称平方组成全体对称矩阵的一组基。事实上，如果一个齐次二次式在全部 $v_b$ 上消失，先用 $0,e_i,2e_i$ 消去常数、一次及纯平方项，再用 $e_i+e_j$ 消去混合项。数目也恰为 $\binom{s+2}{2}$。

因此有齐次二次式 $Q_b$ 满足 $Q_b(v_{b'})=\mathbf 1_{b=b'}$。在第 $b$ 个方向的层加入 $z=Q_b(x,u)$，这些方向按任意次序处理。沿 (1) 的二次项系数为一，先前各二次式限制到这条行上都是仿射函数。故总层数为
$$
                            s+\binom{s+2}{2}.                      \tag{2}
$$

所有这些层的 $a(x)$ 各坐标均在 $[0,6q]$ 内，故 $6q\le u_i<M-6q$ 对所有 $i$ 都成立的标号在每一层都出现，比例至少 $(1-12q/M)^s\ge 1-12/100$。两条不同的后期行至多相交一次。不同前期层的行至多相交一次，因为正在改变的坐标值互异。一条前期行和一条后期行也至多相交一次，因为前期变化坐标上的割线斜率与后期的 $0,1,2$ 都不同。

取 $s=\max(1,\lfloor C/2\rfloor)$，有 $s+1<C$。固定 $C$ 后，$q$ 充分大即有 $qM^s\le q^C$。结合 (2) 得下界。$\square$

对于每个共同标号，前 $s$ 步都满足 432 中条件 1，因为后期方向中有 $0$ 和 $e_i$。后面的方向在最初 $s+1$ 个坐标中已有独立的对称平方，且此前加入的二次式沿余下方向的一次系数由该点的微分给出。因此后期没有一步满足 432 的两项条件中的任一项。式 (2) 恰好达到 432 引理 2 在 $|D(u)|=s$ 时给出的层数上界。

<a id="english"></a>

## English proof

Fix $C\ge3$. In the setting of [433](433_long_rows_in_ordered_affine_lifts.md#main) take $N\le q^C$, disjoint rows within levels, row lengths at least $q$ and no three collinear points in the new coordinate against $x$ on any row at its own level. Require at least $N/2$ common labels belonging to a row at every level. The maximum number of levels $K(C,q)$ satisfies
$$
           c_1 C^2\le\limsup_{q\to\infty} K(C,q)\le c_2 C^2
$$
for absolute positive constants. This statement concerns common labels. We leave open the optimal dependence on $C$ in the average bound of 433.

For the upper bound take $h=\lfloor 2C\rfloor+1$, $t=1+\lceil hq^{C/h}\rceil$, $k=h+\binom{h+1}{2}$. If there are $k$ levels, [432 (1)](432_quadratic_directions_in_successive_affine_lifts.md#main) gives at most $\binom kh (kN/q)(7t^2+4t)=o(N)$ common labels for fixed $C$.

For the construction fix $s\ge1$ and let $p$ be a large prime, $q=\lfloor p/4\rfloor$, $M=100sq$. Use labels $(x,u)\in[q]_0\times[M]_0^s$ with $[b]_0=\{0,\ldots,b-1\}$. For each level choose a displacement $a(x)$, taking all full rows $(x,c+a(x))$ with integral starting parameter $c$ that stay in the box. Rows at the same level are disjoint.

At the first $s$ levels add the coordinates $u_i$ in order and use $a(x)=((x+q)^2\bmod p)e_i$ with nonnegative residues. Earlier coordinates are constant on these rows. Each triple is noncollinear by the Vandermonde determinant modulo $p$. A secant slope in the changing coordinate reduces to $x+x'+2q$ between $2q+1$ and $4q-3$ modulo $p$. In particular it is none of $0,1,2$.

For the remaining levels use $a(x)=xb$ in directions
$$
              b\in\{0\}\cup\{e_i,2e_i\}\cup\{e_i+e_j:i<j\}.
$$
The symmetric squares of $v_b=(1,b)$ form a basis. A homogeneous quadratic vanishing on them loses its constant, linear and pure square terms on the affine chart by testing $0,e_i,2e_i$, then all mixed terms by testing $e_i+e_j$. Their count is $\binom{s+2}{2}$. Take dual homogeneous quadratics $Q_b$ with $Q_b(v_{b'})=\mathbf1_{b=b'}$. In any order add the coordinate $Q_b(x,u)$ at direction $b$. On a row at this level its quadratic coefficient is one and all earlier functions are affine.

All displacements lie coordinatewise in $[0,6q]$. Labels with all $6q\le u_i<M-6q$ occur at every level, a fraction at least $(1-12q/M)^s\ge0.88$. Distinct rows meet at most once, by the direction and secant properties. Taking $s=\max(1,\lfloor C/2\rfloor)$ gives $s+1<C$, so $N=qM^s\le q^C$ for large $q$. The number of levels is $s+\binom{s+2}{2}$.

At every common label the first $s$ steps satisfy condition 1 of 432 by the later directions $0,e_i$. At later steps the original symmetric squares are independent and the added linear coefficients of earlier quadratics are given by their differentials at the label. Neither condition holds. Thus the construction also attains the pointwise inequality of 432 for $|D|=s$.
