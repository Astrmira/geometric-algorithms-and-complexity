module

public import EpsNetsAnalysis.Transversals.Proof19.GridExact

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {A B D I J : Type} [Fintype A] [Fintype B] [Fintype D]
  [Fintype I] {L k h : ℕ} {R : I → J → Prop} {T : ℤ}
variable {w : Signs.Matrix J L} {g : Frame R D T}

theorem bounds (p : 1 ≤ T) :
    T ≤ weight T ∧ wide T ≤ weight T ∧ gain T*T ≤ weight T ∧ 0 < weight T := by
  unfold wide weight gain
  have a := pow_le_pow_right₀ p (by decide : 2 ≤ 6)
  have b := pow_le_pow_right₀ p (by decide : 5 ≤ 6)
  have c := pow_le_pow_right₀ p (by decide : 1 ≤ 6)
  rw [pow_one] at c
  refine ⟨?_,?_,?_,?_⟩ <;> linarith

theorem bounded (a : Room I D T) (g : Frame R D T) (w : Signs.Matrix J L)
    (i : Core I J) : Small (sites g w i) (weight T) := by
  obtain ⟨v,r,t,p⟩ := bounds a.one
  have h := a.one
  cases i with
  | inl i =>
    refine Small.joined (fun _ => ?_) (Small.joined ((arm_bound (g:=g) a i).mono v) ?_)
    · rw [head,abs_of_nonneg (show 0 ≤ wide T by unfold wide;positivity)];exact r
    intro i;simp [p.le]
  | inr j =>
    refine Small.joined (fun _ => ?_) (Small.joined ?_ ?_)
    · simpa [head] using p.le
    · exact ((tip_bound (g:=g) (by omega) j).scaled
        (show 0 ≤ gain T by unfold gain;positivity)).mono t
    intro i
    rw [scale,abs_mul,abs_of_pos p,Signs.entry,Signs.abs_one,mul_one]

end
end EpsNets3D.Transversals.Hard.Grid
