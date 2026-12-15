module

public import EpsNetsAnalysis.Transversals.Proof19.GridFrame

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {A B D I J : Type} [Fintype A] [Fintype B] [Fintype D]
  [Fintype I] [Fintype J] {L k h : ℕ} {R : I → J → Prop} {T : ℤ}

open Signs
def sketchLeft (w : Signs.Matrix I L) (i : I) : Vec (Unit ⊕ Fin L) :=
  join (head 1) (entry w i)

def sketchRight (w : Signs.Matrix I L) (R : I → J → Prop) (j : J) : Vec (Unit ⊕ Fin L) :=
  join (head (-(L:ℤ))) (scale 2 (fun r => ∑ a ∈ req R j, entry w a r))

omit [Fintype J] in
theorem sketch_dot (w : Signs.Matrix I L) (i : I) (j : J) :
    dot (sketchLeft w i) (sketchRight w R j) = -(L:ℤ) + 2 * ∑ a ∈ req R j, corr w i a := by
  simp only [sketchLeft,sketchRight,join_dot,head_dot,scale_right,one_mul]
  unfold dot corr
  simp only [mul_sum]
  rw [sum_comm]

omit [Fintype J] in
theorem sketch_right_le (w : Signs.Matrix I L) (r : ∀ j, (req R j).card ≤ k)
    (a : (L:ℤ) ≤ T) (b : 2*(k:ℤ) ≤ T) (j : J) : Small (sketchRight w R j) T := by
  refine Small.joined (fun _ => ?_) ?_
  · simpa [head]
  intro i
  rw [scale,abs_mul]
  have h : |∑ x ∈ req R j, entry w x i| ≤ (k:ℤ) :=
    (abs_sum_le_sum_abs _ _).trans (by simpa [entry,abs_one] using r j)
  norm_num
  omega

theorem sketch (p : 0 < k) (r : ∀ j, (req R j).card ≤ k) (u : 400*k*h ≤ L)
    (c : Fintype.card I * Fintype.card J < 2^h)
    (a : (L:ℤ) ≤ T) (b : 2*(k:ℤ) ≤ T) : Nonempty (Frame R (Unit ⊕ Fin L) T) := by
  obtain ⟨w,v⟩ := projection p r u c
  refine ⟨sketchLeft w,sketchRight w R,?_,sketch_right_le w r a b,?_⟩
  · intro i
    refine Small.joined (fun _ => ?_) (fun _ => ?_)
    · simp [head];omega
    simp [entry,abs_one];omega
  intro i j
  rw [sketch_dot]
  have := v i j
  by_cases z : R i j
  · have := this.1 z
    exact iff_of_true z (by omega)
  have := this.2 z
  exact iff_of_false z (by omega)

end
end EpsNets3D.Transversals.Hard.Grid
