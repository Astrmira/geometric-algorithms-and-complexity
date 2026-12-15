module

public import EpsNetsAnalysis.FiniteBallTables
public import Mathlib.Data.Fin.VecNotation

@[expose] public section
namespace EpsNets3D.Transversals.Columns
open FiniteBallTables

-- 每一行按域元素的自然代表元排列，球表第一项为公共分母。
def site (x : Fin 3) (y : Fin 5) : IntPt3 :=
  ![![(0, 0, -62), (-35, -58, 26), (-6, -36, 14), (6, 36, 14), (35, 58, 26)],
    ![(0, 0, 21), (-46, 19, -66), (110, 6, -19), (-110, -6, -19), (46, -19, -66)],
    ![(0, 0, -42), (18, -39, -16), (-141, -200, 104), (141, 200, 104), (-18, 39, -16)]] x y

def ball (c j : Fin 5) : ScaledBall3 :=
  ![![(1, 0, 0, -21, 1817), (1, -125, -302, -271, 151326), (1, 86, 191, -158, 54134), (1, -86, -191, -158, 54134), (1, 125, 302, -271, 151326)],
    ![(1, -56, -65, -51, 7401), (1, 220, -149, 416, 225427), (1, -53, -31, -28, 3981), (1, -101, -282, -217, 113596), (1, -58, 8, 33, 4981)],
    ![(1, 255, -272, 272, 190396), (1, -51, -11, -10, 3654), (1, 32, -33, -19, 2621), (1, 189, -109, 362, 164479), (1, -36, -12, -23, 2935)],
    ![(1, -255, 272, 272, 190396), (1, 36, 12, -23, 2935), (1, -189, 109, 362, 164479), (1, -32, 33, -19, 2621), (1, 51, 11, -10, 3654)],
    ![(1, 56, 65, -51, 7401), (1, 58, -8, 33, 4981), (1, 101, 282, -217, 113596), (1, 53, 31, -28, 3981), (1, -220, 149, 416, 225427)]] c j

def gap (p : IntPt3) (b : ScaledBall3) : ℤ :=
  b.2.2.2.2 - ((p.1 - b.2.1)^2 + (p.2.1 - b.2.2.1)^2 + (p.2.2 - b.2.2.2.1)^2)

set_option maxRecDepth 8192
set_option maxHeartbeats 1800000

theorem distinct : ∀ x y u v, site x y = site u v → x = u ∧ y = v := by
  decide +kernel

theorem radii : ∀ c j, (ball c j).1 = 1 ∧ 0 < (ball c j).2.2.2.2 := by
  decide +kernel

-- 同时核对全部 375 对的严格余量和开球判定。
theorem margins : ∀ (c j : Fin 5) (x : Fin 3) (y : Fin 5),
    let hit := decide (y.val = (c.val + j.val * x.val) % 5)
    (scaledBallContainsPt (ball c j) (site x y) = true ↔ hit = true) ∧
    (if hit then 12 ≤ gap (site x y) (ball c j) else gap (site x y) (ball c j) ≤ -12) := by
  decide +kernel

theorem realized :
    ∃ P : Fin 3 × Fin 5 → ℝ × ℝ × ℝ, Function.Injective P ∧
      ∀ c j : Fin 5, ∃ B : ContinuousBall3 ℝ, ∀ x y,
        B.contains (P (x,y)) ↔ y.val = (c.val + j.val * x.val) % 5 := by
  refine ⟨fun i => embed (site i.1 i.2), ?_, ?_⟩
  · intro i k h
    exact Prod.ext (distinct _ _ _ _ (embed_injective h)).1
      (distinct _ _ _ _ (embed_injective h)).2
  · intro c j
    have hd : 0 < (ball c j).1 := (radii c j).1.symm ▸ Int.zero_lt_one
    refine ⟨scaledToContinuousBall (ball c j) hd (radii c j).2, ?_⟩
    intro x y
    exact (scaledToContinuousBall_iff (F := ℝ) (ball c j) hd (radii c j).2 (site x y)).trans
      (by simpa using (margins c j x y).1)

end EpsNets3D.Transversals.Columns
