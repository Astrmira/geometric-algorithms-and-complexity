module

public import EpsNetsAnalysis.Transversals.Remaining.Tile
public import EpsNetsAnalysis.Transversals.Remaining.EntropySize
public import EpsNetsAnalysis.Transversals.Remaining.Flat

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d h : ℕ} {r D k v : ℝ}

theorem easier (w : Realizes d h r D k) {E : ℝ} (u : D ≤ E) (b : v ≤ k) :
    Realizes d h r E v := by
  obtain ⟨I,i,n,x,z,g,p,l⟩ := w
  exact ⟨I,i,n,x,z,g,p.trans u,fun U hit => b.trans (l U hit)⟩

theorem many_cells (dp : 3 ≤ d) (s : InScale d h r)
    (large : 2*d+3 ≤ D) (u : D ≤ log (Fintype.card (Cube d h))) :
    Realizes d h r D (r*(1+D)/loss d) := by
  have p : 0 ≤ D := by linarith [Nat.cast_nonneg (α:=ℝ) d]
  obtain ⟨q,qp,qb,en,b⟩ := occupied (Fintype.card_pos (α:=Cube d h)) p u
  obtain ⟨e,cost⟩ := inverse_size s large qp b
  have rp := zero_lt_one.trans_le s.1
  obtain ⟨I,J,fi,fj,ni,x,c,ρ,inj,pos,z⟩ := witness_table dp (by positivity) e
  obtain ⟨t,m⟩ := scale_down x c ρ
  have ne : Nonempty (Fin q) := ⟨⟨0,qp⟩⟩
  obtain ⟨g⟩ := Function.Embedding.nonempty_of_card_le
    (show Fintype.card (Fin q) ≤ Fintype.card (Cube d h) by rwa [Fintype.card_fin])
  rw [← Fintype.card_fin q] at en cost z
  refine witnesses (tiled t g x) (g ∘ Prod.fst)
    (place_inj m inj g.injective) (fun a => deep_place m _ _)
    ((tile_entropy g.injective).trans en) ?_
  exact fun _ l => cost.trans (tile_bill m g.injective pos z l)

theorem entropy_lower (dp : 3 ≤ d) (s : InScale d h r)
    (p : 0 ≤ D) (u : D ≤ log (Fintype.card (Cube d h))) :
    Realizes d h r D (r*(1+D)/loss d) := by
  rcases le_total (2*(d:ℝ)+3) D with l|l
  · exact many_cells dp s l u
  · apply easier (flat_all (by omega) s) p
    have rp := zero_lt_one.trans_le s.1
    rw [div_le_div_iff₀ (loss_pos _) (by positivity),mul_assoc]
    apply mul_le_mul_of_nonneg_left _ rp.le
    unfold loss; linarith only [mul_le_mul_of_nonneg_right l (by positivity : (0:ℝ) ≤ 2^d)]

theorem unit_cube_lower {d : ℕ} (dp : 3 ≤ d) (hr : 1 ≤ r)
    (p : 0 ≤ D) (u : D ≤ log (Fintype.card (Cube d (heightFor d r)))) :
    Realizes d (heightFor d r) r D (r*(1+D)/loss d) :=
  entropy_lower dp (at_scale (by omega) hr) p u

end
end EpsNets3D.Transversals.GridEntropy
