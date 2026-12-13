module

public import EpsNetsAnalysis.Transversals.Navigation.Core

@[expose] public section

namespace EpsNets3D.Transversals.Nav
noncomputable section
open scoped Classical
open Finset


variable {I J K D : Type} {R : I → J → Prop} {S T : Finset I}
  {w : I → ℝ} {y : J → ℝ} {i : I} {j : J} {B : ℝ} {n : ℕ}

variable [Fintype I] [Fintype J]

def rev (R : I → J → Prop) (j : J) (i : I) := R i j

structure Packing (R : I → J → Prop) (y : J → ℝ) : Prop where
  lo : ∀ j, 0 ≤ y j
  cap : ∀ i, load (rev R) y i ≤ 1

theorem transpose (R : I → J → Prop) (w : I → ℝ) (y : J → ℝ) :
    ∑ j, y j * load R w j = ∑ i, w i * load (rev R) y i := by
  simp only [load,sum_filter,mul_sum]
  rw [sum_comm]
  refine sum_congr rfl (fun i _ => sum_congr rfl (fun j _ => ?_))
  by_cases v : R i j <;> simp [rev,mul_comm,v]

theorem Feasible.test (h : Feasible R w) (t : ∀ j, 0 ≤ y j) :
    ∑ j, y j ≤ ∑ i, w i * load (rev R) y i := by
  rw [←transpose]
  exact sum_le_sum fun j _ => le_mul_of_one_le_right (t j) (h.hit j)

theorem Feasible.weak (h : Feasible R w) (b : Packing R y) : ∑ j, y j ≤ ∑ i, w i :=
  (h.test b.lo).trans (sum_le_sum fun i _ => mul_le_of_le_one_right (h.lo i) (b.cap i))

theorem Packing.lp (b : Packing R y) (h : Solvable R) : ∑ j, y j ≤ Nav.lp R := by
  obtain ⟨w,f,g⟩ := h.optimal
  exact (f.weak b).trans_eq g

theorem Feasible.equal (h : Feasible R w) (b : Packing R y) (c : (∑ i,w i) = ∑ j,y j)
    (s : Solvable R) : lp R = ∑ i,w i := le_antisymm h.lp_le (c.le.trans (b.lp s))

theorem degree_bound (h : Feasible R w) (d : ℕ)
    (c : ∀ i, (univ.filter (R i)).card ≤ d) :
    (Fintype.card J:ℝ) ≤ (∑ i, w i)*d := by
  have a := h.test (y:=fun _ => (1:ℝ)) (fun _ => zero_le_one)
  rw [sum_const,card_univ,nsmul_eq_mul,mul_one] at a
  rw [sum_mul]
  refine a.trans (sum_le_sum (fun i _ => mul_le_mul_of_nonneg_left ?_ (h.lo i)))
  rw [load_one]
  exact Nat.cast_le.mpr (c i)

theorem cardinal_lower {d : ℕ} (c : ∀ i, (univ.filter (R i)).card ≤ d)
    (h : Cover R S) : Fintype.card J ≤ S.card*d := by
  have b := degree_bound h.relax d c
  rw [pick_sum] at b
  exact_mod_cast b

end
end EpsNets3D.Transversals.Nav
