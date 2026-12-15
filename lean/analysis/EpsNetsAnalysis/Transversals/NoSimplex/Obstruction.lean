module

public import EpsNetsAnalysis.Transversals.NoSimplex.Choice
public import EpsNetsAnalysis.Transversals.NoSimplex.Directions
public import EpsNetsAnalysis.Transversals.NoSimplex.Projection
public import EpsNetsAnalysis.Transversals.Segments.Shell

@[expose] public section

namespace EpsNets3D.Transversals.NoSimplex
noncomputable section
open scoped Classical
open Finset

open Polyhedral Copies LiftFive Module
variable {I J : Type} [Fintype I] {A : Rail I} {n r : ℕ} {G : Grid A n}
  {Z : I → Form (Aux r)} {s : Finset I} {i j : I} {l m : Fin n}
  {S : Finset (Fin n × I)}

variable {x y : Space r}


/-- 四个及以上原接触点中，可以指定某个点的示性函数，迫使插值式不能同时消去所有平行方向。 -/
theorem indicator (a : Touch (body G Z) S x) (b : S.card < n) (d : 4 ≤ S.card) :
    ∃ f : Fin n × I → ℝ,∀ y : Space r,(∀ i ∈ S,body G Z i y=f i) →
      ∃ k,direction G Z k x=0 ∧ direction G Z k y ≠ 0 := by
  have w := body_winners a b
  obtain ⟨l,m,i,j,p,q,h,e,u,v,g,t,c,r⟩ := choose_pairs w d
  obtain ⟨k,z⟩ := w.jump_exists h u
  refine ⟨fun o => if o=(l,i) then 1 else 0,fun y f => ⟨(i,j,p,q,k),?_,?_⟩⟩
  · rw [direction_eval G Z x g t z,a.zero h,a.zero e,a.zero u,a.zero v]
    ring
  dsimp only at f
  rw [direction_eval G Z y g t z,f _ h,f _ e,f _ u,f _ v,ite_eq_left rfl,
    ite_eq_right (show (l,j) ≠ (l,i) from fun w => g (congrArg Prod.snd w.symm)),
    ite_eq_right (Ne.symm c),ite_eq_right (Ne.symm r)]
  simpa using inv_ne_zero (gap_ne A g)

abbrev Additions (G : Grid A n) (Z : I → Form (Aux r)) :=
  Segments.Label (direction G Z) (axis r)

abbrev Good (G : Grid A n) (Z : I → Form (Aux r)) :=
  Segments.Shell (body G Z) (origin r) (direction G Z) (axis r)

theorem additions (G : Grid A n) (Z : I → Form (Aux r)) :
    Fintype.card (Additions G Z) ≤ 2^(Fintype.card (Key I)+r) := by
  simpa using Segments.count (direction G Z) (axis r)

theorem auxiliary [Nonempty I] (G : Grid A n) (z : Spread (joint A.P Z) (5+r))
    (k : A.k=5+r+1) (p : 0 < r) : ∃ U,Good G Z U := by
  let _ : Nonempty (Fin n) := ⟨⟨0,by have := G.count;omega⟩⟩
  exact Segments.shell (body_full G z k) (body_unit G Z) (direction_zero G Z)
    (fun _ => rfl) (axis_nonzero p)

end
end EpsNets3D.Transversals.NoSimplex
