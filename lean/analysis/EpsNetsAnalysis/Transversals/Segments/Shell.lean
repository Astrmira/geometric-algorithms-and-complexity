module

public import EpsNetsAnalysis.Transversals.Segments.Radius
public import EpsNetsAnalysis.Transversals.Segments.Symmetry
public import EpsNetsAnalysis.Transversals.Segments.Parallel

@[expose] public section

namespace EpsNets3D.Transversals.Segments
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module Polyhedral
variable {E I J K : Type} [AddCommGroup E] [Module ℝ E]
  {x y c : E} {P : I → Form E} {D : J → Form E} {B : K → Form E} {f : Form E}


/-- 辅助顶点的五条性质，最后一条只对可插值的非空接触集使用。 -/
structure Shell (P : I → Form E) (c : E) (D : J → Form E) (B : K → Form E)
    (U : Label D B → Form E) : Prop where
  unit : UnitAt U c
  extreme : ∀ m,Outruns P U m
  inside : ∀ x,Small B x → x ≠ 0 → (∀ i,0 ≤ P i x) → ∀ m,0 < U m x
  exclude : ∀ s x,Wall P s x → (∀ m,0 ≤ U m x) → Small B x
  edge : ∀ s x,Touch U s x → s.Nonempty → Fit U s →
    s.card ≤ 2 ∧ ∀ j,D j x=0 → ∀ y,(∀ m ∈ s,U m y=0) → D j y=0

variable [Fintype I] [Fintype J] [Fintype K]

theorem count (D : J → Form E) (B : K → Form E) :
    Fintype.card (Label D B) ≤ 2^(Fintype.card J+Fintype.card K) := by
  simpa only [Fintype.card_sum] using mark_count (dirs D B)

theorem shell [Nonempty I] (a : Full P) (u : UnitAt P c)
    (d : ∀ j,D j c=0) (e : ∀ k,B k c=0) (b : ∃ k,B k ≠ 0) :
    ∃ U : Label D B → Form E,Shell P c D B U := by
  let C := center P
  obtain ⟨t,p,f⟩ := interior a (first (D:=D) (B:=B))
  obtain ⟨R,q,y,z⟩ := (Eventually.and (eventually_gt_atTop 0)
    ((extremes P C D b p).and (block_old D B C p a))).exists
  have w := weight_pos J K p q
  refine ⟨aux C t R,fun m => aux_unit (center_unit u) d e m,y,?_,z,?_⟩
  · intro x h l n m
    rw [aux_small h]
    exact f m x l n
  intro s x h l g
  exact ⟨two w h g,fun j r y k => parallel w h l k (Sum.inl j) r⟩

end
end EpsNets3D.Transversals.Segments
