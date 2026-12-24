# 1157　高维局部补抽可控制所有排列顶点，配额对任意后续单形有效

2026-12-24 UTC · [截面表](1155_one_rim_and_several_supports_in_arbitrary_dimension.md#main) · [合并](1156_erasing_old_seams_and_counting_actual_line_segments_in_every_fixed_dimension.md#main) · [三维局部抽样](1152_refining_the_merged_cells_with_a_separate_bound_for_physical_edge_visits.md#sample) · [English proof](#english)

<a id="main"></a>

## 1　不预先指定填充

取 1156 的旧单形划分和当前输入。令 $s$ 充分大，$\ell=\log s$，$2\le b\le s^{1/(2d+6)}$，$q=u/n$，$p=sq$，$r=np$，$M=mp^d$。取只依赖 $d$ 的充分大常数 $c_d$，要求 $\rho=c_d p\ell\le1$。写 $X_j=X_j(q,\mathcal D)$，定义见 1155。

先做 1156，得到凸格 $Q$，随后在每只 $Q$ 中从进入开部的 $N_Q$ 个标号中重新补抽，用完整支撑平面切入。可将 $Q$ 先替换为略小的一般位置内框，仍用原名单，最后取极限。记 $V$ 为内框内所有闭排列室的顶点数之和，按室计重。

**定理 1。** 可在第二次抽样时逐格独立筛选，使以下各项同时成立。

1. 每个排列室至多有 $h=C_d s\ell b^{d+3}$ 张面。每只包含于一室中的满维单形，无论是否引入新顶点，其开内部至多遇到 $1/(2p)$ 个当前原标号。
2. 在指定 $Q$ 的第二次样本中，任意 $a$ 个指定标号同时出现的条件概率至多 $2\rho^a$。
3. 对两次抽样求期望，存在只依赖 $d,s$ 的有限常数 $B_s$，使
$$
 \boxed{\displaystyle
 \mathbb E V
 \le C_d\left((s\ell)^{d-2} b^{4d^2}
                 +(s\ell)^{d-1}/b\right) F
           +B_s\left(r^{d-1}+M+\sum_{j=1}^{d-2}X_j\right).}       \tag{1}
$$
式中 $F$ 仍为旧单形总数。若取 $b$ 为 $s$ 的充分小的固定正幂，它的系数严格低于 $s^{d-1}$ 一个固定正幂。不能把排列顶点数的估计自动视为下一层的全部归纳量。

<a id="quota"></a>

## 2　用开单形与完整超平面的相交作抽样检验

固定 $Q$，$N_Q\le 2D/q$，$D=\lceil b^{d+1}\rceil$。以 $\rho$ 独立抽标号，得 $S$。要求
$$
 |S|\le 8c_d s\ell D,
 \qquad
 \text{每只与超过 }1/(2p)\text{ 张名单支撑相交的开单形均遇样本支撑。}
                                                                    \tag{2}
$$
第一条的失败概率至多 $1/4$。对第二条，另抽独立的同分布样本 $S'$。若第一份漏掉某个过重的迹，单从第一份选一个这样的迹。第二份在此迹内的均值大于 $c_d\ell/2$，方差不超过均值，故至少有 $1/2$ 的概率取到其中 $c_d\ell/4$ 个或更多。

反过来只给定 $U=S\cup S'$，各个标号在第一份中的条件概率均为 $1/(2-\rho)\ge1/2$ 且互相独立。若 $|U|=z$，所有开单形对这些支撑的不同迹数至多 $C_d(1+z)^{d(d+1)}$。确实是否穿过开内部只看 $d+1$ 个顶点是否在平面两侧各有严格符号。一个顶点的所有符号表由 $z$ 道平面的排列各维相对开面给出。作一般位置计数或按等式的独立基再计开室，可得 $O_d((1+z)^d)$ 种。于是第二条失败概率至多
$$
     2 C_d\,2^{-c_d\ell/4}\mathbb E(1+|U|)^{d(d+1)}
        \le C'_d 2^{-c_d\ell/4}(1+c_d s\ell D)^{d(d+1)}.
$$
先固定足够大的 $c_d$，再取 $s$ 充分大，右边小于 $1/4$。每框条件化只把任一事件的概率乘至多二。第一条和旧面数给出面数界。开单形不遇任何入样支撑，由第二条得到名单支撑的配额，进而得到真实标号配额。无须使不同凸格上的支撑名单相同。

<a id="cost"></a>

## 3　完整截面和部分截面

先固定第一份样本。在每个 $Q$ 内用严格内缩、面数不增且与当前输入一般的内框。旧面的支撑可稍转动以免与名单的平面重合。所有顶点重数至多 $2^d$。令 $R_Q$ 为进入 $Q^\circ$ 的原边界面数，$Y=q\sum_QR_Q$。非完整截面的名单标号至多 $R_Q$ 个。

按所用的新平面数 $a$ 计顶点。

* $0\le a\le d-2$。一只内框中取至多 $d$ 道新旧支撑即可，按 (2) 与 $f_Q\le D(d+1+H)$ 粗算，期望连同框数至多
$$
 C_d b^d F (1+b^{d+3})^d(1+s\ell b^{d+1})^{d-2}
             \le C'_d (s\ell)^{d-2} b^{4d^2}F.
$$
* $a=d-1$。交线在内框上至多给两个端点。没有部分标号时，乘入样概率后至多 $C_d(s\ell)^{d-1}I_Q$。对各 $Q$ 求和用 1156 式 (1)，其中 $F$ 一项为 $C_d(s\ell)^{d-1}F/b$。
* $a=d$。没有部分标号时，公共点只在一只开框内，合计期望 $O_d(\ell^d M)$。
* 后两项中含部分标号的组，在指定 $Q$ 至多花
$$
      C_d\big(\rho^{d-1} R_Q N_Q^{d-2}
                          +\rho^d R_Q N_Q^{d-1}\big)
                         \le B_s q R_Q.
$$

还须控制 $Y$。第一次在每只旧格中启用的支撑来自全局独立样本，故 1155 式 (3) 适用。实际边界面有时属于自己母标号的支撑。若其母标号入样且该面碰旧格，这只旧格必禁用，因此开合并体的到访可由合并前到访支付。也可用 1155 式 (4) 取一般测试输入，再用原边界面的开接触在小扰动下保持。因此
$$
         \mathbb E Y\le C_d\sum_{j=1}^{d-1} b^{j-1}X_j .
$$
最后一项用 $X_{d-1}\le d u^{d-1}$。代入上列估计得到 (1)。$\square$

<a id="limit"></a>

## 4　极限保留哪些性质

对每一组固定样本，用内框内的简单排列室。若每室已有某种开单形划分，全部单形数由固定样本和面数一致控制，取收敛子列即可覆盖原格。它们的开内部仍满足配额。若所用划分还给出对**每一张**指定维数仿射平面的穿越上界，这个界也可在每个满维极限室内保留。因为任一试图违反界的平面只需在有限多只开单形中各取一点，同一子列上这些点最终同时保持。一个原室的内部符号固定，故至多对应一个满维逼近室。对不同平面无需重新挑选子列。

<a id="english"></a>

## English proof

After regrouping, condition independently in each parent on the two tests in (2). Double sampling works for arbitrary open simplices. The sign vectors of their vertices give polynomial trace growth on any set of planes. Thus every future simplex in a chamber satisfies the quota even if it uses new vertices. Success probability is at least one half per parent.

Classify the vertices of simple inner arrangements by their number of new hyperplanes. At most $d-2$ such planes give the first coefficient of $F$ in (1). Complete sections with $d-1$ planes give two endpoints per actual line and use Note 1156. Complete $d$-tuples count only actual common points. All remaining high-order terms use a physical rim. The first arrangement on those rims is controlled by the higher flags in Note 1155. This gives (1). Passing to the limit preserves open-incidence bounds simultaneously for all test flats.
