# 2097　用末层的奇偶性支付全部前缀的平方位置

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1779](1779_a_truncated_cube_for_one_rotating_positive_slot.md) · [1791](1791_five_monomials_from_a_private_interval_for_the_slope_tag.md) · [1794](1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md) · [2022](2022_unbalanced_slot_compensation_and_period_three_uniqueness_for_planar_lower_bounds.md) · [2093](2093_optimal_rotation_and_stability_for_three_gaussian_prefix_columns.md) · [2094](2094_attaining_the_critical_three_phase_rate_in_the_planar_lower_bound.md) · [有限核验](../experiments/handbook_20261223/terminal_parity_and_ordinary_positions.py)

<a id="main"></a>

下文引用中，B 指[笔记 2093](2093_optimal_rotation_and_stability_for_three_gaussian_prefix_columns.md)、C 指[笔记 2094](2094_attaining_the_critical_three_phase_rate_in_the_planar_lower_bound.md)。

[笔记 2093](2093_optimal_rotation_and_stability_for_three_gaussian_prefix_columns.md) 解出用同一份预算同时约束普通读数和平方读数时的增长率。[笔记 2094](2094_attaining_the_critical_three_phase_rate_in_the_planar_lower_bound.md) 把它接回平面。这里改变最后一个尚未平移的词。改变后，每个短前缀都能为平方读数多提供一个指数因子，先前预算的最优值便可以越过。

记 $\beta=\beta_G,\ r=1-\beta/3,\ \mathcal E=-r\ln r-(1-r)\ln(1-r)$。令 $\tau$ 为第三节指定的数，置
$$
 X=\log_2\log_2 R,\qquad
 \xi_0=1+\frac{13\beta}{12}+\frac{\mathcal E}{\ln\tau},\qquad
 G_0(R)=\frac{(\log_2 R)^4}{X^\beta(\ln X)^{\xi_0}} .
$$
**定理 1。** 沿用 v5.5 第六章的最坏样本及整数方格记号，有
$$
 f_2(R)\gtrsim R G_0(R),\qquad
 F_2(R,b_*)\gtrsim R\min\{b_*,G_0(R)\}\quad (b_*\ge C\log_2 R).
$$
可以取一般位置。用整数区间运算得到
$$
 \begin{aligned}
 2.282177346022373 &<\tau<2.282177346022376,\\
 3.888861240964498 &<\xi_0<3.888861240964500 .
 \end{aligned}
$$
相较于 [笔记 2022](2022_unbalanced_slot_compensation_and_period_three_uniqueness_for_planar_lower_bounds.md) 中的 $3.888865079344\ldots$，这是三重对数上的改进。下界的 $R$ 次幂仍为一。后文也会给出去掉平方约束后的连续前缀预算的最优性证明。它只约束该预算。

<a id="s1"></a>

## 1　同一个标签，普通读数能找回它，平方读数会把它藏起来

仅改动末层的一个特殊盒。设特殊正号槽为 $z$，另两正号槽为 $b,c$，平方位置取 $2c-t$。取整数 $m\ge2,\ 1\le d<m,\ k=\lfloor m/2\rfloor$，记
$$
 A=\sum_{h=0}^d\binom mh,\quad B=\sum_{h=0}^{d-1}\binom mh,\quad
 D=\sum_{h=0}^d h\binom mh,\qquad N=\binom mk .
$$
从 $\{1,\ldots,m\}$ 中取 $L,i,H$，其中 $|L|\le d,\ i\in L,\ |H|=k,\ i\notin H$。置
$$
 w=2\mathbf1_L,\quad u=2\mathbf e_i,\quad v=\mathbf1_H,\qquad
             a=b=t=u,\quad z=w,\quad c=u+v .
$$
在短前缀上此盒的平移为零，在末层为 $u$。

**引理 2。** 两码 $F=b+c+z-a$ 与 $I_*=F-a+t$ 分别区分全部记录。记录数为 $D\binom{m-1}k$。所用的值数满足

| 位置 | 尚未平移 | 平移 $u$ 后 |
| --- | ---: | ---: |
| $a,b,2a-t$ 各自 | $m$ | $1$ |
| $z$ | $\le A$ | $B$ |
| $c$ | $m\binom{m-1}k$ | $N$ |
| $2c-t$ | $\binom m{k+1}$ | $N$ |

**证明。** 两码都等于 $w+u+v$。逐坐标看奇偶性可读出 $v$。减去它后，唯一一个等于四的坐标标出 $i$，余下恢复 $L$。读数 $c$ 的唯一一个二也标出 $i$。但是
$$
                   2c-t=2(\mathbf e_i+\mathbf1_H)
$$
只给出一个 $k+1$ 元集。每个这样的集合都能取到，而且看不出何者为标记。其余读数由代入得到。证毕。

若 $d=\lfloor rm\rfloor$，则 $D/(m A)=r+O(1/m)$，$B/A=r/(1-r)+O(1/m)$，由笔记 1779 的二项式求和直接得到。把 $c$ 槽的原位预算记为 $mN$，其它槽用上表原预算。相对于只用二进词 $w$ 的盒，增加的记录因子为
$$
       \binom{m-1}k=\frac{m-k}{m}N\ge N/2.
$$
这支付了原位预算增加的 $N$，至多损失常数二。尚未平移时，平方读数只需要 $N$，比它所在的 $c$ 槽的预算少一个因子 $m$。平移后两个读数的预算都是 $N$。这里仅在末层用一次，没有每层相乘的常数损失。

例如 $m=6,\ L=\{2,5\},\ i=2,\ H=\{1,4,6\}$ 时，两码都是 $(1,4,0,1,2,1)$。平方读数是 $(2,2,0,2,0,2)$，四个二中任一个都能作标记。这个差别使同一次末层改动可以用于此前的每个短前缀。

同一编码不能让普通读数也省掉因子 $m$。固定一个大小为 $d$ 的 $L$ 后，$F-w=c$，由单射性至少要有 $d\binom{m-1}{k}$ 个不同的 $c$。当 $d=\lfloor rm\rfloor$，这个数与 $mN$ 同阶。这一限制只用到了该盒的固定 $w$ 以及 $b=a$。

<a id="s2"></a>

## 2　为何只要一个未平移的盒

暂用笔记 2094 的记号。三列按最近成为特殊槽的次序从新到旧编号 $0,1,2$，$l$ 为实际平方槽 $c$ 的当次编号。取同一组回归系数 $a_0,a_1,a_2$、剩余方差 $v$ 及三个速率 $P,H,Y_j$，具体见第三节。每次按当前列序放置回归系数。令
$$
 \mu=\Sigma a,\quad u=v+a^\top\mu,\quad
 y_j=1+u-2\mu_j,\quad y'_j=1+u/4-\mu_j,\quad
                  \delta_j=\tfrac12\ln(y'_j/y_j).
$$
短前缀不再要求 $3u\ge4\mu_l$。笔记 2094 第二节的所有记录、同余与平移计数保持。只需把式 (2) 之后对 $2Z+D'-U_h$ 的上界改为
$$
              O(2^n)E_3\,y_{hl}^{h/2}\exp(3h^{7/8}+\delta_l h) .      \tag{1}
$$
这里 $y_{hl}$ 表示按该次列序放置后实际平方槽的移后方差。确实，已动部分的球的模方上界是 $4hy'_l+O(h^{3/4})$，未动部分照旧。用这两个球直接计数即可。末点仍用原末点参数和严格的平方余量。

由第三节有 $\max_j\delta_j<0.00130$。安排最后一个短前缀刚好让 $c$ 作特殊槽，令最久未用的正号槽为 $z$。这只需在循环开始时选定初始顺序。用 C 第三、四节的递推及末层尺寸，三相位倍率均取 $\tau$，使
$$
                m=m_{s,z},\quad 0.24n<\ln m<0.25n,\qquad
                         h_g<0.70n .
$$
该末层盒改用引理 2。由于 $m^{-1}\exp(\delta_l h)\le\exp(-0.23 n)$ 对所有短切点成立，式 (1) 的额外损失在每一次都已被支付。不同切点计位置时求的是并集，逐个切点都可使用同一未动盒的值数上界。末层使用的 $N$ 倍预算将由 $N/2$ 倍以上的记录支付。

<a id="s3"></a>

## 3　不带平方限制的公共临界点

取笔记 2093 第一节的 $\Sigma,w$，删除预算 (1) 的最后一个不等式。仍允许任意非线性、向量值的平移及自由区间。把 $\tau,\kappa,t_0,a_0,a_1,a_2,v$ 依次作为七个未知量，定义
$$
 \begin{aligned}
 P&=\tfrac12\ln u-\tfrac14\ln w,&
 H&=\tfrac12\ln v-\tfrac14\ln w,&Y_j&=\tfrac12\ln y_j,\\
 d_j&=\tau^{-j}/(1-\tau^{-3}),& D&=\sum_jd_j,\\
 \alpha&=u(1-\sum a_j)/v,&\lambda_j&=y_j a_j/v .
 \end{aligned}
$$
用下列七式指定临界点，
$$
 \begin{aligned}
 D&=\kappa P,& D-d_j&=t_0+\kappa Y_j\quad(j=0,1,2),\\
 \tau&=t_0+\kappa H,& \sum_j\lambda_j&=1,\quad
                   H=\alpha P+\sum_j\lambda_jY_j .                 \tag{2}
 \end{aligned}
$$
七个数依次近似为
$$
 (2.2821773460,\ 4.7586475870,\ 1.4820777537,\
 0.3532476483,\ 0.1238337762,\ 0.0031040121,\ 0.3710210298).
$$
准确取 [复算程序](../experiments/handbook_20261223/terminal_parity_and_ordinary_positions.py) 中七个中心的半径 $10^{-15}$ 闭盒内的解。沿用 [复算程序](../experiments/handbook_20261223/critical_rotation_and_support_weights.py) 的整数区间运算，以导数矩阵包围中点的有理逆作校正，中心位移小于 $10^{-17}$，盒内校正映射导数的无穷范数小于 $10^{-10}$。因此有唯一的盒内实根。脚本同时核验第一节至本节所用的数值不等式，包括
$$
 0.00129<\delta_0<0.00130,\quad \delta_1,\delta_2<0,\quad
 0.37<P<0.38,\quad 0.16<H<0.18,\quad v>0.37 .
$$
故若仍坚持逐个高斯前缀自身消化平方，第一种列序就会失败。

**命题 3。** 取消平方限制后的连续预算，任意 $g$ 步的总量满足
$$
                \|s^{(g)}\|_1\le C\tau^g(1-10^{-4})^b
                                      \|s^{(0)}\|_1 ,
$$
其中 $b$ 为没有更新最旧列的次数。循环更新最旧列可实现逐步乘 $\tau$。

**证明。** 取笔记 2093 第三节的证明，令 $\eta=\zeta=0$。第一项和三个正号观测的权为 $\alpha,\lambda_j$。由 (2) 在切点有 $M e_4=e_4$，其它特征值之和为 $\alpha<1$，故该节的投影不等式给所有试验
$$
              H_{\rm test}\le \alpha P_{\rm test}
                                      +\sum_j\lambda_j Y_{{\rm test},j}.
$$
由于 $\alpha>\max\lambda_j$，将预算加权得 $x\le f s$，其中 $f_j=1+\alpha-\lambda_j$。有
$$
 f\in(1.09,1.11)\times(1.47,1.49)\times(1.77,1.79).
$$
恒选最旧列的更新矩阵 $A$ 的第一行为 $f+(0,0,1)$，后二行为 $(1,0,0),(0,1,0)$。(2) 给 $A d=\tau d$，取试验权 $\kappa$、自由区间 $t_-=t_0$ 即可取等。归一化的左特征向量为
$$
           p=(1,\tau-f_0,(1+f_2)/\tau)
                    \in\{1\}\times(1.179,1.180)\times(1.216,1.217).
$$
若更新为第 0 或第 1 列，其对 $p$ 的差向量依次为
$$
     (1-p_1,p_1-p_2,p_2-1),\qquad(0,1-p_2,p_2-1).
$$
二者分别逐项小于 $(-0.17,0,0.23)$ 和 $(0.0001,-0.216,0.222)$。因此 B 第四节从式 (7) 开始的覆盖及势函数证明原样适用，得到命题。这里 $p$ 无须随平方槽改变。证毕。

<a id="s4"></a>

## 4　重新计算末层预算与整数投影

按 C 第三节倒推 $x_g=0.16(1-\tau^{-3})n$，$x_{i+1}=\tau x_i-4x_i^{15/16}$。取
$$
        h_i=\lfloor\kappa x_i-x_i^{15/16}\rfloor,\quad
        T_i=\lfloor e^{t_0 x_i-x_i^{15/16}}\rfloor,\quad
                         m_i=\lceil e^{x_i}\rceil .
$$
固定首层下限充分大时，$g=\ln n/\ln\tau+O(1)$，相邻切点之比满足 C 的条件，$0.69<h_g/n<0.70$。由 (2)，C 第三节处理历史和的单侧下界、普通读数及负号读数的费用逐项不变。第二节已处理多出的平方费用。特别是 $M_i\ge m_{i+1}e^{x_i^{15/16}}$ 和 $M_g>e^{0.33n}$ 均保留。

沿用 C 的实际历史和取末层三词尺寸和 $T_s$，把引理 2 中特殊槽的原位单词数记作 $A$。在 C 的 $A(z)$ 中此处只用 $A$，不再用四进盒的 $2^m A$。单独在 $c$ 槽增加 $N$ 倍，得
$$
 J_-=m_{\rm all}R_*,\qquad
 J_j=A(j)E'_j\frac{m_{\rm all}}{m(j)}N^{\mathbf1_{j=c}},\qquad
                        J=\lceil\max_i J_i\rceil .
$$
这里 $m_{\rm all}$ 是 C 记为 $m$ 的所有词长乘积，包含末层 $z$ 盒的长度 $m$。其余字母依 C。每个预算内包含普通位置、所属平方位置及其全部平移，允许固定倍数。给每槽私有区间补齐之前，记录数与
$$
           2^n S_* R_* m_{\rm all}\,r^g N\prod_j A(j)
$$
相差固定倍数。确实引理 2 改变后的 $D/(mA)$ 仍与 $r$ 可比，$\binom{m-1}k/N$ 在 $[1/2,1]$ 中。移后特殊槽的比 $B/A$ 也同原来一样。因此 $N$ 在记录和预算的乘积中约去。用 C 第四节的计算，
$$
 \frac{J^4}{S}\lesssim n\, e^{n\beta D_*}r^{-g},\qquad
             M\asymp n^{-13/12} e^{nD_*+g\chi/3}.                   \tag{3}
$$

**整数压缩的规模。** 由 $k=\lfloor m/2\rfloor$ 有 $\ln N=\Theta(m)$，且 $\ln A=\Theta(m)$。其余每一列原有词位总数为 $O(m)$，高斯部分的对数规模 $O_A(n\ln n)$。故 $\ln J\asymp m$。与 C 相同，$\ln J_-=O_A(n)$，$\ln S=4\ln J+O_A(n)$，负号槽私有长度为 $S^{1/4-o(1)}$。这给出笔记 1791 的五个标记所需的长度。引理 2 完全位于末块，两个向量码可分别解码。低块的系数及前缀候选数不变。对于固定记录，该盒在同一组中的平移向量恒定，故投影后平移的分离估计中没有新增差向量。对末块线性取模，每个读数仍只涉及固定个数的加减，代表元的进位数有常数界。

由此 C 第四、五节和档案 1794 第 3 至 5 节的压缩、选位及逐点标记保持全部假设。末块 $\ln H'_s=O(e^{0.25n})$ 仍由 $M_g>e^{0.33n}$ 支付。取首个充分大的 $n$ 满足
$$
             n^{-13/12+\chi/(3\ln\tau)}e^{nD_*}\ge C_4 X ,
$$
则 $M\asymp X$，(3) 给
$$
            J^4/S\lesssim X^\beta(\ln X)^{\xi_0}.
$$
在 C 第五节把 $\xi_*$ 统一改成 $\xi_0$，得到定理 1 的两种结论。证毕。

<a id="s5"></a>

## 5　用到了哪条旧约束之外的自由

普通位置 $c$ 与 $2c-t$ 在每个前缀各自占多少位置，取决于未动的末块。单独比较两种高斯半径会丢掉这个信息。奇偶编码保持了总码的解码能力，单独的平方位置却有 $k+1$ 个标记候选。增长率的改变来自这里。命题 3 也不能排除进一步改变普通位置的编码或采用别的平面构造。
