# 1807　四列平移的未知最优指数也能同时计入全部拆法，三个幂次达到尺度上限

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [四列判据](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#main) · [逐列恢复](1751_mixed_moments_counting_every_decomposition_in_four_translated_columns.md#main) · [共同映射](1699_a_common_linear_map_for_two_original_columns_and_their_translates.md#main) · [临界权](1808_unique_endpoint_weights_and_one_five_variable_test_for_all_four_positions.md#main) · [核验](../experiments/handbook_20261223/nested_translation_and_endpoint_weights.py) · [English proof](#english)

<a id="main"></a>

令 $\gamma_4$ 为 1743 定义的四位置指数。用二进熵。记
$$
 X=(A,B,C,Z)=(X_0,X_1,X_2,X_3),\qquad F=B+C+Z-A,\qquad Y_i=X_i-U,
$$
$$
 h=H(U\mid X),\qquad s=H(A\mid F),\qquad 2t=H(X\mid A,F),\qquad d=s+2t.
$$
对 $x,y\in[\beta,2]$ 置 $w_0=y-2x/3,\ w_i=x/3$（$i>0$），
$C_w=\sum_i[(1-w_i)H(X_i)+w_iH(Y_i)]$。

**定理。** 对 $3/2\le\beta\le2$，下列三个断言等价。

1. $\gamma_4\ge\beta$。
2. 存在上述公共权和 $p,q\ge1/3$，满足
$$
 \boxed{\ \beta+p+2q=3,\qquad
 H(F)+\beta h+p s+2q t\le C_w\ }                                   \tag{1}
$$
对每个有限支撑整数律成立。
3. 存在同样满足尺度等式的 $p,q\ge1/3$，对每个非空有限集 $D\subset\mathbb Z$，记 $m(X)=|\bigcap_{i=0}^3(X_i-D)|$，有
$$
 \boxed{\displaystyle
 \sum_f\left(\sum_{a\in D}
   \left(\sum_{\substack{b,c,z\in D\\ b+c+z=f+a}}
              m(a,b,c,z)^{\beta/q}\right)^{q/p}\right)^p\le |D|^4 .} \tag{2}
$$

在 (2) 取整数区间，正比例的 $f,a$ 有阶数为 $|D|^2$ 的拆法，每种可取阶数为 $|D|$ 的平移。例如将 $f$ 限于 $|D|$ 附近，$a,b,c$ 限于区间中点附近，四处半宽均取 $|D|/40$。故 $\beta+p+2q\le3$ 必要。1751 单独恢复各列给 $p=q=1-x/3$，在 $x>\beta$ 时尚有 $x-\beta$ 的差额。

## 1　一次共同读数，再逐列恢复

设 $H(F)+\beta h\le C_w$ 对所有律成立，权固定。置
$$
 r=1-x/3,\quad b=\max(r,1-w_0),\quad L=3-\beta-b-2r=\min(x,y)-\beta .
$$
我们证明
$$
        H(F)+\beta h+b s+2r t+L\min(s,t,h)\le C_w .                \tag{3}
$$
先由 1751 式 (3) 得到不含最后一项的结论。若 $1-w_0>r$ 则先恢复 $A$，否则先恢复三个正号列。有限整数向量的版本由公共整数线性型保持所有有关读数得到。故此结论也能用于条件律并取平均。

设联合律有理，取六个长 $n$ 的独立准确频数类词，各自在其类上均匀，三个正号槽取六种排列。记总长 $N=6n$，用星号记拼接词。取固定素数 $Q>3$ 大于每个单字母的取值跨度，$m_0=\min(s,t,h)$，$k=\lfloor Nm_0/\log_2 Q\rfloor$，$R=k\log_2 Q$。取共同的随机 $k\times N$ 矩阵 $M$，模 $Q$ 上各元独立均匀，读取
$$
            T=(MA^*,MB^*,MC^*,MU^*).
$$
存在确定的矩阵同时满足
$$
 H(T\mid F^*)\ge4R-O(\log N),\qquad
 H(T\mid A^*,F^*)\ge3R-O(\log N).                                   \tag{4}
$$

具体地，给定 $F^*$，负号词均匀且候选数 $2^{Ns+O(\log N)}$。给定 $X^*$，平移词均匀且候选数 $2^{Nh+O(\log N)}$。独立取两份条件词，映射后碰撞概率对矩阵的平均分别至多为原碰撞概率加 $Q^{-k}$。给定 $A^*,F^*$，正号词的和已知，三列候选数 $2^{2Nt+O(\log N)}$。任给非零模组合 $uB^*+vC^*$，固定组合后剩下至多 $2^{Nt+O(\log N)}$ 份。因为 $(u,v,0)$ 的置换模全一向量张成二维，取两种置换构成基后再共同置换，条件熵次可加性给单组合的六段平均条件熵至少 $t$。频数类在每个像词上纤维等大，故得此计数。于是两个正号词对之差的秩为零、至多一的概率分别至多 $2^{-2Nt+O(\log N)}$、$2^{-Nt+O(\log N)}$，后者对有限个组合求和。秩为 $i$ 时压缩碰撞概率 $Q^{-ik}$，总平均至多 $Q^{-2k}N^{O(1)}$。

由熵大于等于碰撞熵并用 Jensen 不等式，以上三组条件熵的期望距各自上限 $R,2R,R$ 共差 $O(\log N)$，可同时固定。依次读取负号、两个正号、平移，逐步放宽条件即得 (4)。全部熵仍按整数词计，模运算只给出编号。

给定 $T$，和的熵至多损失 $O(\log N)$，条件平移熵至少为 $Nh-R-O(\log N)$。由 (4) 和 $H(T)\le4R$，
$$
 \begin{aligned}
 H(A^*\mid F^*,T)&\ge Ns-R-O(\log N),\\
 H(X^*\mid F^*,T)&\ge Nd-3R-O(\log N).
 \end{aligned}
$$
第二式用
$H(T\mid F^*,X^*)=H(MU^*\mid X^*)\ge R-O(\log N)$。
另一方面 $A^*,B^*,C^*$ 及其三份移后词的编号都是 $T$ 的非零线性组合，熵分别至少 $R-O(\log N)$。故平均右侧至多为 $NC_w-3R+O(\log N)$，用的是每一对权和为一。现在对给定 $T$ 的律用已得的不含末项的界，写 $b s+2r t=r d+(b-r)s$。除以 $N$ 并取极限即得 (3)，任意实概率再用连续性。

## 2　三个幂次取公共值

令 $\alpha,\lambda,\nu\ge0$ 且 $\alpha+\lambda+\nu=L$。可将 (3) 的最后一项换为
$\alpha h+\lambda s+\nu t$，三数对所有律共同选取。否则由单纯形紧性已有有限多个律不能同时满足。将它们在三个顶点的左减右排列成三列，用有限维极小极大定理得到某个律的混合权，使每列平均严格为正。近似为有理权，再按整数重数取独立乘积，三个量各自相加。这给一个律在三个顶点都违反，与 (3) 矛盾。$L=0$ 时直接取零。

若 $\gamma_4\ge\beta$，由 1743 第 3 节先选固定权。所得系数为
$$
      \beta'=\beta+\alpha,\qquad p'=b+\lambda,\qquad
                      q'=r+\nu/2,\qquad \beta'+p'+2q'=3 .
$$
若 $\beta'>\beta$，将所得不等式以系数 $\theta=\beta/\beta'$ 与
$H(F)+s+2t=H(X)\le\sum H(X_i)$ 插值。取 $p=\theta p'+1-\theta,\ q=\theta q'+1-\theta$，$x,y$ 同乘 $\theta$ 后仍在 $[\beta,2]$，因为 $\beta'\le\min(x,y)$。这证明 (1)。

对 (2)，每个记录上均匀取平移，给定 $f,a$ 按 $m^{\beta/q}$ 的比例取记录，给定 $f$ 按内和的 $q/p$ 次幂取 $a$，最后按相应的外层权取 $f$。零项跳过。则 (1) 左边恰为 (2) 左边的对数，右边至多 $4\log_2 |D|$。也可给每个读数独立的允许集，右边改为八个值数按 $C_w$ 的幂相乘。反向只留每个 $f$ 的最大项，应用 1743 式 (1)。$\square$

---

<a id="english"></a>

# Full scaling for nested translation moments at the unknown optimal exponent

Use base-two entropy. For $X=(A,B,C,Z)=(X_0,X_1,X_2,X_3)$ write $F=B+C+Z-A$, $Y_i=X_i-U$, $h=H(U\mid X)$, $s=H(A\mid F)$, $2t=H(X\mid A,F)$ and $d=s+2t$. Given $x,y\in[\beta,2]$ set $w_0=y-2x/3$, $w_i=x/3$ for $i>0$, and $C_w=\sum_i[(1-w_i)H(X_i)+w_iH(Y_i)]$.

**Theorem.** For $3/2\le\beta\le2$ the following are equivalent.

* The four-position exponent of [1743](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#english) satisfies $\gamma_4\ge\beta$.
* Some such weights and some $p,q\ge1/3$ satisfy $\beta+p+2q=3$ and
$$
             H(F)+\beta h+p s+2q t\le C_w                           \tag{5}
$$
for every finitely supported integer law.
* For some $p,q\ge1/3$ with $\beta+p+2q=3$, (2) holds for every finite nonempty $D\subset\mathbb Z$, with $m(X)=|\bigcap_i(X_i-D)|$.

For an interval of $n$ integers starting at one, restrict $f$ to within $n/40$ of $n$ and $a,b,c$ to within $n/40$ of the midpoint. The resulting $z$ lies in the interval and each record has $\Omega(n)$ translations. This forces $\beta+p+2q\le3$.

**Proof.** Assume the universal inequality without $s,t$ in (5) at fixed weights. Put $r=1-x/3$, $b=\max(r,1-w_0)$, $L=3-\beta-b-2r=\min(x,y)-\beta$. By [1751, equation (3)](1751_mixed_moments_counting_every_decomposition_in_four_translated_columns.md#english) we may add $b s+2r t$ to the left. Recover $A$ first if $1-w_0>r$ and the three positive slots first otherwise. Finite vector laws reduce to scalars by a common integer linear form preserving all the finite distinctions. We show that one may add a further $L\min(s,t,h)$.

Start with a rational law. Use six independent words uniform on their exact joint type classes of length $n$, permuting the positive slots in all six ways. Stars denote concatenation, $N=6n$. Fix a prime $Q>3$ larger than the alphabet spans, let $k=\lfloor N\min(s,t,h)/\log_2 Q\rfloor$, $R=k\log_2 Q$, and use a uniform $k\times N$ matrix $M$ over this field. One can fix $M$ so that for $T=(MA^*,MB^*,MC^*,MU^*)$ both estimates (4) hold.

Indeed, given $F^*$, the negative word is uniform with $2^{Ns+O(\log N)}$ choices. Given $X^*$, the translation word is uniform with $2^{Nh+O(\log N)}$ choices. In each case the expected collision probability after mapping is at most the original one plus $Q^{-k}$. Given $A^*,F^*$, the three positive words have known sum and $2^{2Nt+O(\log N)}$ possibilities. Fixing any nonzero combination of $B^*,C^*$ leaves at most $2^{Nt+O(\log N)}$ possibilities. In fact the permutations of $(u,v,0)$ for $(u,v)\ne0$ span the quotient by the all-ones vector, by taking differences under transpositions. Two of them form a basis there and still do after any common permutation. Subadditivity gives average conditional entropy at least $t$ for a single combination. Type classes have equal fibers over each image type, which proves the count. For two independent conditional draws the difference pair has rank zero with probability at most $2^{-2Nt+O(\log N)}$ and rank at most one with probability at most $2^{-Nt+O(\log N)}$ by a finite union bound. Rank $i$ gives collision probability $Q^{-ki}$, so the mean is at most $Q^{-2k}N^{O(1)}$. The collision entropy bound and Jensen's inequality give a simultaneous choice with total deficit $O(\log N)$ from $R,2R,R$ for the three conditional entropies. The chain rule yields (4).

Conditioning on $T$ loses $O(\log N)$ from the output entropy and at most $R$ from the conditional translation entropy. The remaining $s,d$ are at least $Ns-R-O(\log N)$ and $Nd-3R-O(\log N)$ respectively. For the first use the second estimate in (4), for the second use $H(T\mid X^*)\ge R-O(\log N)$. Each of the first three original and shifted words has an index given by a nonzero linear combination of $T$, hence of entropy at least $R-O(\log N)$. Their three weight pairs sum to three. Apply the preliminary inequality conditionally, writing $b s+2r t=r d+(b-r)s$. The right side drops by at least $3R-O(\log N)$. Divide by $N$ and pass to the limit, then use continuity. This proves (3).

Replace the last term in (3) by $\alpha h+\lambda s+\nu t$ for common nonnegative coefficients summing to $L$. If no choice works, compactness gives finitely many conflicting laws. Finite minimax applied to their excesses at the three vertices gives a mixture with positive average excess at every vertex. Approximate by rational mixing weights and take independent products with the corresponding multiplicities. Additivity contradicts (3).

Now $\gamma_4\ge\beta$ gives initial weights by [1743](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#english). We have reached $\beta'=\beta+\alpha$, $p'=b+\lambda$, $q'=r+\nu/2$ with $\beta'+p'+2q'=3$. Interpolate with $H(F)+s+2t=H(X)\le\sum H(X_i)$ using weight $\theta=\beta/\beta'$ on the new inequality. Both $x,y$ scale by $\theta$ and stay in $[\beta,2]$ since $\beta'\le\min(x,y)$. The other two coefficients stay at least $1/3$.

For (2) take translations uniformly given a record, records proportionally to $m^{\beta/q}$ given $f,a$, negative slots proportionally to the inner sum raised to $q/p$ given $f$, and outputs proportionally to their outer summands. Skip zeros. The left side of (5) is the logarithm of the left side of (2). The right side is at most $4\log_2|D|$. Separate allowed sets for the eight readings give the corresponding weighted product of sizes. Conversely, keep just the largest term for each output and apply 1743. $\square$
