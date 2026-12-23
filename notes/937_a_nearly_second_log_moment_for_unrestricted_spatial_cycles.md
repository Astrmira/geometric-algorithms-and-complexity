# 937　三维任意有环分支只需蓝接触的二次对数乘一个二重对数

2026-12-23 · [原四次对数判据](842_a_fourth_log_moment_on_blue_contacts_for_spatial_cuttings.md#moment) · [每档原边费](935_uniform_edge_moments_in_each_scale_of_random_red_insertion.md#main) · [整批的实际相交对](936_counting_actual_pairs_once_in_a_whole_blue_merge.md#pairs) · [有限复算](../experiments/handbook_20261223/red_priorities.py) · [English proof](#english)

<a id="main"></a>

## 1　判据与范围

给定三维有标号三角形，$n$ 为标签数，$m$ 为相交三元组数，$1\le r\le n$，$p=r/n$，$N=r^2+mp^3$。用 782 的抽样及其**原长列曲面**，$w_b$ 为原蓝接触 $b$ 内部遇到的红接触数。令
$$
                  L(t)=1+\log(1+t),\qquad J(t)=1+\log L(t).
$$
对数取自然底。所有分支两端一起计。

**定理 1。** 存在满足手册第 7 问开冲突和内部不交要求的四面体切割，规模为
$$
    \boxed{\displaystyle O\left(N+\mathbb E\sum_b L(w_b)^2 J(w_b)\right).}       \tag{1}
$$
特别地，若某个固定 $\eta>0$ 使
$$
       \mathbb E\,\#\{b:w_b\ge 2^i\}=O(N/(1+i)^{2+\eta})
                   \qquad(i\ge0),                                  \tag{2}
$$
则三维达到目标阶。无须限制列图的独立环数，也无须限制一对真面沿同一交段被分成多少份。费用仍然是**按接触段**计算，直接墙和横侧都在内。条件 (2) 对任意三角形族尚未证明，不能用只计不同真面定义对的尾估计替换。

一般位置下，还可要求所有开部避开 $L$ 中的标记片，这里集合 $L$ 不同于函数 $L(t)$。对退化输入应用 151 的取极限法，条件界须在趋近它的一列一般位置输入上一致成立。

## 2　把每次出现分成两种记录

取 935 的随机插入。每次有体积的红拆记所拆旧块的宽度为 $w_o$。每次蓝并在区间树上对应一个内节点 $I$，记
$$
                  w_o=D+\delta_z,\qquad m_o=m_z
$$
为 839 中的宽度及最短距离的重数。写 $i_o=\lfloor\log_2 w_o\rfloor$，$j_o=\lfloor\log_2 m_o\rfloor$，红拆取 $j_o=0$。

先列出**一次登记的记录**：

1. 红拆旧块两端见证，以及 935 的三份原边检验，均按旧宽登记。
2. 每批蓝并的两外端见证按 $D$ 登记。每个分界 $z$ 的见证按 $D+\delta_z$ 登记，不按它日后作外端的次数登记。
3. 每个蓝节点 $I$ 的两份原边检验按 $D+h_I$ 登记。这里包括根和叶。

一份端线见证使用 [936 §1](936_counting_actual_pairs_once_in_a_whole_blue_merge.md#main) 的固定名单价格，一份原边检验用它的 $x$。在任一相同的二进宽度档中，这些非负价格 $y$ 满足
$$
                  \mathbb E\sum e^{c y}\le C N.                     \tag{3}
$$
原边用 935。对端线记录，固定几何大表和一个给定见证 $q$。在档宽 $W=2^i$ 内，沿指定行有 $O(W)$ 个可能位置。935 的红拆、蓝根、被撤分界分别用至多 $O(W^3),O(W^2),O(W^2)$ 种位置组合。所需次序概率分别为 $O(W^{-3}),O(W^{-2}),O(W^{-2})$。一个名字只登记常数次。故每个固定见证在本档的条件期望登记次数有常数界，再用 710 的总指数矩。以上论证允许在做插入以前就固定所有端点价格。

给红拆 $o$ 记 $u_o$ 为该步登记价格之和加一。给蓝并 $o$ 记 $u_o=1+U_I$，用 936 式 (2)。更便于计数时，允许在该步另加入自己的 $x'_I$、根的另一端价格，以及两个孩子为叶时相应的 $x,x'$。每次只加常数项。每份登记价格在这些 $u_o$ 中只出现常数次：父分界只传给它的两个孩子，根见证只用在根，检验只用在该节点和父节点。使用的登记档至多 $i_o$，因为沿树向下分界距离不减。于是
$$
          \mathbb E\sum_{o:i_o=i} e^{c' u_o}
                   \le C'(1+i)N.                                  \tag{4}
$$
这里每步都有自己的登记项，常数一也可用登记数支付。

另一种是蓝并上可能反复出现的旧端价格 $H_o=H_I$。对足够大的绝对常数 $A$ 有
$$
 H_o\le A(1+i_o+j_o)+Y_o,\qquad
                \mathbb E\sum_o Y_o^3=O(N),\quad Y_o\ge0.           \tag{5}
$$
这正是 [840 引理 1 及式 (2) 的超额估计](840_how_often_one_source_pays_for_dynamic_blocks.md#sum)。在同一对档内每个见证只可能有 $O(2^{2i_o})$ 次使用，用指数矩支付超过 $A(1+i_o+j_o)$ 的三次方。若 $q$ 有常数个可能入射，先分开再相加即可。红拆取 $H_o=Y_o=0$。由 [839 引理 2](839_extending_merge_intervals_by_a_variable_distance.md#order)，逐次序有 $\sum_o j_o^3=O(\#\{o\})$。

<a id="budget"></a>

## 3　可以支付的总量

令
$$
            B_*=N+\mathbb E\sum_o (1+i_o)\log(2+i_o).
$$
对固定 $a>0$，(4) 给
$$
 \mathbb E\sum_o u_o^a=O_a(B_*),\qquad
 \mathbb E\sum_o (1+i_o)u_o=O(B_*).                                \tag{6}
$$
确切地，每档先付 $A_a\log(2+i)$，余下用 (4) 的指数尾。$A_a$ 取足够大，即使多乘 $1+i$，超额也可按 $N/(2+i)^2$ 求和。对第一式还用 $\log^a(2+i)=O_a((1+i)\log(2+i))$。由 (5)、(6) 及 $2xy\le x^2+y^2$，
$$
                \mathbb E\sum_o H_o u_o=O(B_*).                   \tag{7}
$$
所有只登记一次的价格的固定次幂总和也由 $O_a(B_*)$ 支付。每条分界可向对应内节点收费，根向本批根节点收费，叶的原边检验向父节点收费，两端费用在每批只登记一次。这里不用把同一叶的两个端价都塞进 $u_o$，否则旧端会重新发生重复。

红拆可直接按 [841 §2](841_paying_for_the_swept_layers_of_an_arbitrary_red_order.md#local) 进行。所扫闭层的接触权为 $O(u_o)$。用常面数父体的三次方切割并避免标记，所需期望为 $O(B_*)$。

## 4　何时整批下降

对每批归并，从根开始。在当前内节点 $B$ 所对应的操作为 $o$ 时：

* 若 $x_B^2\le1+i_o$，选定这棵子树一次下降，不再访问它的后代。
* 否则为该步单独付费，继续检查两棵孩子子树。

实际填充仍自下而上进行，改变的是保留哪些中间图。单付的步骤遇到的标签总权至多 $U_B+H_B$，见 936 式 (2)。三次方费用可由
$$
             C\big(u_o^3+x_B^6+j_o^3+Y_o^3\big)
$$
支付，因为这一步有 $1+i_o<x_B^2$。由 (5)、(6) 总期望 $O(B_*)$。

其余是互不为祖先的整棵子树。用 936 式 (4)。各项依次为：

* 全局 $1+W_0^2+M$ 的期望 $O(N)$，见 631。
* 由 936 式 (3)，各实际相交对总费由各登记端价的平方和及 $\sum_o(u_o^2+H_o u_o)$ 支付。由 (6)、(7) 得 $O(B_*)$。
* 每个选中根的 $x_B^3$ 用自己的原边检验支付。$h_B(1+x_B+x_B^2)=O(h_B(1+i_o))$，其中 $h_B$ 为叶数。每棵非平凡满二叉树的叶数至多是内节点数的两倍，而且下行的 $i$ 不减。这项总和为 $O(\sum_o(1+i_o))$。
* 各叶图的闭接触权按 936 式 (1) 用两端名单及两份原边检验。各叶在原批内是相邻的初始块，每道原分界至多邻接两叶，外端至多一叶。故叶权平方项的期望也是 $O(B_*)$。

整批下降在原来一批的同一上、下界之间进行。中间只改变剖分，不把用于检验的延长部分加入父体。其余终态复原、中间部分及一般竖线上的覆盖按 841 §3，合计给
$$
                             O(B_*).                              \tag{8}
$$

## 5　按一条蓝接触求和

固定原表。给每个红拆前旧块宽度 $W'$，记 $\psi(W')=L(W')J(W')$。红拆本身按此付费。每次蓝并对应一个刚撤分界，按 838 式 (1) 其 $D+\delta_z$ 不超过紧邻旧块宽。每只旧块至多收常数次。故只需对每条红接触开始处的一块、以及每个前缀纪录后的一块估计 $\mathbb E_\pi\psi(W')$。

由 842 引理 1 的积分，从蓝端数第 $j$ 次横穿成为纪录的概率为 $1/j$，条件于此有
$\mathbb E_\pi L(W')^a=O_a(L(j)^a)$
对 $a=1,2$ 均成立。用 $x\log(x/y)\le x^2/y$，其中 $x=L(W')$、$y=L(j)$，得条件期望 $\mathbb E_\pi\psi(W')=O(L(j)J(j))$。第一块用 $j=1$ 的无条件估计。每条原蓝接触两端合计
$$
              O\left(1+\sum_{j=1}^{w_b}\frac{L(j)J(j)}{j}\right)
                  =O(L(w_b)^2J(w_b)).
$$
红接触总条数期望 $O(N)$。代回 (8) 即 (1)。按二进档作分部求和，档端权重差 $O((1+i)\log(2+i))$，故 (2) 足够。$\square$

**界的解释。** 这是对同一原曲面的充分条件的改进。仍可能有很宽的蓝接触，尚缺无条件的尾界或绕开其费用的构造。这里也没有把 847 的任意预切版本、857 的整组开口版本或 925 的代数基价格自动换成 (1)。

<a id="english"></a>

## English proof

Write $L(t)=1+\log(1+t)$ and $J(t)=1+\log L(t)$. For the original long-column surfaces the additional expected cost is at most a constant times $\mathbb E\sum_b L(w_b)^2J(w_b)$. No assumptions on the number of cycles are required. In particular an expected tail $O(N/(1+i)^{2+\eta})$ for the number of individual contacts with at least $2^i$ crossings would suffice. Such a tail is not established here.

Register each split record, each merge divider and the two endpoints of each batch once. Register the actual and extended rim lists as in Note 935. The expected exponential sum of registered prices at each scale is $O(N)$. For endpoint records this follows directly from the priority probabilities in that note, since the record is fixed before choosing the order. Charge to an elementary merge its divider, its parent divider, and the local rim lists. Each registration is used only constantly often in this charge $u_o$ and comes from a scale no larger than the operation scale $i_o$. The other endpoint $H_o$ can recur. The multiplicity bound of Note 840 pays the cubic excess over $A(1+i_o+j_o)$, where the cubed tie indices $j_o$ have linear sum by Note 839. The exponential bound for the cheap charges at scale $i$ is $O((1+i)N)$. Removing $O(\log(2+i))$ from each charge gives summable excess even after multiplication by $1+i$. Thus all fixed powers of $u_o$ and the mixed products $H_o u_o$ are paid by $B_*$ of §3.

Descend from the root of each merge tree. If $x_B^2>1+i_o$, pay for that one step at cubic cost and continue to its children. The cube of $1+i_o$ is then at most $x_B^6$. Otherwise process the entire subtree as one region by Note 936. Actual pairs on the recurring list are counted only once per endpoint in that subtree, and the remaining pairs cost mixed products or squares of cheap charges. The leaf costs have bounded multiplicity. The term $h_B(1+x_B+x_B^2)$ is paid by charging each internal node below $B$ its own $O(1+i_o)$, since widths do not decrease down the tree. Hence $O(B_*)$ pays for all volumes. Finally every merge scale is at most a neighboring old width and each old width is charged constantly often. Conditional on a prefix record at position $j$, the first two logarithmic moments are bounded by the corresponding powers of $L(j)$. Summing $L(j)J(j)/j$ gives (1). $\square$
