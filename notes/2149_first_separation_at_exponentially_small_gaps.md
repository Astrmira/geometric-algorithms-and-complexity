# 2149　分开处的差也可以指数小，匹配总数仍只付一次对数乘局部秩

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1911](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md) · [1914](1914_the_sharp_square_root_polynomial_degree_for_stopped_pair_readouts.md) · [2143](2143_first_differences_with_separate_parameters_for_each_pair.md) · [2148](2148_sampled_log_volume_for_two_nearly_equal_rows.md) · [有限核验](../experiments/handbook_20261223/sampled_log_volume_and_direction_recovery.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同一位置的不同版本

有 $N\ge2$ 个位置，每处有一张非空有限表，每项是一份长度为 $k\ge1$ 的实向量 $z(f)$，各分量模至多一。表项总数记为 $n$。在第 $i$ 轮的位置匹配中，每个端点任选本处一份表项。一对所取的 $f,g$ 满足
$$
 |z_j(f)-z_j(g)|\le\tau\quad(j<i),\qquad
                    |z_i(f)-z_i(g)|\ge\rho,\qquad 0<\rho\le1.
$$
记端点集为 $M_i$。虽不比较后续分量，所有分量都要有界。设
$$
 J=\ln(512N),\qquad D=\lceil24 J\rceil,\qquad
 \Lambda=20 D\ln(8(n+k)/\rho),\qquad \tau\le e^{-2\Lambda}.
$$
以 $r_p(d)$ 表示全部总次数至多 $d$ 的单项式在位置 $p$ 的整张表上的求值秩，含常数。

**定理。** 有绝对常数 $C$ 使
$$
                     \sum_i |M_i|\le C J\sum_p r_p(D).               \tag{1}
$$
可以只留有匹配的轮和实际用过的表项，未用位置也可删去。允许一个位置在同一轮作 $b_p$ 个端点时，给它 $b_p$ 个副本，各放同一张表，右端按副本数乘各自的秩，$N,n$ 也按副本重算。若两端在同一位置，要占两个不同副本。

和 [1911](1911_projection_growth_for_pairs_with_approximately_equal_prefixes.md) 相比，本篇把 $\rho$ 的费用移入前缀精度。和 [2143](2143_first_differences_with_separate_parameters_for_each_pair.md) 相比，允许非零的前缀误差。即使 $\rho=\exp(-N^\delta)$，只要 $n+k$ 是 $N$ 的多项式，所需 $\ln(1/\tau)$ 也只有 $O(N^\delta\ln N)$，这里 $\delta>0$ 固定。只读到停止处且后续分量可无界的模型见 [1914](1914_the_sharp_square_root_polynomial_degree_for_stopped_pair_readouts.md)。

<a id="s2"></a>

## 2　给单项式乘同一个倍数

用 [2148](2148_sampled_log_volume_for_two_nearly_equal_rows.md) 的记号。设 $V_{j,d}$ 为前 $j$ 个分量的全部总次数至多 $d$ 的单项式矩阵，所有列乘 $e^\Lambda$，每处先只取一份。每轮使用本轮所选的版本，未配对处随意选定，整个次数范围保持选择不变。对 $1\le d\le D$ 取
$$
        X=V_{i-1,d-1},\quad W=V_{i-1,d},\quad
        Y=V_{i,d}.
$$
先只在 $W$ 后附上 $Z=\operatorname{diag}(z_i) X$。对应两行的旧单项式之差各至多 $e^\Lambda D\tau$。单项式数至多 $(k+1)^D$，故 $\|W_p-W_{\bar p}\|_2\le1$。取 $c_p=z_i(f)-z_i(g)$，也有
$\|Z_p-Z_{\bar p}-c_p X_p\|_2\le1$。因添列使 $G_V,G'_V$ 都不减，[2148 式 (3)](2148_sampled_log_volume_for_two_nearly_equal_rows.md#s2) 对完整的 $Y$ 成立。以下置 $g_{i,d}=G_Y-G_W$。

在 $[a,b]=[1/(64N),8]$ 上用 $dt/t$ 积分。所有 $l_V$ 都在 $[0,5\Lambda]$，抽空集时至少 $2\Lambda$，抽过本标号时至多 $\ln 2$。因而
$$
 \int_a^b\big(F_{X,M_i}(t/2)-F_{X,M_i}(t)\big)\frac{dt}t
       \ge \Lambda |M_i| .                                         \tag{2}
$$
事实上积分等于 $[a/2,a]$ 与 $[4,8]$ 上两段之差。前段抽空的概率至少 $63/64$，后段没抽到本标号的概率至多 $e^{-4}$，且
$(2\Lambda\cdot 63/64-5\Lambda e^{-4}-\ln 2)\ln 2\ge\Lambda$。

[2148 式 (3)](2148_sampled_log_volume_for_two_nearly_equal_rows.md#s2) 的常数损失积分至多 $\Lambda|M_i|/4$。将 $F_W-F_X$ 从次数一加到 $D$，在本轮的 $M_i$ 上望远镜相消，积分和至多 $5J\Lambda |M_i|$。最后用
$$
       \int_a^b g'(t)\frac{dt}t
                 \le \frac{g(b)}b+\int_a^b g(t)\frac{dt}{t^2}.
$$
把以上代入 (2)，由 $D\ge24J$，得
$$
 \frac{D\Lambda}2\sum_i |M_i|
    \le \sum_{d=1}^D\sum_{i=1}^k\left(
        2g_{i,d}(b)/b+4\int_a^b g_{i,d}(t)\frac{dt}{t^2}\right).    \tag{3}
$$

<a id="s3"></a>

## 3　每轮换版本以后的求和

固定 $d$ 和抽到的多重集 $S$。用 [2148 式 (5)](2148_sampled_log_volume_for_two_nearly_equal_rows.md#s3) 将每个位置的整张表按抽到的次数加入，每一轮的行列式对数差只会增大。现在所有轮都在同一份扩充样本上，差之和至多为最终矩阵的 $R$。

对位置 $p$ 整张表只取一遍，$R$ 至多为 $5\Lambda r_p(d)$，因为秩至多 $r_p(d)$，Gram 矩阵的最大特征值至多 $ne^{2\Lambda}(k+1)^D$。逐表逐次相加，同一行在已有样本上的增量不高于从空集开始加该表时的对应增量。因此
$$
             \sum_i g_{i,d}(t)\le 5\Lambda t \sum_p r_p(d).
$$
代入 (3) 得 (1)。证毕。

若在各位置把整表单项式矩阵（未放大）近似到秩 $r_p$，Frobenius 误差至多 $\epsilon_p$，同样的证明允许在 (1) 中用
$$
                  r_p+e^{2\Lambda}\epsilon_p^2/(5\Lambda)
$$
代替 $r_p(D)$。只需在本节用尾部奇异值平方和至多 $e^{2\Lambda}\epsilon_p^2$。
