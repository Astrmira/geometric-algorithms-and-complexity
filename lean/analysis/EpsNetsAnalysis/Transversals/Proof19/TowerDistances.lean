module

public import EpsNetsAnalysis.Transversals.Proof19.TowerSites

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {D I J K : Type} [Fintype D] {R : I → J → Prop}
  {v : Core I J → Vec D} {T : ℤ} {m : ℕ} {z : Signs.Matrix K (m^2)}

theorem over (z : Signs.Matrix K (m^2)) (r : K) (x : Vec D) :
    dis (lamp D z r) (ground m x) = 89*(m:ℤ)^2 + 400*m^2*dot x x := by
  rw [distance,lamp_norm]
  simp [lamp,ground];ring

theorem higher (m : ℕ) (x : Vec D) :
    dis (pole D m) (ground m x) = 100*(m:ℤ)^2 + 400*m^2*dot x x := by
  rw [distance]
  simp [pole,ground];ring

theorem core_dis (m : ℕ) (x y : Vec D) :
    dis (ground m x) (ground m y) = 400*(m:ℤ)^2 * dis x y := by
  rw [distance,distance]
  simp [ground];ring

theorem core_step (h : Clean R v) (z : Signs.Matrix K (m^2)) (a : 0 < m) (r : K) (i j : Core I J) :
    dis (ground m (v i)) (ground m (v j)) < dis (lamp D z r) (ground m (v j)) ↔
      scheme R i j := by
  rw [core_dis,over,distance]
  have p : 0 < (m:ℤ)^2 := by positivity
  constructor
  · intro b
    by_contra f
    have k : dot (v i) (v i) - 2 * dot (v i) (v j) ≥ 1 := by
      have := h.lose i j f
      omega
    linarith [mul_le_mul_of_nonneg_left k p.le]
  intro b
  linarith [mul_lt_mul_of_pos_left (h.win i j b) p]

theorem step_iff {A : Type} (x : A → Vec D) (s y z : A) :
    step (fun a => Grid.real (x a)) s y z ↔ dis (x y) (x z) < dis (x s) (x z) := by
  simp only [step]
  rw [←sq_lt_sq₀ dist_nonneg dist_nonneg,real_dis,real_dis]
  exact_mod_cast Iff.rfl

end
end EpsNets3D.Transversals.Hard.Tower
