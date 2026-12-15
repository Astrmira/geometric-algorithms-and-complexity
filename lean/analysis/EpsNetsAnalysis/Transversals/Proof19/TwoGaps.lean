module

public import EpsNetsAnalysis.Transversals.Proof19.GapRange

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Rate
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J K V : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype V]
  {R : I → J → Prop} {N b k e m t n q r d : ℕ} {α β : ℝ}

open Code
theorem quadratic (h : k ≤ n) (p : 0 < n) : 800*k*n + 7001*n ≤ 7801*n^2 := by
  nlinarith [Nat.mul_le_mul_right n h]

theorem both {F : Type} [Field F] [Fintype F] (f : Fintype.card F = q)
    (z : k = q+1) (v : 0 < t) :
    Gap (total k t) t (7003*bits (total k t)) (12*k+7) (5*(q:ℝ)/12) ∧
    Gap (total k t) t (7801*bits (total k t)^2) 13 (5*(q:ℝ)/12) := by
  have a : 0 < q := f ▸ Fintype.card_pos
  have p : 0 < k := by omega
  obtain ⟨u,_,l,m⟩ := counts p v
  obtain ⟨d,r⟩ := stock p v
  let : NeZero (rows k t) := ⟨d.ne'⟩
  let : NeZero (clones k t) := ⟨r.ne'⟩
  obtain ⟨H,E,_,b,w,y⟩ := Sample.half_gap (F:=F) v (show k = Fintype.card F+1 by omega)
  rw [f] at y
  have freq (j) : (req (table H) j).card ≤ k := by rw [row_req,arity];omega
  have h : 32*q ≤ Fintype.card (Fin (baseSize k t)) := by rw [Fintype.card_fin];omega
  have lift {b' e' : ℕ} (g : Models (table H) (Fin (clones k t)) b' e' (total k t)) :
      Gap (total k t) t b' e' (5*(q:ℝ)/12) := by
    refine model (vertices k t) g v a h (tower_budget v z) (Sample.solvable H) ?_ w ?_
    · rw [Fintype.card_fin];exact b
    rw [Fintype.card_fin];exact y
  refine ⟨(lift (frequency (vertices k t) freq l)).adjust le_rfl (by omega) le_rfl,
    (lift (projection (vertices k t) freq p l)).adjust le_rfl ?_ le_rfl⟩
  exact quadratic m (bits_pos _)

end
end EpsNets3D.Transversals.Hard.Rate
