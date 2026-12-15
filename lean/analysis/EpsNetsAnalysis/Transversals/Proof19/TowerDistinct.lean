module

public import EpsNetsAnalysis.Transversals.Proof19.TowerDistances

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {D I J K : Type} [Fintype D] {R : I → J → Prop}
  {v : Core I J → Vec D} {T : ℤ} {m : ℕ} {z : Signs.Matrix K (m^2)}

theorem lamp_inj (D : Type) [Fintype D] (c : Signs.Sparse z) :
    Function.Injective (lamp D z) := by
  intro r s e
  by_contra n
  have q := away c D n
  rw [e,distance] at q
  linarith [sq_nonneg (m:ℤ)]

theorem point_inj (h : Clean R v) (c : Signs.Sparse z) (a : 0 < m) :
    Function.Injective (points v z) := by
  intro p q e
  have r := congrFun e (.inr (.inl ()))
  rcases p with (i|⟨⟩)|s <;> rcases q with (j|⟨⟩)|t <;>
    simp only [points,pole,ground,lamp,Grid.join,head,Sum.elim_inr,Sum.elim_inl] at r <;>
    try omega
  · have y : v i = v j := by
      ext u
      have f := congrFun e (.inl u)
      change 20*(m:ℤ)*v i u=20*m*v j u at f
      exact mul_left_cancel₀ (by positivity) f
    rw [h.distinct y]
  · rfl
  rw [lamp_inj D c (show lamp D z s = lamp D z t from e)]

omit [Fintype D] in
theorem size (v : Core I J → Vec D) (b : ∀ i, Small (v i) T) (z : Signs.Matrix K (m^2))
    (a : 0 < m) (p : 1 ≤ T) (i : Node I J K) :
    Small (points v z i) (20*(m:ℤ)*T) := by
  have q : (1:ℤ) ≤ m := by omega
  have f := mul_le_mul_of_nonneg_left p (by positivity : (0:ℤ) ≤ 20*m)
  rcases i with (i|⟨⟩)|r
  · exact (Small.scaled (b i) (by positivity : (0:ℤ) ≤ 20*m)).joined
      (Small.joined (fun _ => by simp [head];nlinarith) (fun _ => by simp;nlinarith))
  · refine Small.joined (fun _ => ?_) (Small.joined (fun _ => ?_) (fun _ => ?_))
    all_goals simp [head];omega
  refine Small.joined (fun _ => ?_) (Small.joined (fun _ => ?_) (fun j => ?_))
  · simp;omega
  · simp [head];omega
  simp [scale,Signs.entry,Signs.abs_one,abs_mul]
  omega

end
end EpsNets3D.Transversals.Hard.Tower
