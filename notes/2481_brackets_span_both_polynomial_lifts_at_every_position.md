# 2481　沿提升曲线的切向场和交换子，在每个位置张满

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md) · [2480](2480_simultaneous_cycle_tests_at_all_critical_exponents.md) · [有限核验](../experiments/handbook_20261223/brackets_partitions_and_merging_of_flag_potentials.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两边的曲线

沿用 [2480](2480_simultaneous_cycle_tests_at_all_critical_exponents.md#s1) 的记号，暂不要求规模与矩形界。提升两端为 $P=(x,y,u)$ 和 $L=(s,b,v)$。行 $L$ 给出点空间中的曲线
$$
       t\longmapsto(t,b+st,v+\mathbf f(t,s,b)).                    \tag{1}
$$
在点空间位置 $P$ 指定斜率 $s$，沿过此点的 (1) 微分，对应的向量场为
$$
 \begin{split}
   D(s)&=\partial_x+s\partial_y+
                    (X\mathbf f)(x,s,y-sx)\cdot\partial_u
                          =\sum_{j=0}^{J}s^j D_j,\\
   D_0&=\partial_x+C_0\cdot\partial_u,\qquad
   D_1=\partial_y+C_1\cdot\partial_u,\qquad
   D_j=C_j\cdot\partial_u\quad (j\ge2).
 \end{split}                                                       \tag{2}
$$
这里 $X$ 是固定 $s,b$ 后的 $\partial_x$，先微分后代入。$C_j$ 只看 $(x,y)$，可取 $J=4d+2$ 并补零。

换到对偶坐标
$$
      (\hat x,\hat y,\hat u)=(s,-b,v),\qquad
      (\hat s,\hat b,\hat v)=(x,-y,u),\qquad
      \widehat{\mathbf f}(t,l,c)=-\mathbf f(l,t,-lt-c).
$$
此时仍用 (1)、(2)。原精确关系变成对偶精确关系。若两条原关系的误差至多 $e^{-Wm^\rho}$ 且坐标模至多 $\exp(Wm^{o(1)})$，对偶误差至多为原误差乘 $\exp(Wm^{o(1)})$，由一元中值定理即得。对偶多项式次数至多 $2d$。

<a id="s2"></a>

## 2　漏掉的分量由交换子给出

从 $C_j$ 取全部 $j\ge2$，再取
$$
            C_*=\partial_x C_1-\partial_y C_0 .
$$
每个向量 $C$ 对应的竖向场 $E=C\cdot\partial_u$ 都可用 $D_j$ 或 $[D_0,D_1]$ 给出。对其作 $\operatorname{ad}(D_0)^h\operatorname{ad}(D_1)^k$，得到
$$
                    (\partial_x^h\partial_y^k C)\cdot\partial_u . \tag{3}
$$
这是因为所有系数均与 $u$ 无关。

**引理。** 对原坐标和对偶坐标，在任一坐标模至多 $\exp(Wm^{o(1)})$ 的位置，普通一阶偏导数都可以表示为 $D_0,D_1$ 和 (3) 在该点的线性组合，$h+k\le J$。所用系数绝对值之和至多 $\exp(Wm^{o(1)})$。

先看一个标量多项式。若所有 $C_j$（$j\ge2$）与 $C_*$ 恒为零，存在多项式 $H$ 满足 $H_x=C_0,\ H_y=C_1$，沿折线积分即可。于是 $f(x,s,b)-H(x,b+sx)$ 沿 $x$ 微分为零，只依赖 $s,b$。反向也成立。对偶时点、行函数互换，符号取负，仍有同一判据。由 [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#basis)，限制在原来的 $\mathcal B_d$ 张成空间后，这两种从标量到全部 $C$ 系数的映射各自都是单射。

两映射矩阵均为整数矩阵，边长 $d^{O(1)}$（允许常数因子），元素模至多 $\exp(O(d\ln(2d)))$。取非零满列阶子式，其绝对值至少一，余子式估计给出左逆范数至多 $\exp((2d)^{O(1)})$。再用该点的 Taylor 公式从 (3) 的系数恢复各 $C$ 的系数，代价至多 $\exp(Wm^{o(1)})$。把所得左逆再左乘 $\mathbf f$ 的原系数阵的转置（原向量排成列）。由列正交归一，得到全部 $\partial_{u_j}$。最后从 $D_0,D_1$ 减去竖向分量即可。$\square$

<a id="s3"></a>

## 3　只需多项式数量的复合微分

对 (3) 用
$$
       (\operatorname{ad} A)^h B
         =\sum_{l=0}^h(-1)^l\binom hl A^{h-l}B A^l .
$$
先后展开两组，再把 $[D_0,D_1]$ 展成两项。每个 (3) 至多 $2(h+1)(k+1)$ 项，每项是长至多 $J+2$ 的算子串，系数绝对值之和至多 $2^{J+1}$。列出所有用到的串及每个串的全部后缀，连同空串，总数为 $(2d)^{O(1)}$。这样做能在次数随表增长时仍把需检验的多项式数量控制住。
