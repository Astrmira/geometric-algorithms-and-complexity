"""复算均匀零假设的有限样本误报上界，汇总同一批盲测的配对结果。"""

from collections import Counter
from fractions import Fraction
from math import comb, log, log10
from pathlib import Path
import json


def false_positive_bound(n):
    """按候选重量求并界；所有二项尾概率共用分母，全程整数运算。"""
    m = 4 * n
    triples = comb(n, 3)
    numerator = 0
    for weight in range((40 * n + 99) // 100, 56 * n // 100 + 1):
        odd = weight * comb(n - weight, 2) + comb(weight, 3)
        even = triples - odd
        term = even ** m
        tail = term
        for j in range(m // 10):
            term = term * (m - j) * odd // ((j + 1) * even)
            tail += term
        numerator += comb(n, weight) * tail
    return min(Fraction(1), Fraction(numerator, triples ** m))


def verify_small_tail():
    """用独立的二项式展开核对递推，防止整数除法或尾部端点出错。"""
    n = 9
    m, total = 4 * n, comb(n, 3)
    direct = Fraction()
    for w in range((40 * n + 99) // 100, 56 * n // 100 + 1):
        odd = w * comb(n - w, 2) + comb(w, 3)
        for j in range(m // 10 + 1):
            direct += Fraction(comb(n, w) * comb(m, j) * odd**j * (total-odd)**(m-j), total**m)
    assert false_positive_bound(n) == min(1, direct)


def read_records(path):
    return json.loads(path.read_text(encoding="utf-8"))["样本"]


def summarize():
    root = Path(__file__).resolve().parent
    names = ["blind_baseline_seed182605917.json", "blind_refined_seed182605917.json",
             "control_random_start_seed182605917.json"]
    groups = [read_records(root / name) for name in names]
    # 三组实验必须在同一批样本上，隐藏真值只用于事后诊断。
    keys = [[(r["n"], r["样本"], r["模型"], r["隐藏补集残差"], r["隐藏补集重量"]) for r in g] for g in groups]
    assert keys[0] == keys[1] == keys[2]
    for n in sorted({r["n"] for r in groups[0]}):
        bound = false_positive_bound(n)
        by_model = []
        for g in groups:
            by_model.append(dict(Counter(r["模型"] for r in g if r["n"] == n and r["检出"])))
        print(f"规模 {n}，均匀误报并界的常用对数 {log10(bound.numerator)-log10(bound.denominator):.2f}，三组检出 {by_model}")
    # 固定比例噪声和窄重量窗口下，信息论充分密度的极限值。
    alpha = 0.48
    eta = 3 * 0.48 * 0.04
    odd = (1 - (1 - 2 * alpha)**3) / 2
    entropy = -alpha * log(alpha) - (1 - alpha) * log(1 - alpha)
    divergence = eta * log(eta / odd) + (1 - eta) * log((1 - eta) / (1 - odd))
    print(f"收窄重量与残差窗口时，信息论充分密度界为 {entropy / divergence:.5f}")


if __name__ == "__main__":
    verify_small_tail()
    summarize()

