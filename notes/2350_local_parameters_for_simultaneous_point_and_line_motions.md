# 2350　让点和线同时动，每类只留下常数个一阶方向

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1655](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md) · [1695](1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md) · [2349](2349_bounded_local_rank_on_both_ends_splits_into_bounded_rank_components.md) · [有限核验](../experiments/handbook_20261223/two_sided_rank_contact_and_flag_derivations.py)

<a id="main"></a>

<a id="s1"></a>

## 1　两端都是未知量

给一张至多 $m^C$ 面旗的二部图，给每个顶点 $p$ 一个至多 $d$ 维的实未知列 $u_p$。每面旗 $e=pq$ 上给一个方程
$$
                       a_{pe}u_p=a_{qe}u_q .                       \tag{1}
$$
实系数任意。取任意解子空间 $F$，给定固定 $\delta>0$。

**结论。** 可以给全部旗分类，每个顶点至多遇见 $m^\delta$ 类。每个类别中，对每个端点只读该类所用的 $a_{pe}u_p$，在全部端点上一起读，其在 $F$ 上的像维数至多 $K(C,d,\delta)$。若某端在这类中所用的行满列秩，可以把该端的完整 $u_p$ 一起读出，仍有同一个维数上界。

事实上，在 $F$ 上一面旗的两个读数给出同一个线性泛函。这些泛函就是 [2349](2349_bounded_local_rank_on_both_ends_splits_into_bounded_rank_components.md#s1) 所需的边向量。取回整个 $u_p$ 只需对本类已读出的量作线性组合。

在实点线表上取 $u_p=(\dot x_p,\dot y_p),\ u_i=(\dot s_i,\dot b_i)$，对每面旗要求
$$
                \dot y_p-s_i\dot x_p=x_p\dot s_i+\dot b_i .         \tag{2}
$$
只要同行的 $x_p$ 互异、同点的 $s_i$ 互异，本类度数达到二就能读出整个速度。坐标本身可以仅近似满足点线关联。这里取的是关联残差对速度的精确导数核，未对小奇异值作估计。

<a id="s2"></a>

## 2　每类都可以留下高度数的端点

更一般地，设每处任意 $d$ 条所用的行都满列秩。若两侧顶点数至多 $m^{a+o(1)},m^{j+o(1)}$，旗数 $m^{a+u+o(1)}=m^{j+b+o(1)}$，$u,b>0$，取 $0<3\delta<\min(u,b)$。按类别分别剥去度数低于 $m^{u-2\delta}$ 和 $m^{b-2\delta}$ 的两侧顶点。各类的副本数合计至多为原数乘 $m^\delta$。故丢掉的旗比例至多 $m^{-\delta+o(1)}$。每个余类在全部端点上同时限制 $F$ 的维数至多 $K$。

若还有遗传关联界
$$
                    I(n,l)\le m^{o(1)}
                                 ((nl)^{2/3}+n+l),
$$
则每个非空余类至少有
$$
       m^{u+2b-6\delta-o(1)}\ \text{个左端},\qquad
       m^{2u+b-6\delta-o(1)}\ \text{个右端}.                         \tag{3}
$$
确实，类内的 $n$ 个左端、$l$ 个右端给 $I\ge\max(nm^{u-2\delta},lm^{b-2\delta})$，所以关联界中可吸收线性项。由 $n\le I m^{-u+2\delta},\ l\le I m^{-b+2\delta}$ 可得 $I\ge m^{2u+2b-8\delta-o(1)}$。直接将 $nm^{u-2\delta},lm^{b-2\delta}$ 各自代回原不等式得 (3)。这里同一类在一个原顶点处只有一份。

因而在一般平面上端点的早图上，任给固定小的 $\delta$，几乎所有旗可以按上述方式分成至多 $m^{8\delta+o(1)}$ 类，点和线的速度在每类里一起只需常数个参数。此处并不需要近极值的扩张假设。完整早图还能借助 [1655](1655_a_regular_complex_incidence_basis_from_one_balanced_comparison.md#main) 的额外条件选出正则方基。这里的用途包括对任意稀疏子表、其他局部系数和多于两个未知量应用同一结论。

<a id="s3"></a>

## 3　精确方程的超越次数

若各端点存放的是实数列 $z_p$，每面旗有精确的多项式关系 $f_e(z_p,z_q)=0$，系数同属某个实子域 $k$，取实际值处的梯度作 (1) 的系数，右端添负号。若满足第 2 节的满秩条件，则每个余类里全部端点的坐标在 $k$ 上的超越次数至多 $K$。

为证，在 $k$ 上用全部坐标生成域 $L$。从某类端点的坐标中取极大代数无关集，再用其他坐标补成 $L$ 的超越基。基上每个偏导可以扩张到 $L$。依次添加代数元 $\xi$，若最小多项式为 $g$，对系数求导记作 $Dg$，则置
$$
                         D\xi=-(Dg)(\xi)/g'(\xi).
$$
特征零使分母非零。这样对多项式求导消去最小多项式所生成的理想，可下降到该扩域。每个偏导作用在全部真坐标上给出 (1) 的一个实解。原类中选出的代数无关坐标上，这些解包含单位阵。对全部解的空间用第 2 节，即得上界。

同一证明还可把每个坐标替换成关于实参数的有理函数，并在有定义的普通点用 Jacobian 作检验。对弱网原题，残差极小尚不能直接用本节的超越次数结论。
