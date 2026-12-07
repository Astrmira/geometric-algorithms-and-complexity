"""实验 07：二维全平面 9/7 猜想的极端多尺度反例搜寻 + 按 OPT=2..6 分层极值探针。

在动手写全平面严格证明之前，先用最狠的定向对抗搜寻检查两个致命盲区：
1. 极端多尺度半径（r_max / r_min 高达 10^6，允许夹角接近 90° 的单向覆盖！）
2. 分别锁定 OPT = 2, 3, 4, 5, 6 的最大可能间隙（特别核查 OPT=2 是否恒有 LP=2，OPT=6 是否恒有 LP=6，
   以及 OPT=3, 4, 5 能否在极不对称/极端多尺度/自由进化下突破 9/7 = 1.2857142857！）

所有坐标严格在纯整数 Z^2 上，所有判定基于精确平方距离与精确有理对偶证书。
"""

from __future__ import annotations

from fractions import Fraction
import math
import random
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from src.exact_nav import IntPoint, build_local_cover, pairwise_sq_dist_matrix
from src.lp_cert import solve_and_certify_local


def eval_2d_exact(pts: list[IntPoint]) -> tuple[Fraction, int, Fraction]:
    """精确评估 2D 纯整数点集（原点为索引 0）的精确间隙（Fraction）、OPT 与 LP 认证下界。"""
    d2 = pairwise_sq_dist_matrix(pts)
    inst = build_local_cover(d2, 0)
    res = solve_and_certify_local(d2, inst)
    gap = Fraction(res.ilp_opt) / res.lp_lower_cert
    return gap, res.ilp_opt, res.lp_lower_cert


def polar_to_int(r: float, theta_rad: float) -> IntPoint:
    return (int(round(r * math.cos(theta_rad))), int(round(r * math.sin(theta_rad))))


def build_dedup(raw: list[IntPoint]) -> list[IntPoint]:
    pts: list[IntPoint] = [(0, 0)]
    seen = {(0, 0)}
    for p in raw:
        if p != (0, 0) and p not in seen:
            seen.add(p)
            pts.append(p)
    return pts


def run_multiscale_structured_sweep() -> dict[int, tuple[Fraction, str, list[IntPoint]]]:
    """扫描极端多尺度同心环、极速对数螺旋、多壳交错与扇形簇（覆盖 1 : 10^5 尺度比）。"""
    best_by_opt: dict[int, tuple[Fraction, str, list[IntPoint]]] = {}

    def record(pts: list[IntPoint], label: str) -> None:
        if len(pts) < 4:
            return
        gap, opt, lp = eval_2d_exact(pts)
        prev = best_by_opt.get(opt)
        if prev is None or gap > prev[0]:
            best_by_opt[opt] = (gap, f"{label} (n={len(pts)-1}, OPT={opt}, LP={lp})", pts)

    # 1. 极端多尺度双环（覆盖半径比 1.01 到 10000，含几乎 90° 单向覆盖！）
    r1 = 1000.0
    for m1 in (3, 4, 5, 6, 7, 8, 9, 10, 11):
        for m2 in (3, 4, 5, 6, 7, 8, 9, 10, 11):
            for mult in (1.02, 1.15, 1.5, 2.5, 10.0, 100.0, 10000.0):
                for shift in (0.0, 0.25, 0.5):
                    raw = [
                        polar_to_int(r1, 2.0 * math.pi * i / m1) for i in range(m1)
                    ] + [
                        polar_to_int(r1 * mult, 2.0 * math.pi * (j + shift) / m2)
                        for j in range(m2)
                    ]
                    record(build_dedup(raw), f"双环(m1={m1},m2={m2},x{mult},sh={shift})")

    # 2. 极端多尺度三环（三层几何级数 r = 100, 100*k, 100*k^2）
    for m in (3, 4, 5, 6, 7, 8):
        for mult in (1.2, 2.0, 10.0, 100.0):
            for sh1 in (0.0, 0.33, 0.5):
                for sh2 in (0.0, 0.5, 0.67):
                    raw = []
                    for i in range(m):
                        raw.append(polar_to_int(100.0, 2.0 * math.pi * i / m))
                        raw.append(polar_to_int(100.0 * mult, 2.0 * math.pi * (i + sh1) / m))
                        raw.append(polar_to_int(100.0 * mult * mult, 2.0 * math.pi * (i + sh2) / m))
                    record(build_dedup(raw), f"三环(m={m},x{mult},sh={sh1}/{sh2})")

    # 3. 极速对数螺旋（允许相邻步半径翻 2~50 倍，强行制造单向长角覆盖环！）
    for n_pts in (5, 6, 7, 8, 9, 10, 11, 13, 15, 18):
        for deg in (25, 36, 45, 51.428, 55, 60, 65, 72, 80, 85, 89, 100, 115, 120, 137.5):
            for ratio in (1.01, 1.05, 1.2, 1.8, 3.0, 10.0):
                raw = []
                r = 100.0
                for j in range(n_pts):
                    if r > 1e12:
                        break
                    raw.append(polar_to_int(r, math.radians(j * deg)))
                    r *= ratio
                record(build_dedup(raw), f"极速螺旋(n={n_pts},deg={deg},r={ratio})")

    # 4. 专门针对“半平面内部”与“近 180° 弧段”的非环绕极端多尺度点集
    rng = random.Random(2026120501)
    for trial in range(1500):
        n_pts = rng.choice((5, 6, 7, 8, 9, 10, 12, 15, 20))
        arc_deg = rng.choice((80.0, 150.0, 179.0, 220.0, 270.0, 360.0))
        log_span = rng.choice((0.0, 0.2, 1.0, 3.0, 6.0))  # 半径跨度 1 到 10^6！
        raw = []
        for _ in range(n_pts):
            th = math.radians(rng.uniform(0.0, arc_deg))
            r = 1000.0 * (10.0 ** rng.uniform(0.0, log_span))
            raw.append(polar_to_int(r, th))
        record(build_dedup(raw), f"极端多尺度随机(n={n_pts},arc={arc_deg},span=10^{log_span},t={trial})")

    return best_by_opt


def adversarial_evolve_2d(
    target_opt: int | None,
    restarts: int = 12,
    steps: int = 500,
    seed: int = 20261205,
) -> tuple[Fraction, int, Fraction, list[IntPoint]]:
    """在极坐标 (log r, theta) 空间做高强度定向模拟退火进化，专攻突破 9/7 或刷新指定 OPT 的最大间隙！"""
    rng = random.Random(seed)
    global_best: tuple[Fraction, int, Fraction, list[IntPoint]] = (Fraction(0), 0, Fraction(1), [(0, 0)])

    def make_pts(params: list[tuple[float, float]]) -> list[IntPoint]:
        raw = [polar_to_int(1000.0 * math.exp(lr), th) for lr, th in params]
        return build_dedup(raw)

    for r_idx in range(restarts):
        # 多样化初始化：极速多尺度 + 窄环 + 正多边形微扰
        init_mode = r_idx % 4
        if init_mode == 0:
            n_init = rng.randint(6, 14)
            params = [(rng.uniform(0.0, 8.0), rng.uniform(0.0, 2.0 * math.pi)) for _ in range(n_init)]
        elif init_mode == 1:
            n_init = rng.choice((7, 8, 9, 10, 11, 13, 14))
            params = [
                (rng.uniform(0.0, 0.5), 2.0 * math.pi * i / n_init + rng.uniform(-0.08, 0.08))
                for i in range(n_init)
            ]
        elif init_mode == 2:
            # 双层交错极速初始化
            m = rng.choice((4, 5, 6, 7, 8))
            lr2 = rng.uniform(0.5, 7.0)
            params = [(0.0, 2.0 * math.pi * i / m) for i in range(m)] + [
                (lr2, 2.0 * math.pi * (i + 0.5) / m) for i in range(m)
            ]
        else:
            # 三层螺旋初始化
            n_init = rng.randint(8, 16)
            step = rng.uniform(0.5, 1.3)
            dlr = rng.uniform(0.1, 0.8)
            params = [(i * dlr, i * step) for i in range(n_init)]

        pts = make_pts(params)
        if len(pts) < 4:
            continue
        cur_gap, cur_opt, cur_lp = eval_2d_exact(pts)

        def score(gap: Fraction, opt: int) -> float:
            if target_opt is None:
                return float(gap)
            if opt == target_opt:
                return float(gap) + 10.0
            return float(gap) - 0.5 * abs(opt - target_opt)

        cur_sc = score(cur_gap, cur_opt)
        if (target_opt is None or cur_opt == target_opt) and cur_gap > global_best[0]:
            global_best = (cur_gap, cur_opt, cur_lp, pts)

        for step_idx in range(steps):
            cand = list(params)
            op = rng.random()
            temp = max(0.002, 0.08 * (1.0 - step_idx / steps))
            if op < 0.45:
                # 微调单个点的 (log r, theta)
                i = rng.randrange(len(cand))
                lr, th = cand[i]
                lr_new = max(-2.0, min(14.0, lr + rng.gauss(0.0, 0.6 * (0.2 + temp * 8))))
                th_new = (th + rng.gauss(0.0, 0.25 * (0.15 + temp * 8))) % (2.0 * math.pi)
                cand[i] = (lr_new, th_new)
            elif op < 0.70:
                # 精准小步微调（卡 60° / 边界临界相变）
                i = rng.randrange(len(cand))
                lr, th = cand[i]
                cand[i] = (
                    max(-2.0, min(14.0, lr + rng.gauss(0.0, 0.04))),
                    (th + rng.gauss(0.0, 0.03)) % (2.0 * math.pi),
                )
            elif op < 0.85 and len(cand) < 22:
                # 添加新点（特别容易尝试在两已有方向中间插入小半径/大半径点）
                if rng.random() < 0.5 and len(cand) >= 2:
                    a, b = rng.sample(cand, 2)
                    lr_new = max(-2.0, min(14.0, 0.5 * (a[0] + b[0]) + rng.uniform(-2.0, 2.0)))
                    th_new = (0.5 * (a[1] + b[1]) + rng.uniform(-0.3, 0.3)) % (2.0 * math.pi)
                else:
                    lr_new = rng.uniform(-1.0, 10.0)
                    th_new = rng.uniform(0.0, 2.0 * math.pi)
                cand.append((lr_new, th_new))
            elif len(cand) > 5:
                # 删除一个点
                del cand[rng.randrange(len(cand))]
            else:
                # 全局缩放半径指数
                scale = rng.uniform(0.5, 1.8)
                cand = [(max(-2.0, min(14.0, lr * scale)), th) for lr, th in cand]

            cand_pts = make_pts(cand)
            if len(cand_pts) < 4:
                continue
            g, o, lp = eval_2d_exact(cand_pts)
            sc = score(g, o)
            if sc >= cur_sc or rng.random() < math.exp((sc - cur_sc) / temp):
                params = cand
                cur_gap, cur_opt, cur_lp, cur_sc = g, o, lp, sc
                if (target_opt is None or o == target_opt) and g > global_best[0]:
                    global_best = (g, o, lp, cand_pts)

    return global_best


def main() -> None:
    print("=" * 100)
    print("【阶段一】极端多尺度 2D 构型全扫描（半径比最高 1 : 10^6，按 OPT=1..6 分类统计）")
    print("=" * 100)
    best_by_opt = run_multiscale_structured_sweep()
    for opt in sorted(best_by_opt):
        gap, label, _ = best_by_opt[opt]
        flag = "  ★★★ 突破 9/7！！" if gap > Fraction(9, 7) else ""
        print(f"  OPT={opt} | 最高间隙 = {gap} ({float(gap):.6f}) | {label}{flag}")

    print("\n" + "=" * 100)
    print("【阶段二】按 OPT = 2, 3, 4, 5, 6 与无限制分别做高强度极端多尺度模拟退火（极坐标 log-r 空间）")
    print("=" * 100)
    for target in (None, 2, 3, 4, 5, 6):
        name = "无限制" if target is None else f"锁定 OPT={target}"
        restarts = 16 if target is None else 10
        steps = 600 if target is None else 450
        gap, opt, lp, pts = adversarial_evolve_2d(
            target_opt=target,
            restarts=restarts,
            steps=steps,
            seed=20261205 + (0 if target is None else target * 1000),
        )
        flag = "  ★★★ 突破 9/7！！" if gap > Fraction(9, 7) else ""
        print(f"  [{name:10s}] 最高间隙 = {gap} ({float(gap):.6f}) | OPT={opt} | LP={lp} | n={len(pts)-1}{flag}")
        if gap > Fraction(9, 7) or (target == 2 and gap > 1) or (target == 4 and gap > Fraction(6, 5)):
            print(f"      -> 极值构型坐标（不含原点）：{pts[1:]}")


if __name__ == "__main__":
    main()
