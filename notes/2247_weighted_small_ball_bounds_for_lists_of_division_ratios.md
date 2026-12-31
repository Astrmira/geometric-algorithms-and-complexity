# 2247　每点只分对数多份，四个分比的任意加权和都少碰撞

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2229](2229_short_integer_sums_from_frequent_differences_with_error.md) · [2244](2244_private_coefficients_in_short_balanced_rows.md) · [2246](2246_batches_of_division_ratios_free_of_short_integer_relations.md) · [有限核验](../experiments/handbook_20261223/private_balance_tables_and_additive_energy_of_ratios.py)

<a id="main"></a>

<a id="s1"></a>

## 1　保留重复出现的分比

假设弱网上极限主幂达到 $3/2$。沿用 [2246](2246_batches_of_division_ratios_free_of_short_integer_relations.md#s1) 的母行三元组和 $t_e\in(0,1)$。取 $0\le\theta<1$，$r=h\exp(m^\theta)$。按长度 $r$ 的半开区间给实数分格。一份三元组名单 $\mathcal A$ 的 $N$ 表示记录数，$M$ 表示分比占到的不同格数。

**定理。** 存在 $\delta>0$，横跨度至多 $m^\delta/m$ 时，除至多 $m^{4-\delta}$ 个三元组，每组可以交给自己的某一个端点，每点再分成 $O(\ln m)$ 份名单。每一份非空名单中
$$
           M\ge m^\delta,\qquad
           \max_{\text{格}}\#\{\text{本格记录}\}
                      \le m^{\delta_0}N/M ,
$$
其中 $\delta_0>0$ 可预先任意指定，$\delta$ 可依赖它。更重要的是，在任选四份非空名单中各独立均匀抽取一条记录，记分比为 $t_1,\ldots,t_4$，允许重复使用同一份名单。对任意实系数 $|a_j|\ge1$ 和任意实数 $b$ 有
$$
      \boxed{\Pr\left(\left|\sum_{j=1}^4 a_jt_j-b\right|\le r\right)
                        \le \frac{m^{-\delta}}{(M_1M_2M_3M_4)^{1/4}}.}     \tag{1}
$$
例如同一份名单的两项和，在误差 $r$ 内发生碰撞的概率至多 $m^{-\delta}/M$。这里按记录均匀抽样，不能先把重复值删掉。和 [2246](2246_batches_of_division_ratios_free_of_short_integer_relations.md) 相比，所需分组数较少，控制的是概率。

<a id="s2"></a>

## 2　从高能量部分抽出可读值

给一组至多 $m^{O(1)}$ 个不同的整数 $S$，令 $n=|S|$，定义
$$
 E(S)=\#\{(x,y,z,w)\in S^4:x-y=z-w\}.
$$
取充分小的固定 $\beta>0$。可以拿出一张 $O(m^{2\beta}\ln^2 m)$ 项的实数表，分出可用此表整数线性读出的部分和一个余集 $S_0$。读数系数绝对值和为 $m^{O(1)}$，余集为空或满足
$$
                       E(S_0)<m^{-\beta}|S_0|^3.                    \tag{2}
$$

事实上若 $E(S)\ge m^{-\beta} n^3$，重数至少 $m^{-\beta}n/2$ 的差贡献至少一半能量，涉及至少 $m^{-\beta}n^2/2$ 个数对。故有一个起点到至少 $m^{-\beta}n/2$ 个终点的差都这么频繁。用 [2229 第三节](2229_short_integer_sums_from_frequent_differences_with_error.md#s3) 的匹配过程，全体非零频繁差都可以用 $O(m^\beta\ln(2n))$ 个差经长度不超过 $n$ 的路径给出。加上该起点，这些终点都能读出，差为零时用起点本身。移去这些数再做，至多 $O(m^\beta\ln m)$ 轮结束。注意输入整数可以极大，整数行的大小只与集合规模有关。

<a id="s3"></a>

## 3　把三元组派给端点

对每点的左端和右端两种身份分开，把分比换为格号 $\lfloor t_e/r\rfloor$。按每个格号的出现次数 $[D,2D)$ 分档，$D$ 取二的幂。对每档不同格号使用第二节，表中各数乘上 $r$ 后，读出原分比的误差至多 $r$。每点总表长 $O(m^{2\beta}\ln^3 m)$。

两端都落入可读部分的三元组至多 $m^{4-\sigma}$ 个，$\sigma>0$ 固定。理由同 [2246 第二节](2246_batches_of_division_ratios_free_of_short_integer_relations.md#s2)，用两个端点各自的近似组成权 $1-t,-1,t$。取 [2244](2244_private_coefficients_in_short_balanced_rows.md#s1) 的 $a=1/2$、$\rho=1/4$，稍增 $\theta$。先用其给出的指数选择充分小的 $\beta$，再令 $\delta$ 足够小，以容纳表长和每旗 $O(m^{2\delta})$ 次出现。

其余三元组任选一个在余集中的端点交给它。设某档余集有 $n_0$ 个不同格号，原有至少 $D n_0$ 条记录。取 $0<\alpha<\min(\beta/8,\delta_0)$。若派到的记录少于 $m^{-\alpha}D n_0$，直接舍去该档派到的记录。所有档合计至多损失 $m^{4+2\delta-\alpha+o(1)}$，因为每面旗至多用 $O(m^{2\delta})$ 次。取 $\delta<\min(\sigma,\alpha/4)$ 并留固定余量，这两次舍去的总量足够小。

留下的每档就是一份名单，有
$$
 N\ge m^{-\alpha}D n_0,\qquad
 n_0\ge M\ge N/(2D),\qquad n_0>m^\beta .
$$
末式由 $E(S_0)\ge n_0^2$ 和 (2) 得出。故 $M\ge m^\delta$，最大格重数至多 $2m^\alpha N/M$。

<a id="s4"></a>

## 4　系数可以在最后选择

对这份名单取四次独立均匀抽样，分比记为 $Z,Z',Z'',Z'''$。对固定 $C>0$，
$$
   \Pr(|Z-Z'-Z''+Z'''|\le Cr)
    \ll_C \frac{(2D)^4 E(S_0)}{N^4}
    \ll_C m^{4\alpha-\beta}/M.                                     \tag{3}
$$
整数格号的两个差只相差 $O_C(1)$。每个错位的配对数由 Cauchy 不等式上界为同一差的配对数之和，给出第一步。把 $Z$ 全换成 $aZ$，$|a|\ge1$，左边不会增大。

若 $U,V$ 独立，且 $U',V'$ 是独立副本，则
$$
 \sup_c\Pr(|U+V-c|\le Cr)
 \ll_C \big[\Pr(|U-U'|\le r)\Pr(|V-V'|\le r)\big]^{1/2}.
$$
把两边变量分别放入长 $r$ 的格，在每种允许错位下对格概率用 Cauchy 即可。先对两两之和用这一式，再分别对其碰撞中的两份差使用。由 (3) 得 (1)，把 $\delta$ 再取小即可。名单和指派在选择这四个系数以前就已固定。
