module

public import EpsNetsAnalysis.Transversals.Copies.Offsets

@[expose] public section

namespace EpsNets3D.Transversals.Copies
noncomputable section
open scoped Classical
open Finset

open Module Polyhedral LiftFive
variable {I J : Type} [Fintype I] {s u : Finset I} {i j : I} {x y : V} {k : ℕ} {δ : ℝ}

variable {A : Rail I} {n r : ℕ} {l m : Fin n}


theorem bound [Fintype J] (f : J → ℝ) : ∃ K : ℝ,0 < K ∧ ∀ i,|f i| ≤ K := by
  let M := ∑ i,|f i|
  have p : 0 ≤ M := sum_nonneg fun _ _ => abs_nonneg _
  refine ⟨M+1,by linarith,fun i => ?_⟩
  exact le_trans (single_le_sum (f:=fun j => |f j|) (fun j _ => abs_nonneg _)
    (mem_univ i)) (le_add_of_nonneg_right zero_le_one)

def centers (D : ℝ) (j : Fin n) := D*j.val

def ratio (A : Rail I) (s : Finset I) (i : I) :=
  A.w (A.normal s)/A.v (A.normal s)+2*A.P i A.h

structure Grid (A : Rail I) (n : ℕ) where
  D : ℝ
  η : Fin n → ℝ
  count : 4 ≤ n
  big : 4 < D
  wide : ∀ i,2*|A.P i A.h|+2 < D
  span : ∀ s i,|ratio A s i|+2 < D
  tiny : ∀ j,|η j| < 1
  clean : Mixed A (centers D) η

theorem grid (A : Rail I) (m : 4 ≤ n) : Nonempty (Grid A n) := by
  obtain ⟨k,p,u⟩ := bound (fun i => A.P i A.h)
  obtain ⟨b,h,l⟩ := bound (fun x : Finset I × I => ratio A x.1 x.2)
  let D := 5+2*k+b
  have z : 4 < D := by unfold D;linarith
  have e : Function.Injective (centers D : Fin n → ℝ) := by
    intro i j d
    apply Fin.ext
    exact_mod_cast mul_left_cancel₀ (show D ≠ 0 by linarith) d
  obtain ⟨η,a,g⟩ := offsets A e
  exact ⟨D,η,m,z,fun i => by unfold D;linarith only [u i,h],
    fun s i => by have y : |ratio A s i| ≤ b := l (s,i);unfold D;linarith,a,g⟩

variable (G : Grid A n)

def Grid.Q (m : Fin n) (i : I) := shifted A (centers G.D m) (G.η m) i

@[simp] theorem Grid.unit (m : Fin n) (i : I) : G.Q m i c0=1 :=
  shifted_unit A _ _ i

theorem centers_sub (D : ℝ) (m l : Fin n) :
    centers D m-centers D l=D*((m.val:ℝ)-l.val) := by
  unfold centers
  ring

theorem Grid.gap (h : l < m) : G.D ≤ centers G.D m-centers G.D l := by
  rw [centers_sub]
  have z : 0 ≤ G.D := by linarith [G.big]
  have g : (l.val:ℝ)+1 ≤ m.val := by exact_mod_cast (show l.val+1 ≤ m.val from h)
  exact le_mul_of_one_le_right z (by linarith)

theorem Grid.space (h : l ≠ m) : G.D ≤ |centers G.D m-centers G.D l| := by
  rcases lt_or_gt_of_ne h with h|h
  · exact (G.gap h).trans (le_abs_self _)
  rw [abs_sub_comm]
  exact (G.gap h).trans (le_abs_self _)

end
end EpsNets3D.Transversals.Copies
