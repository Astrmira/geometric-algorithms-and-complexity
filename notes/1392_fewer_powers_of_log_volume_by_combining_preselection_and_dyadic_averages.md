# 1392　五、六维只付一次体积比的对数

2026-12-24 UTC · 手册第 2 问 · [投影与读数](1391_preselecting_all_but_a_bounded_number_of_adjacent_coefficient_ratios.md#main) · [局部体积条件](1388_one_free_coordinate_and_a_local_volume_ratio_give_half_the_homogeneous_dimension.md#main) · [English proof](#english)

<a id="main"></a>

## 1　结论

令 $d\ge5,\ b=\lceil(d+1)/2\rceil,\ h=d-b-1,\ L=\log(2R)$。在 1388 的原假设下，每个 $k=\lceil n/R\rceil$ 项子表中至少有 $\eta k$ 项能选出一份秩亏至多一、非零行列式比至多 $\Delta$ 的映射。则凸集弱 $1/R$ 网可取大小至多
$$
        R^b\min\left\{
              C_{d,\eta} L(1+\log\Delta)^{b-1},
              \ \exp(C_{d,\eta} L^{2/3})(1+\log\Delta)^h
                 \right\}.                                        \tag{1}
$$
这里第二项使用所有非零行列式的条件，不把 1389 的单次分位条件传给递归。五维 $(b,h)=(3,1)$，六维 $(b,h)=(4,1)$。例如五维 $\log\Delta\le R^\theta$ 时得到主幂至多 $3+\theta$，$\theta\ge0$ 为固定常数。这个界只在有条件时使用，另有无条件界。

第一项见 1388。为证第二项，只要求命中每个自身具有上述映射的 $k$ 项子表的凸包，映射可因子表而异。此性质对任意非空子表遗传，见 1388 第 1 节的补基论证。对原假设只须在此加强形式中用 $R/\eta$，因为至少 $\eta k$ 项意味着至少 $\lceil\eta n/R\rceil$ 项。以下按加强形式取 $\eta=1$。

<a id="cut"></a>

## 2　同时避开端行与控制切口数

用 1391，取 $t=b,\ q=b+2$。在每个重子表上额外跟踪给出的映射。若无递归命中，限制后原秩为 $D\ge2$。按 1388 第 3 节，除至多一个端行外，每个原行在先后两组之间的变化比在 $[1/(2\Delta),2\Delta]$。需要让这个可能的例外不接触未定切口。

当 $D$ 偶数时两个端行都不接触切口。若 $D$ 奇数且 $D\le q$ 或 $q$ 维工作行中至多一行未读出，直接在可能的例外的另一端放单项即可。此时未定切口数至多 $\max(1,D-q)\le h$，因为每个未读原行至多记一次。$D=2$ 无切口。

只剩 $D=2r_0+1\ge q+1$ 且工作行中有两个分开缺口、至少一个在端部。若保护体积的端部和需保护的一个未读端部可以一致，仍按 1391 配对。若二者冲突，要同时保护两个端部。此时
$$
             r_0\le b-1,\qquad D-q+1=2r_0-b\le r_0-1 .
$$
未读原行至多 $D-q+1$ 个，且其中有端行。下标 $2,4,\ldots,2r_0-2$ 共 $r_0-1$ 个，故其中必有已读行。把该行设成单项，两旁各自从头配对。两端均受保护，只有已读的单项同时接触两个切口，故每个未读行至多记一次，至少一个未读端行不记，仍至多 $D-q$ 个未定切口。

1387 的正锥证明同样适用于这个内部单项。两道相邻切口在单项两侧各留独立空组。该行的标记和参考都位于这两道切口的门槛位置之间。归一化后两列的峰均在该行，证明只用到这一点。标记数仍为 $\lceil D/2\rceil\le b$。

<a id="count"></a>

## 3　合并后的费用

已定切口用 1391 的标量预选，未定切口各用 $O(1+\log\Delta)$ 个二次幂。由 1387 对每个元组都有一份选择，送到同一批固定参考列的凸包。这里的选择允许随元组改变。对每种局部公式与标记数，把**全部**二次幂组合做出的像合为保留重数的表。若 $1+\log\Delta\le R^{d+1}$，单形强网共费
$$
               C(rs)^{A'} R^b\log(2R)(1+\log\Delta)^h .              \tag{2}
$$
其中 $r,s$ 是 1391 的分割参数与锥参数。若超过上述限制，第二项超过经典 $O_d(R^{d+1})$ 界。各次递归可单独使用这一比较。

对 (1) 第二项作标号数归纳，目标写为 $C_*R^b e^{K L^{2/3}}(1+\log\Delta)^h$。取 $n\le R^b$ 时用全表，$R$ 有界时用经典弱网。其余情形按 1391 式 (1) 所列子表取网。若某个具有映射的重子表在子表中达到门槛，这部分标号也具有映射，子网便会命中。故可假设所有局部估计的条件均成立。子表的比值参数用 1391 所列上界，相应的子表所需标号数不超过原门槛的上取整。

取 $r=\lceil\exp(L^{1/3})\rceil,\ s=\lceil\exp(\gamma L^{2/3})\rceil$，$\gamma$ 为足够小的固定正数。与 [I 第 12 节](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 相同，$(1+\log\Delta)^h$ 在每个子目标与父目标的比值中约去。全维叶总份额由固定深度压到 $1/8$ 以下。所有前缀连通室共占 $O_d(e^{-K/3})$，因为各维 $p\le b$。锥异常表共占
$$
             O_d\!\left(r^A\log^A(2s)\exp(-K\gamma L^{1/3}/3)\right).
$$
标量分块总份额为 $O_d((rs)^A v_0^{1-b})=o(1)$，其中 $v_0=\lceil(rs)^{B_0}\rceil,\ B_0(b-1)>A+1$。依次固定 $B_0,\gamma,K$，使剩余三类递归各占不到 $1/8$，并使 (2) 及重复点的费用由其余份额吸收。增大 $C_*$ 覆盖有界的比值。这证明 (1)。$\square$

<a id="english"></a>

## English proof

Let $d\ge5$, $b=\lceil(d+1)/2\rceil$ and $h=d-b-1$. Under the hypothesis of 1388 we claim (1). For its second term it suffices to pierce the hulls of $k$-lists having a linear image of rank loss at most one and nonzero determinant spread at most $\Delta$. This property is hereditary by basis extension and we may use $R/\eta$ for the original statement. The single quantile test of 1389 need not be hereditary.

Use 1391 with $t=b,\ q=b+2$ and track the extra map. After restriction the original rank is $D$. By 1388 all but possibly one exterior row have cross-group ratios in $[1/(2\Delta),2\Delta]$. Pair the rows, protecting that endpoint from cuts. For even $D$ both endpoints are protected. For odd $D$ place the singleton at the other end. This gives at most $\max(1,D-q)$ undetermined cuts unless two separated gaps in the working system required us to protect an unread original endpoint as well.

In the conflicting case write $D=2r_0+1\ge q+1$. There are at most $D-q+1=2r_0-b\le r_0-1$ unread rows, including an endpoint. Some interior even index among $2,4,\ldots,2r_0-2$ is read. Put the singleton there and pair the remaining runs. The only row incident with two cuts is read, and an unread endpoint is protected. Thus at most $D-q$ cuts remain undetermined. The proof of 1387 applies with this interior singleton, since its mark and reference are between the two threshold slots and peak at its row.

Use sorted ratios at the determined cuts and dyadic choices at all remaining cuts, at most $h$ of them. Every tuple has a successful choice in the same reference simplex. Pool all dyadic choices with multiplicity. For $1+\log\Delta\le R^{d+1}$ the local VC cost is (2), and otherwise the classical weak-net bound suffices. Induct on the list size with target $C_*R^b\exp(K\log^{2/3}(2R))(1+\log\Delta)^h$. If a qualifying heavy list reaches the required threshold in any recursive child, heredity guarantees a hit. The four recursive counts of 1391 give precisely the estimates of I, Section 12, at exponent $2/3$, with the lower-dimensional prefix partitions bounded by the same estimate as in dimension $b$. The dependence on $\Delta$ cancels in each cost ratio. Increase $K$ to absorb (2) and $C_*$ to cover bounded ratios. This proves the second term. The first is 1388. $\square$
