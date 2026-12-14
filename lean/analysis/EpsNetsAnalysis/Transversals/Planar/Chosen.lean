module

public import EpsNetsAnalysis.Transversals.Planar.Sectors

@[expose] public section

namespace EpsNets3D.Transversals.Planar
noncomputable section
open scoped Classical
open Finset

open Real

variable {I : Type} {x : I → ℂ} {S G : Finset I} {i j : I}

/-- 距离顺序的贪心选择允许并列，离心向量均非零。 -/
structure Chosen (x : I → ℂ) (S G : Finset I) : Prop where
  sub : G ⊆ S
  valid : ∀ i ∈ S, x i ≠ 0
  meets : ∀ j ∈ S, ∃ i ∈ G, dist (x i) (x j) < ‖x j‖ ∧ ‖x i‖ ≤ ‖x j‖
  separated : ∀ i ∈ G, ∀ j ∈ G, i ≠ j →
    (‖x i‖ ≤ ‖x j‖ ∧ ¬dist (x i) (x j) < ‖x j‖) ∨
    (‖x j‖ ≤ ‖x i‖ ∧ ¬dist (x j) (x i) < ‖x i‖)

theorem choose (h : ∀ i ∈ S, x i ≠ 0) : ∃ G, Chosen x S G := by
  let A := fun i j => i = j ∨ dist (x i) (x j) < ‖x j‖
  obtain ⟨G,m,c,g⟩ := Nav.greedy (A:=A) (fun _ => Or.inl rfl) (fun i => ‖x i‖) S
  refine ⟨G,m,h,?_,?_⟩
  · intro j hj
    obtain ⟨i,hi,t,u⟩ := c j hj
    refine ⟨i,hi,?_,u⟩
    rcases t with rfl|l
    · rw [dist_self,norm_pos_iff]; exact h _ hj
    exact l
  intro i hi j hj n
  rcases g i hi j hj n with ⟨b,a⟩|⟨b,a⟩
  · exact .inl ⟨b,fun l => a (.inr l)⟩
  · exact .inr ⟨b,fun l => a (.inr l)⟩

theorem Chosen.angle (a : Chosen x S G) (hi : i ∈ G) (hj : j ∈ G) (ne : i ≠ j) :
    cos ((x i).arg-(x j).arg) ≤ 1/2 ∧
    (‖x i‖ < ‖x j‖ → cos ((x i).arg-(x j).arg) < 1/2) := by
  have p := a.valid i (a.sub hi)
  have q := a.valid j (a.sub hj)
  rcases a.separated i hi j hj ne with ⟨b,c⟩|⟨b,c⟩
  · exact cos_limit p q b c
  · rw [← neg_sub (x j).arg (x i).arg,cos_neg]
    exact ⟨(cos_limit q p b c).1,fun t => (t.not_ge b).elim⟩

theorem Chosen.six (a : Chosen x S G) : G.card ≤ 6 := by
  refine sectors (f:=fun i => phase 0 (x i)) ?_ ?_
  · intro i _
    have u := phase_range 0 (x i)
    refine ⟨u.1,?_⟩
    push_cast
    linarith [u.2]
  intro i hi j hj ne
  apply apart
  rw [cos_phase]
  exact (a.angle hi hj ne).1

/-- 删除在最小半径上的全部选择后，余下方向落在长为四个扇区的开区间。 -/
theorem Chosen.four (a : Chosen x S G) (hi : i ∈ G) :
    (G.filter fun j => ‖x i‖ < ‖x j‖).card ≤ 4 := by
  refine sectors (f:=fun j => phase (x i) (x j) - π/3) ?_ ?_
  · intro j hj
    obtain ⟨m,t⟩ := mem_filter.mp hj
    have h := interior ((a.angle hi m (fun e => t.ne (congrArg (fun k => ‖x k‖) e))).2 t)
    push_cast
    exact ⟨by linarith [h.1],by linarith [h.2]⟩
  intro j hj k hk n
  apply apart
  rw [sub_sub_sub_cancel_right,cos_phase]
  exact (a.angle (mem_filter.mp hj).1 (mem_filter.mp hk).1 n).1

def nearest (x : I → ℂ) (S : Finset I) (i : I) :=
  i ∈ S ∧ ∀ j ∈ S, ‖x i‖ ≤ ‖x j‖

theorem residual (h : ∀ i ∈ S, x i ≠ 0) :
    ∃ A ⊆ S, A.card ≤ 4 ∧
      ∀ j ∈ S, ∃ i, (i ∈ A ∨ nearest x S i) ∧ dist (x i) (x j) < ‖x j‖ := by
  obtain ⟨G,g⟩ := choose h
  rcases G.eq_empty_or_nonempty with e|m
  · refine ⟨∅,empty_subset _,by simp,?_⟩
    intro j hj
    obtain ⟨i,hi,_⟩ := g.meets j hj
    simp [e] at hi
  obtain ⟨i,hi,minimal⟩ := exists_min_image G (fun k => ‖x k‖) m
  refine ⟨_,(filter_subset _ G).trans g.sub,g.four hi,?_⟩
  intro j hj
  obtain ⟨k,hk,d,_⟩ := g.meets j hj
  refine ⟨k,?_,d⟩
  rcases lt_or_ge ‖x i‖ ‖x k‖ with b|b
  · exact .inl (mem_filter.mpr ⟨hk,b⟩)
  refine .inr ⟨g.sub hk,?_⟩
  intro l hl
  obtain ⟨t,ht,_,f⟩ := g.meets l hl
  exact b.trans ((minimal t ht).trans f)

end
end EpsNets3D.Transversals.Planar
