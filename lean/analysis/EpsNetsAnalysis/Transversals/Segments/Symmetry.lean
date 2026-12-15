module

public import EpsNetsAnalysis.Transversals.Segments.Hull

@[expose] public section

namespace EpsNets3D.Transversals.Segments
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module Polyhedral
variable {E I J K : Type} [AddCommGroup E] [Module ℝ E]
  {x y c : E} {P : I → Form E} {D : J → Form E} {B : K → Form E} {f : Form E}

variable [Fintype J] {C : Form E} {w : J → ℝ} {m n : Mark D} {S : Finset (Mark D)}


theorem reverse_mark (_h : Stable D m x) :
    ∃ n : Mark D,Stable D n x ∧ ∀ j,D j x=0 → ∀ y,
      flip (m.val j) (D j y)+flip (n.val j) (D j y)=0 := by
  obtain ⟨z,g,d⟩ := marked m
  obtain ⟨n,a,b⟩ := lex D x (-z)
  refine ⟨n,a,fun j e y => ?_⟩
  by_cases v : D j=0
  · simp [v,flip]
  have r := g j v
  have t := exact_sign (show D j (-z) ≠ 0 by rw [map_neg];exact neg_ne_zero.mpr r) (b j e)
  rw [d,t,map_neg]
  rcases lt_or_gt_of_ne r with r|r
  · simp [flip,sign,r.not_gt,r]
  simp [flip,sign,r,r.not_gt]

def double (C : Form E) (w : J → ℝ) (D : J → Form E) (x y : E) :=
  C y+C y+∑ j,w j*(if D j x=0 then 0 else 2*flip (sign (D j x)) (D j y))

theorem symmetry (p : ∀ j,0 < w j) (h : Touch (vertex C w) S x) (a : m ∈ S) :
    ∃ n ∈ S,∀ y,vertex C w m y+vertex C w n y=double C w D x y := by
  have b := on_face (m:=m) p h ⟨m,a⟩
  have t := b.mp a
  obtain ⟨n,q,u⟩ := reverse_mark t
  refine ⟨n,(on_face p h ⟨m,a⟩).mpr q,fun y => ?_⟩
  rw [vertex_eval,vertex_eval,add_add_add_comm,← sum_add_distrib,double]
  refine congrArg _ (sum_congr rfl fun j _ => ?_)
  rw [← mul_add]
  by_cases e : D j x=0
  · rw [ite_eq_left e,u j e]
  rw [ite_eq_right e,t j e,q j e,two_mul]

/-- 中心对称接触集若可任意插值，至多有两个顶点。 -/
theorem two (p : ∀ j,0 < w j) (h : Touch (vertex C w) S x)
    (b : Fit (vertex C w) S) : S.card ≤ 2 := by
  by_contra! a
  obtain ⟨m,z⟩ := card_pos.mp (show 0 < S.card by omega)
  obtain ⟨n,t₀,e⟩ := symmetry p h z
  have g : ¬ S ⊆ {m,n} := by
    intro u
    have f := (card_le_card u).trans (card_insert_le _ _)
    rw [card_singleton] at f
    omega
  obtain ⟨k,r,o⟩ := not_subset.mp g
  simp only [mem_insert,mem_singleton,not_or] at o
  obtain ⟨j,t,f⟩ := symmetry p h r
  obtain ⟨y,l⟩ := b (fun i => if i=k then 1 else 0)
  have v := (e y).trans (f y).symm
  have yn := l n t₀
  rw [l m z,yn,l k r,l j t,ite_eq_right (Ne.symm o.1),ite_eq_right (Ne.symm o.2),
    ite_eq_left rfl] at v
  split at v <;> norm_num at v

end
end EpsNets3D.Transversals.Segments
