module

public import EpsNetsAnalysis.Transversals.Words.Short
public import EpsNetsAnalysis.Transversals.Words.Extremes

@[expose] public section

namespace EpsNets3D.Transversals.Words
noncomputable section
open Finset

/-- 依次以 A、B、C 对应 0、1、2。 -/
def word : Fin 6 → Fin 3 := ![0,2,1,2,1,0]

set_option maxHeartbeats 3000000 in
theorem admissible : separated word ∧ third word := by
  unfold separated third
  decide +kernel

/-- 书中三式同乘八以消去分母。 -/
def exampleC : Fin 3 → Cubic ℤ :=
  ![⟨260,-400,80,0⟩,⟨-105,142,-60,8⟩,⟨0,0,0,0⟩]

theorem finite_check :
    ∀ i : Fin 6, ∀ b : Fin 3, b ≠ word i →
      val (exampleC b) (i.val : ℤ) < val (exampleC (word i)) (i.val : ℤ) := by
  decide +kernel

def wins (P : Fin 3 → Cubic ℝ) (s : Fin 6 → ℝ) :=
  ∀ i b, b ≠ word i → val (P b) (s i) < val (P (word i)) (s i)

theorem sampled : wins (fun b => real (exampleC b)) (fun i => i.val) := by
  intro i b ne
  have h := finite_check i b ne
  unfold val at h
  simp only [val, real]
  exact_mod_cast h

/-- 任意严格递增的六个取样点都不可能兼有指定的胜者和两条无界尾部。
允许区间内部偶尔相切。 -/
theorem impossible (P : Fin 3 → Cubic ℝ) (s : Fin 6 → ℝ) (inc : StrictMono s)
    (win : wins P s) (R : ℝ)
    (both : ∀ b, b ≠ 0 → ∀ x, R < |x| → val (P b) x < val (P 0) x) : False :=
  forbidden (P 0) (P 1) (P 2) R (both 1 (by decide)) (both 2 (by decide))
    (inc (show (1 : Fin 6) < 2 by decide)) (inc (show (2 : Fin 6) < 3 by decide))
    (inc (show (3 : Fin 6) < 4 by decide)) (win 1 1 (by decide)) (win 2 2 (by decide))
    (win 3 1 (by decide)) (win 4 2 (by decide))

end
end EpsNets3D.Transversals.Words
