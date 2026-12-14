module

public import EpsNetsAnalysis.Transversals.Remaining.GapConstants

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ} {V E T : Type} [Fintype V] [Fintype E]
variable {h : ℕ} [Fintype T]

theorem bundle_exists (g : ℕ) (c : Fintype.card E = 72*h) :
    Nonempty (Bundle E (Fin (cellsPer g*h)) g) := by
  apply Fintype.card_eq.mp
  rw [Fintype.card_prod,Fintype.card_prod,socket_count,c,Fintype.card_fin,Fintype.card_fin,
    cellsPer]
  ring

theorem number_sites (g : ℕ) (x : Fintype.card V = 48*h) (c : Fintype.card E = 72*h)
    (p : Fintype.card T = cellsPer g*h) :
    Fintype.card (Column V E T g) = totalPer g*h := by
  rw [Fintype.card_sum,Fintype.card_sum,Fintype.card_prod,Fintype.card_prod,x,c,p,
    Fintype.card_fin,(cell_card g).1,totalPer]
  ring

theorem number_rows (g : ℕ) (c : Fintype.card E = 72*h)
    (p : Fintype.card T = cellsPer g*h) :
    Fintype.card (Row E T g) = totalPer g*h := by
  rw [Fintype.card_sum,Fintype.card_prod,Fintype.card_prod,c,p,panel_count,(cell_card g).2,
    totalPer,cellsPer]
  ring

theorem amount_at (g : ℕ) (x : Fintype.card V = 48*h) (c : Fintype.card E = 72*h)
    (p : Fintype.card T = cellsPer g*h) :
    Fintype.card T * (8*sheets g) + Fintype.card E * (6*g) + Fintype.card V + 2*(18*h) =
      targetPer g*h := by
  rw [p,c,x,targetPer];ring

theorem b_floor (g h : ℕ) : 24*h ≤ cellsPer g*h :=
  Nat.mul_le_mul_right h (by unfold cellsPer;omega)

end
end EpsNets3D.Transversals.LongGap
