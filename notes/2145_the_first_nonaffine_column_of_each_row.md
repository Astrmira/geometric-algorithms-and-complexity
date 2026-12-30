# 2145　每条行只在第一次偏离一次函数前受约束

2026-12-30 UTC · 手册第 47.6 节第 2 问 · [1530](1530_fourth_power_law_for_transverse_orders_on_rich_curves.md) · [2143](2143_first_differences_with_separate_parameters_for_each_pair.md) · [2144](2144_recovering_derivatives_only_up_to_the_end_of_each_affine_prefix.md) · [有限核验](../experiments/handbook_20261223/sampled_ranks_first_bends_and_parallel_redrawings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　能有多少个不同的首次偏离位置

给 $N$ 个标号和若干列实数 $x_j(p)$。有 $m$ 个不同的列号，每个列号 $i$ 有一批标号互不相交的行，共覆盖 $n_i$ 个标号。不同批的覆盖可以任意交叠。每行有至少 $q\ge2$ 项，行内有互异实参数 $t_{e,p}$。对这一批行要求

* 所有 $j<i$ 的 $x_j$ 在行上都是参数的一次函数，允许常数；
* 第 $i$ 列的 $x_i$ 和任意一次函数在行内至少有 $\epsilon |e|$ 处不同。

其余列不作规定。$\epsilon\in(0,1]$。可略去没有指定行的列并重新编号。一个例子是第 $i$ 列严格凸或严格凹，此时任意一次函数至多在两处相等。

**定理 1。** 取 [2144](2144_recovering_derivatives_only_up_to_the_end_of_each_affine_prefix.md#s1) 的 $r,T$ 满足其中 (2)。若 $q\ge2mrT$，置
$$
   L_N=2+\ln N,\quad D=\left\lceil\frac{2L_N}{\ln 2}\right\rceil,\qquad
   I=\sum_{i=1}^m n_i.
$$
则
$$
                      I\le\frac{128}{\epsilon\ln2} N L_N
                                     \binom{D+r-1}{r-1}.             \tag{1}
$$
特别地，若 $q\ge N^\alpha$，$0<\alpha\le1$ 固定，取 $r=\lfloor1/\alpha\rfloor+1$。在 $m\le N^\eta$ 且 $0<2\eta<\alpha-1/r$ 时，
$$
                    I=O_{\alpha,\epsilon,\eta}(N(1+\ln N)^r) .      \tag{2}
$$
若每个 $n_i\ge\delta N$，则无须限制 $m$ 的大小也有 $m=O_{\alpha,\epsilon,\delta}((1+\ln N)^r)$。

**证明。** 给这一批行取停止位置 $h_e=i-1$。用 [2144](2144_recovering_derivatives_only_up_to_the_end_of_each_affine_prefix.md#s3)，每行至少一半标号可作起点。对保留的 $p$ 固定该行相应的 $\xi_{p,e}$。向另一个标号 $w$ 外推，在第 $j$ 列读
$$
           x_j(p)+(A_p\xi_{p,e})_j(t_{e,w}-t_{e,p}).
$$
在此前所有列都精确等于 $x_j(w)$。在第 $i$ 列至少有 $\epsilon |e|$ 个终点 $w$ 使其不同。这里没有要求终点也被保留。该行产生至少 $\epsilon|e|^2/2$ 个有向对。逐次选一对并去掉接触其任一端的全部有向对，每次至多去掉 $4|e|$ 对。于是从第 $i$ 批行能得到端点数至少 $\epsilon n_i/4$ 的匹配。

给每个标号独立抛一次公平位 $b_p$，所有列共用。每批匹配只用从一指向零的有向对，固定一份取值使得总端点数至少是 $\epsilon I/16$。用 $r-1$ 个参数，设
$$
                   z_j(p,\theta)=x_j(p)+b_p(A_p\theta)_j .
$$
对保留的有向对取 $\theta=(t_{e,w}-t_{e,p})\xi_{p,e}$，前 $i-1$ 列读数相等，第 $i$ 列分开。由 [2143](2143_first_differences_with_separate_parameters_for_each_pair.md#s1) 的 (3) 得 (1)。

取 [2144](2144_recovering_derivatives_only_up_to_the_end_of_each_affine_prefix.md#s1) 末尾的 $T$，则 $2mrT=O_r(m^2 N^{1/r})$，故 (2) 成立。若每批有正比例覆盖，只取至多 $\lfloor N^\eta\rfloor$ 批，条件仍保持。由 (2)，当 $N$ 充分大时不可能取满，所有批的数目已是所求的多对数上界。证毕。

<a id="s2"></a>

## 2　容许行内有公用分母

固定整数 $a\ge1$。在第 $i$ 批中，每行给一个次数至多 $a$ 的多项式 $Q_e$，在所用实参数上不为零。把此前各列的一次函数换成
$$
           P_{e,j}(t)/Q_e(t),\qquad \deg P_{e,j}\le a.
$$
第 $i$ 列要求与任何这一形式的函数至少有 $\epsilon |e|$ 项不同。$Q_e$ 可以逐行不同。

**定理 2。** 若 $q\ge 2amrT$，则在同一 $D$ 下有
$$
        I\le \frac{128}{\epsilon\ln2} N L_N \binom{(a+1)D+ar}{ar}.                 \tag{3}
$$
特别地，$q\ge N^\alpha$ 且 $m\le N^\eta$ 如第一节时，$I/N$ 仍有固定次的对数上界。

**证明。** 在 [2144 第四节](2144_recovering_derivatives_only_up_to_the_end_of_each_affine_prefix.md#s4) 的保留关联上，把所选各坐标在 $t_{e,p}$ 的增量截到 $a$ 阶，系数填入 $a(r-1)$ 个参数 $u$，未使用处填零。所有此前坐标的各阶系数都可由 $p$ 处固定的多项式 $\phi_{p,j,l}(u)$ 给出，$1\le l\le a$，次数至多 $l$。

确实，选入的坐标直接读参数。对未选入的坐标，把保留的多项式关系代入增量，第 $l$ 阶的该坐标未知数只出现一次，系数是相应非零偏导。其余各项由已知系数相乘，相乘的阶号相加为 $l$。逐阶解出即得。只须对该行停下以前的坐标正确，公式可在所有列建立。

对要测试的终点 $w$，写 $\Delta=t_{e,w}-t_{e,p}$。用另外 $a$ 个参数
$$
 \eta_l=\frac{Q_e(t_{e,p})}{Q_e(t_{e,w})}
     \sum_{h=0}^{a-l}\frac{Q_e^{(h)}(t_{e,p})}{h!\,Q_e(t_{e,p})}
                                      \Delta^{h+l}.
$$
把外推读数换成
$$
         x_j(p)+\sum_{l=1}^a\eta_l\phi_{p,j,l}(u).
$$
增量乘分母后是无常数项的至多 $a$ 次多项式，取其前 $a$ 阶就得到整个增量。因此在所有 $j<i$ 处精确。第 $i$ 列即使系数任意，固定 $p,e,u$ 后读数仍是允许的一份有理函数。故可选的有向对仍有同样多。在含参数的增量上乘 $b_p$，对次数至多 $a+1$ 的读数用 [2143](2143_first_differences_with_separate_parameters_for_each_pair.md)，得 (3)。证毕。

<a id="s3"></a>

## 3　与第一处弯曲的关系

对固定横坐标、纵坐标按同一个形式小参数展开的行，可以用本篇计数有多少层第一次打破共线性。与 [1530](1530_fourth_power_law_for_transverse_orders_on_rich_curves.md) 相比，此处对首次偏离后的任意多项没有次数限制。行长是标号数的固定正幂时，[2146](2146_overlapping_rows_with_no_assumptions_after_the_first_bend.md) 还可以去掉 (2) 对批数的限制。

若较早的列只是近似一次函数，配对时的读数未必相等。一份任意实数点集也不一定有这种按列的表示。
