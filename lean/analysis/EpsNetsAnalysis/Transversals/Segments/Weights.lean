module

public import EpsNetsAnalysis.Transversals.Segments.Hull
public import EpsNetsAnalysis.Transversals.Segments.Interior

@[expose] public section

namespace EpsNets3D.Transversals.Segments
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module Polyhedral
variable {E I J K : Type} [AddCommGroup E] [Module ℝ E]
  {x y c : E} {P : I → Form E} {D : J → Form E} {B : K → Form E} {f : Form E}


def Small (B : K → Form E) (x : E) := ∀ i,B i x=0

abbrev dirs (D : J → Form E) (B : K → Form E) := Sum.elim D B

def weights (J K : Type) (t R : ℝ) : J ⊕ K → ℝ := Sum.elim (fun _ => t) (fun _ => R)

abbrev Label (D : J → Form E) (B : K → Form E) := Mark (dirs D B)

theorem weight_pos (J K : Type) {t R : ℝ} (p : 0 < t) (q : 0 < R) :
    ∀ j,0 < weights J K t R j := fun j => by cases j <;> assumption

variable [Fintype J] [Fintype K] {C : Form E} {t R : ℝ}


def aux (C : Form E) (t R : ℝ) (m : Label D B) := vertex C (weights J K t R) m

def first (m : Label D B) := ∑ j,turn (m.val (.inl j)) (D j)

theorem aux_unit (e : C c=1) (d : ∀ j,D j c=0) (b : ∀ i,B i c=0)
    (m : Label D B) : aux C t R m c=1 := by
  rw [aux,vertex_eval,e]
  have z (j : J ⊕ K) : dirs D B j c=0 := by
    cases j with
    | inl x => exact d x
    | inr x => exact b x
  simp [z,flip]

theorem aux_small (e : Small B x) (m : Label D B) :
    aux C t R m x=C x+t*first m x := by
  rw [aux,vertex_eval,Fintype.sum_sum_type,first,LinearMap.sum_apply,mul_sum]
  simp [dirs,weights,show ∀ i,B i x=0 from e,flip]

theorem expand_low (C : Form E) (D : J → Form E) (B : K → Form E) (x : E) (t R : ℝ) :
    low C (weights J K t R) (dirs D B) x =
    C x - t*(∑ j,|D j x|)-R*(∑ i,|B i x|) := by
  rw [low,Fintype.sum_sum_type]
  simp [weights,dirs,mul_sum]
  ring

theorem eventually_low (C : Form E) (D : J → Form E) (t a : ℝ) (e : ¬ Small B x) :
    ∀ᶠ R in atTop,low C (weights J K t R) (dirs D B) x < a := by
  obtain ⟨i,g⟩ := not_forall.mp e
  have p : 0 < ∑ i,|B i x| :=
    sum_pos' (fun _ _ => abs_nonneg _) ⟨i,mem_univ _,abs_pos.mpr g⟩
  filter_upwards [eventually_gt_atTop ((C x-t*(∑ j,|D j x|)-a)/(∑ i,|B i x|))] with R h
  rw [expand_low]
  linarith only [(div_lt_iff₀ p).mp h]

end
end EpsNets3D.Transversals.Segments
