module

public import EpsNetsAnalysis.NineteenExact

@[expose] public section
namespace EpsNets3D.Transversals.Deletion
open Nineteen FiniteBallTables Finset

-- 正文按原表的零基行号依次删去 3、8、10。删去后不再重编号。
def retained (n : ℕ) :=
  ((List.range 19).filter (fun i => !([3,8,10].take (19-n)).contains i)).map point

private theorem compare (n : ℕ) (lo : 16 ≤ n) (hi : n ≤ 19) :
    (∀ p ∈ retained n, p ∈ sample n) ∧ (∀ p ∈ sample n, p ∈ retained n) := by
  have hn : n = 16 ∨ n = 17 ∨ n = 18 ∨ n = 19 := by omega
  rcases hn with rfl|rfl|rfl|rfl <;> decide +kernel

open scoped Classical

theorem equality (n : ℕ) (lo : 16 ≤ n) (hi : n ≤ 19) :
    sites (retained n) = sites (sample n) := by
  have eq : (retained n).toFinset = (sample n).toFinset := by
    ext x
    simp only [List.mem_toFinset]
    exact ⟨(compare n lo hi).1 x,(compare n lo hi).2 x⟩
  unfold sites
  rw [eq]

theorem optima (n : ℕ) (lo : 16 ≤ n) (hi : n ≤ 19) :
    let P := sites (retained n)
    P.card = n ∧
    (StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (3/n)
      P (sites (chosen n)) ∧ (sites (chosen n)).card = n-5) ∧
    (∀ S, StrongNetAtLeast (ContinuousBall3.contains (F := ℝ)) (3/n)
      P S → n-5 ≤ S.card) ∧
    (∃ w, FractionalThree P w ∧ ∑ p ∈ P, w p = (n:ℝ)/3) ∧
    (∀ w, FractionalThree P w → (n:ℝ)/3 ≤ ∑ p ∈ P, w p) := by
  rw [equality n lo hi]
  obtain ⟨h₁,h₂,h₃⟩ := integral_optimum n lo hi
  exact ⟨h₁,h₂,h₃,fractional_optimum n lo hi⟩

end EpsNets3D.Transversals.Deletion
