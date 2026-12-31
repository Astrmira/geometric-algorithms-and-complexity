# 2453　把辅助多项式的各阶偏导放在同一列，沿行只需避开一个多项式的根

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2369](2369_complex_polydiscs_from_separated_stars.md) · [2452](2452_stable_row_interpolation_below_fourth_power_size.md) · [有限核验](../experiments/handbook_20261223/weighted_jets_multilevel_gluing_and_ordered_spectral_growth.py)

<a id="main"></a>

<a id="s1"></a>

## 1　小值与梯度之间的尺度

用 [2452 式 (2)](2452_stable_row_interpolation_below_fourth_power_size.md#s3) 的图、列和精度。以下把 $\exp(Wm^{o(1)})$ 的上界简记为 $B$，可逐次放大，包括取 $m^{o(1)}$ 次幂，$B$ 也支配所有固定的 $m$ 的幂。各行选取达到误差的多项式 $q_i$。同行插值给 $\|q_i\|_{\rm coeff}\le B$。写
$$
             Z_p=(x_p,y_p,z_p),\qquad C_i(t)=(t,s_it+b_i,q_i(t)).
$$
取固定正数
$$
              c<\lambda,\qquad c+\lambda<\sigma'<\sigma,\qquad
              r=\exp(-Wm^\lambda).
$$
在一批点上给同一个三元实多项式 $F$，次数 $D\le m^{c+o(1)}$，系数最大模为一。要求这批点均满足
$$
                          |F(Z_p)|\le\exp(-Wm^{\sigma'}).
$$
只讨论非空批，所以 $D\ge1$。在三个变量上取通常的偏导，多重指标记为 $\nu$。令
$$
 V=(r^{|\nu|}\partial^\nu F)_{|\nu|\le D},\qquad
                 L_p=\|V(Z_p)\|_2,\qquad J_p=DV(Z_p).
$$
平移回原点，用 Taylor 展开比较系数，得
$$
 L_p\ge r^D\exp(-Wm^{c+o(1)})
           \ge\exp(-Wm^{c+\lambda+o(1)}),\qquad
                \|J_p\|_{\rm Frob}\ge L_p/(2r).                    \tag{1}
$$
第二式因为除 $F$ 自身外每个分量至少在 $rJ_p$ 中出现一次，$F(Z_p)=o(L_p)$。所有 $r^k\partial_z^k V$ 都由 $V$ 的分量移位、补零得到，固定 $k$ 时没有重复分量。这个事实也控制高阶的纵向偏导。

<a id="s2"></a>

## 2　每次遇见一批点要丢掉多少旗

对这批点的每条邻行 $i$，看一元实多项式
$$
                         g(t)=\sum_\nu V_\nu(C_i(t))^2 .
$$
它非零，因为至少有一个最高阶偏导是非零常数。次数至多 $2Dd$。在这条行的这一批里，删去 $x_p$ 距某复根不足 $e^{-W}/4$ 的旗，至多 $m^{c+\eta+o(1)}$ 面。剩余旗满足，对 $0\le j,k\le d+2$，
$$
 \left\|[T^j]\,r^k\partial_z^k V
 \big(x_p+T,y_p+s_i T,z_p+q_i(x_p+T)-q_i(x_p)\big)\right\|_2
                                      \le B L_p .                  \tag{2}
$$

先在 $C_i(x_p+T)$ 上算。由根分解，实区间 $|T|\le e^{-W}/(100(1+Dd))$ 上 $g(x_p+T)\le2g(x_p)$。因此区间内向量范数至多中心的两倍。要控制各分量的 Taylor 系数，先缩放到 $[-1,1]$。一个次数至多 $n$、模至多 $M$ 的多项式写为 $\sum_{h=0}^n a_h T_h$，其中 $T_h(\cos t)=\cos(ht)$。余弦正交给 $|a_h|\le2M$，又 $|\sin(ht)|\le h|\sin t|$，故导数模至多 $2M(n+1)^3$。重复 $j$ 次并还原区间，代价至多 $B$。利用分量移位并对至多 $(D+1)^3$ 项求范数即可。

把曲线的后两个坐标分别平移常数至通过 $Z_p$，每项系数及中心值的改变量都至多
$$
                    \exp(-Wm^\sigma+Wm^{c+o(1)}) .
$$
事实上，展开 $D$ 次乘积，单项式替换的系数和至多 $B^D$，偏导的阶乘因子至多 $D!$。这个改变量由 (1) 可忽略，得 (2)。

<a id="s3"></a>

## 3　在全批只选一个标量方程

以下只保留有至少 $d+2$ 条剩余邻行且可使其斜率两两相隔 $e^{-W}$ 的点。删点总数在 [2456](2456_a_tree_of_low_degree_cuts_for_lifted_points.md#s2) 统一结算。向量 $v_i=(1,s_i,q_i'(x_p))$ 满足
$$
                          \|J_p v_i\|_2\le B L_p .
$$
用两条分开的斜率解出 $J_p$ 的前两列，它们的模至多 $B(L_p+\|\partial_z V(Z_p)\|_2)$。由 (1)，且 $rB=o(1)$，得 $\|\partial_z V(Z_p)\|_2\ge L_p/(Br)$。

可取本批共用的实单位向量 $u$，使 $f=u^\top V$ 满足
$$
                        |f_z(Z_p)|\ge L_p/(Br)                      \tag{3}
$$
对所有余点同时成立。可先独立均匀选各分量于 $[-1,1]$。在内积中固定除最大权重外的分量，内积小于目标向量长度的 $m^{-C}$ 倍的概率至多 $m^{-C}(D+1)^{3/2}$。点数为多项式量级，取大常数 $C$，归一后仍只付多项式因子。由柯西不等式，(2) 对同一个 $f$ 也成立。

选取 $f$ 时没有选代数根，也没有要求 $F$ 的约化零集在任一点光滑。以下使用的是各点自己的水平 $f(Z_p)$。
