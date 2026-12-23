# 969　四点检验在大多数参数上精确成立，就能改成一块真正的二次函数

2026-12-23 · [条件原子](968_parabolic_flag_boxes_force_atomic_conditional_motions.md#main) · [English proof](#english)

<a id="main"></a>

## 1　要用的是局部等式

在 $\mathbb R^d$ 中写 $B_r=\{z:\|z\|_\infty<r\}$，在本文中 $d$ 固定。给定不同的实数 $t_0=0,t_1,t_2,t_3$ 及四个非零系数 $c_i$。给定 $p_0,v_0\in\mathbb R^d$，$r>0$。所有概率均为指定盒子上的归一化 Lebesgue 测度。

**引理 1。** 有常数 $0<\rho<1$ 和 $C<\infty$，只依赖 $d,t_i$。设有界 Borel 向量函数 $F$ 满足
$$
                      \sum_{i=0}^3 c_i F(p+t_i v)=0                \tag{1}
$$
对 $(p,v)\in (p_0+B_r)\times(v_0+B_r)$ 至少 $1-\epsilon$ 比例成立，$\epsilon$ 充分小。则在 $p_0+B_{\rho r}$ 上有一个总次数至多二的向量多项式，与 $F$ **精确相等**的比例至少 $1-C\epsilon$。

只需 $F$ 在所用有界区域上有界。这一结论不把近似数值等式直接当成精确等式。应用时先取概率测度的极限，再用引理。

<a id="diff"></a>

## 2　从一次检验到三次差分

写 $T_h F(x)=F(x+h)$，$\Delta_h=T_h-1$。先平移、缩放使 $p_0=0,r=1$，相应把 $v_0$ 除以 $r$。取小常数 $u>0$ 使 $3u$ 和 $u\sum_{j=1}^3|1/t_j|$ 都小于 $1/4$。独立均匀取
$$
          p\in B_{1/2},\quad v\in v_0+B_{1/2},
          \qquad h_1,h_2,h_3\in B_u.
$$
对每个 $S\subseteq\{1,2,3\}$ 把 $(p,v)$ 加上 $\sum_{j\in S}(h_j,-h_j/t_j)$。给定三个增量，这八份检验的参数仍在原盒内，密度比有常数界。故以概率 $1-O(\epsilon)$ 全部成立。取交替和，由于第 $j$ 个平移固定第 $j$ 个参数点，$j=1,2,3$ 的项全部消去，剩下 $c_0$ 乘三次差分。因结论不再含 $v$，
$$
      \Pr_{p\in B_{1/2},\,h_j\in B_u}
           [\,\Delta_{h_1}\Delta_{h_2}\Delta_{h_3}F(p)\ne0\,]
                      \le C_1\epsilon .                            \tag{2}
$$

<a id="mode"></a>

## 3　对每个固定位置定义多数值

取 $w=u/8$，对 $x\in B_{1/4}$ 令
$$
       D_t(x)= F(x)+\Delta_{t_1'}\Delta_{t_2'}\Delta_{t_3'}F(x),
                 \qquad t=(t_1',t_2',t_3')\in B_w^3 .             \tag{3}
$$
右边的 $F(x)$ 项抵消。对每个固定 $x$，独立均匀取两份 $t,\tilde t$，逐项用后一份替换前一份。例如换第一项时，两个读数之差是
$$
          \Delta_{\tilde t_1'-t_1'}\Delta_{t_2'}\Delta_{t_3'}F(x+t_1').
$$
参数 $(x+t_1',\tilde t_1'-t_1',t_2',t_3')$ 落在 (2) 的盒子里，对那里的均匀分布有一致有界密度比。确实前两项是行列式为一的仿射换元，盒子体积比是固定数。三次替换都可如此做，故
$$
             \Pr[D_t(x)=D_{\tilde t}(x)]\ge 1-C_2\epsilon .
$$
两次独立读数相同的概率至多为最大原子的质量。因此每个 $x$ 都有唯一多数值 $G(x)$，失败概率至多 $C_2\epsilon$。它有界可测，可取每个分量的下中位数。对 $x$ 也积分，用 (2) 可知 $F=G$ 在 $B_{1/4}$ 上占 $1-O(\epsilon)$。

<a id="exact"></a>

## 4　对任意三个给定增量消掉例外

固定 $x\in B_{1/8}$ 和 $k_1,k_2,k_3\in B_{w/4}$，记 $k_S=\sum_{j\in S} k_j$。用交换算子恒等式
$$
          \Delta_{k_j}=\Delta_{t'_j}-T_{k_j}\Delta_{t'_j-k_j}.
$$
取 $t$ 在 $B_{w/2}^3$ 均匀。把三项相乘作用在 $F(x)$ 上。与 $S$ 对应的三次差分在 $x+k_S\in B_{1/4}$ 取值，三个增量各为 $t_j'$ 或 $t_j'-k_j$。相对 (3) 中的分布密度比至多 $2^{3d}$。因此可同时使八个差分各等于 $G(x+k_S)-F(x+k_S)$。于是
$$
 \Delta_{k_1}\Delta_{k_2}\Delta_{k_3}F(x)
   =\sum_S(-1)^{|S|}(G-F)(x+k_S)
   =-\Delta_{k_1}\Delta_{k_2}\Delta_{k_3}(G-F)(x).
$$
这给出 $G$ 的全部局部三次差分恒为零。

在 $B_{1/16}$ 内用任意足够小的光滑近似恒等核卷积。所得光滑函数的任意三阶偏导数都为零，因为差分恒等式对所有足够小的增量成立。故它们都是总次数至多二的多项式。在该盒的 $L^1$ 中取极限，二次多项式空间有限维且闭，故 $G$ 几乎处处是同一多项式。在固定比例子盒内 $F\ne G$ 的占比仍为 $O(\epsilon)$。可取 $\rho=1/16$。$\square$

<a id="english"></a>

## English proof

Assume the fixed four-term test (1) holds with probability at least $1-\epsilon$ on the product of the two stated cubes. Translate and rescale the first cube to the unit cube. Apply the three independent shifts $(h_j,-h_j/t_j)$ on the two parameters, starting in the central half cubes. Choose the increments small but of fixed relative size. Each shifted pair has bounded density ratio and the alternating sum over the eight tests kills all but the zeroth term. Thus the third difference fails with probability $O(\epsilon)$ in (2).

For any fixed $x$ in the quarter cube, form (3) with three independent increments at a smaller fixed scale. Replace all increments by independent copies, one at a time. The change at each replacement is a third difference based at a random translate of $x$ with one increment equal to a difference of the two choices. This four-variable change of variables has unit Jacobian and bounded density ratio relative to (2). The readout therefore has an atom $G(x)$ of mass $1-O(\epsilon)$, uniformly in $x$. Take coordinatewise medians. Integration shows $G=F$ except on an $O(\epsilon)$ fraction.

For any fixed $x$ in the eighth cube and any three small fixed steps, multiply the three identities $\Delta_k=\Delta_t-T_k\Delta_{t-k}$. Choose the three random $t$ at half the readout scale. All eight readouts at the translated points simultaneously equal their majorities with positive probability. Expansion gives the negative third difference of $G-F$ for the third difference of $F$, so every small third difference of $G$ vanishes. Smooth on the sixteenth cube. The smoothings are quadratic and converge in $L^1$, hence $G$ is quadratic almost everywhere there. This gives the stated exact agreement on a fixed fraction cube.
