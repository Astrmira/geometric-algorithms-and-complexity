module

public import EpsNetsAnalysis.Transversals.Proof19.TowerDistinct

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid
variable {D I J K : Type} [Fintype D] {R : I → J → Prop}
  {v : Core I J → Vec D} {T : ℤ} {m : ℕ} {z : Signs.Matrix K (m^2)}

theorem rule (h : Clean R v) (c : Signs.Sparse z) (a : 0 < m) :
    Rule R (fun i => Grid.real (points v z i)) := by
  have p : 0 < (m:ℤ)^2 := by positivity
  have b : Function.Injective (fun i => Grid.real (points v z i)) :=
    real_inj.comp (point_inj h c a)
  refine ⟨b,?_,?_,?_,?_⟩
  · intro r y
    constructor
    · rw [step_iff]
      rcases y with (i|⟨⟩)|s
      · simp only [sol,hub,points,lamp_pole,dis_comm (ground m _),higher]
        intro g
        linarith [mul_nonneg p.le (nonneg (v i))]
      · exact fun _ => rfl
      simp [sol,hub,points,lamp_pole]
    rintro rfl
    exact direct b _ ⟨hub,sol_hub r⟩
  · intro r s t
    rw [step_iff]
    simp only [sol,hub,points,dis_comm (pole D m),lamp_pole]
    exact away c D t
  · intro i r
    rw [step_iff]
    simp only [sol,base,hub,points,dis_comm (pole D m),dis_comm (ground m _),lamp_pole,over]
    linarith [mul_pos p (h.positive i)]
  intro r y i
  rw [step_iff]
  rcases y with (j|⟨⟩)|s
  · simp [sol,base,points,core_step h z a]
  · simp [sol,base,points,higher,over]
    linarith
  simp [sol,base,points,over]

end
end EpsNets3D.Transversals.Hard.Tower
