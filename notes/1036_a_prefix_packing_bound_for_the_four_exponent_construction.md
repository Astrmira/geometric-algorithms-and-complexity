# 1036　时刻表只要求前缀平移，仍要损失一个层数因子

2026-12-23 UTC · [三进制标记](929_multiscale_binary_clocks_for_planar_weak_nets.md#main) · [变长时刻段](931_variable_digit_widths_and_a_dense_low_coordinate.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同一份位置表的限制

第 931 篇的下界分母有一项 $2^k$，来自 $k$ 层各只取半数零一词。这一项有多少是逐层独立造成的？先把几何暂时拿开。

设 $G$ 是交换群。每层有一张带编号的表 $x_{i,r}\in G$，$r\in[N_i]$，$1\le i\le k$，$N_i\ge1$。允许两层使用相关数字或同一个群。对记录 $\rho=(r_1,\ldots,r_k)$ 写
$$
             s_j(\rho)=\sum_{i\le j} x_{i,r_i},\qquad
             s_0=0,\qquad A=\prod_i N_i.
$$
有一张有限位置表 $Z\subset G$。选取任意一批不同的 $(\rho,z)$，条件只有
$$
 z-s_j(\rho)\in Z\quad(0\le j\le k),\qquad
                 (\rho,z)\longmapsto z+s_k(\rho)\text{ 单射}.       \tag{1}
$$
没有要求任意子集平移。尤其允许给每个 $\rho$ 单独决定能用的 $z$。

**定理 1。** 记录数 $M$ 满足
$$
    \boxed{\displaystyle
    (k+1)M\le A|Z|
      \left(1+\sum_{0\le i<j\le k}
                    \frac{1}{N_{i+1}\cdots N_j}\right).}             \tag{2}
$$
若各 $N_i\ge2$ 且 $\sum 1/N_i=O(1)$，右边是 $O(A|Z|)$。还可以只选一批前缀长度来用，相应地改左侧的长度数和右侧的求和范围。

**证明。** 固定 $\rho$，令 $D_\rho$ 为可以用的 $z$ 的集合。在 $Z$ 中放 $k+1$ 只等大的集合 $D_\rho-s_j$。两项容斥给
$$
       (k+1)|D_\rho|\le |Z|+
            \sum_{i<j}|(D_\rho-s_i)\cap(D_\rho-s_j)|.
$$
交集中每项来自 $z,z'\in D_\rho$，满足 $z'=z+s_j-s_i$。原来 $(\rho,z)$ 的输出也就等于
$$
                   z'+s_i+(s_k-s_j).
$$
这里 $z'\in Z$。把 $\rho$ 也放开，所有这样的输出总数至多
$|Z|A/(N_{i+1}\cdots N_j)$，因为中间一段的标号已不用给出。对固定 $i,j$，单射性保证每个输出最多支付一次交叠。相加即证。固定 $i$ 后，内和至多 $2/N_{i+1}$。$\square$

<a id="product"></a>

## 2　逐位的预算恰好多付指数因子

若 $G=\prod G_i$，第 $i$ 层平移只改变第 $i$ 个坐标，$Z\subseteq\prod Z_i$，则还有
$$
               M\le A\,\prod_i |Z_i|\,
                        \prod_i (1/2+1/N_i).                       \tag{3}
$$
这不要求所选记录是直积。事实上第 $i$ 个输出分量形如 $y+x$，$y,y-x\in Z_i$，因为 (1) 至少保留了第 $i$ 个前缀。输出在 $Z_i$ 内只有 $|Z_i|$ 种。输出在外时，固定 $x$，所有可用的 $y$ 与它们的 $y-x$ 组成两个不交等大子集。否则 $y_1=y_2-x$ 使 $y_1+x\in Z_i$。因此每个 $x$ 至多多出 $|Z_i|/2$ 种。对各坐标的可能输出数相乘得 (3)。

一般地，把相邻层装成若干不交连续段。在一段 $B$ 内允许任意耦合，跨段仍按互不重叠的坐标做平移，位置表含于 $\prod_B Z_B$。依次把上段证明中的单标记换成整段和，得到
$$
                M\le A\prod_B |Z_B|
                           \prod_B (1/2+1/\prod_{i\in B}N_i).
$$
也可以逐段对所有可能的不同输出各取一份见证，直接用 (2)，取两种估计中较小的系数。

<a id="application"></a>

## 3　代入 931 时什么是固定的

固定三个私有数字在每一层及最高位的全部取值，保留 $z$ 的低位和各层的末位。把 $x_i$ 乘本层起始权，$\rho$ 给出 $k$ 个标记位置。式 $F=b'+c+z-a$ 减去固定量后为 $z+s_k$。第 931 篇 §4 每一层取所有平移数字 $u_i=0$ 的一条，就已给出 (1) 的全部前缀。若某些末段在截短时未实际使用，此处检验的是构造时预留的**全表**，不把未执行的平移强加给其他时刻表。

* 不改变各层零一词和末位的单独容量，只放宽哪些记录可组合时，每层可用 $K_i=2^{N_i}N_i^2$ 个 $z$ 数字。原位与零平移数字的前缀位都在这张表里，低位 $z_*$ 可先固定。这里按逐位无借位的做法看成直积；即使最终把各层输出再拼成普通整数，拼接后单射也蕴含各层输出向量单射。由 (3) 及 $\sum_i 1/N_i=O(1)$ 至多有 $O(A\,2^{-k}\prod_i K_i)$ 条。原构造恰有 $A\,2^{-k}\prod_i K_i$ 条。只放松选词之间的独立性不能改进这个阶。
* 若允许整张 $z$ 表用任意整数位置、出现跨位借位，仍有 (2)。例如位置总数至多 $C M_0\prod K_i$，$M_0$ 为低位长度，私有数与前缀条件照旧，至多有 $O(M_0 A\prod K_i/(k+1))$ 条。这里总表容量与各层投影容量是不同的假设。

定理只限制保留指定前缀和正向单射码的构造。它不给任意平面弱网的上界，也没有证明耦合表能达到 $1/(k+1)$。要在总表容量不变的情况下越过 (3)，须改动逐层容量或逐层平移的其中一项，单靠重新挑选合格记录不够。

<a id="english"></a>

## English proof

Let a record choose one marker per layer and one group element $z$. All prefix subtractions from $z$ must lie in a common table $Z$. Adding the complete sum to $z$ must encode the entire record injectively. For a fixed marker list $\rho$ pack the translates of its admissible set by the negative prefix sums into $Z$. A point common to translates $i<j$ yields two starts $z,z'$ with $z'=z+s_j-s_i$. The original output is $z'+s_i+s_k-s_j$. Hence its description omits the indices in the intervening block. For each fixed pair of prefixes the output identifies the record, hence the common point. Summing the two-term inclusion-exclusion bound gives (2).

If the table is covered by a product with one coordinate per marker, count outputs in each coordinate. Outputs inside its table cost the table size. For a fixed marker, inputs producing external outputs and their negative translates are disjoint subsets of the table. This gives (3) even for correlated records. In the digit architecture of Note 931 fix all private digits and take the zero auxiliary offsets at every prefix. The first height code is exactly the positive output up to translation. With the original per-layer capacities the binary choice attains (3) up to constants. For a single joint table (2) only forces a loss proportional to the number of layers. Neither bound applies to unrestricted weak nets.
