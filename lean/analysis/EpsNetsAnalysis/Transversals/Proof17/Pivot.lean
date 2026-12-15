module

public import EpsNetsAnalysis.Transversals.Proof17.BasisForms

@[expose] public section
namespace EpsNets3D.Transversals.Records.Gale
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Stair
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {o : Space 3}
  {S T U Q : Finset A} {x y z : A} {w u : A → ℝ}

def line (w u : A → ℝ) (z : A) (t : ℝ) (i : A) :=
  w i - t*u i + if i=z then t else 0

theorem line_rep (b : Rep v o w) (r : Rep v (v z) u) (t : ℝ) :
    Rep v o (line w u z t) := by
  intro a
  simp only [line,add_mul,sub_mul,mul_assoc,ite_mul,zero_mul,sum_add_distrib,sum_sub_distrib,
    ← mul_sum,b a,r a]
  simp

theorem slide (b : Mix v o Q w) (zq : z ∉ Q) (out : ∀ i ∉ Q, u i = 0)
    (t : ℝ) (i : A) :
    line w u z t i = if i=z then t else w i - t*u i := by
  by_cases l : i=z
  · subst i;simp [line,out z zq,b.off zq]
  simp [line,l]

omit [DecidableEq A] in
theorem stops (b : Mix v o Q w) (r : Rep v (v z) u) (out : ∀ i ∉ Q, u i = 0) :
    ∃ t : ℝ, 0 < t ∧ (∀ i ∈ Q, 0 ≤ w i-t*u i) ∧ ∃ i ∈ Q, w i-t*u i = 0 := by
  have e : (positive u).Nonempty := by
    by_contra n
    have p := sum_nonpos (s:=univ) (f:=u) (fun i m =>
      le_of_not_gt fun t => n ⟨i,mem_filter.mpr ⟨m,t⟩⟩)
    rw [r.total] at p
    norm_num at p
  have a (i) (l : i ∈ positive u) : 0 < u i ∧ i ∈ Q := by
    have h := (mem_filter.mp l).2
    exact ⟨h,Classical.byContradiction fun f => h.ne' (out _ f)⟩
  obtain ⟨p,m,h⟩ := exists_min_image (positive u) (fun i => w i/u i) e
  obtain ⟨t,q⟩ := a p m
  have l := div_pos ((b.in_pos _).mp q) t
  refine ⟨_,l,fun i y => sub_nonneg.mpr ?_,p,q,by rw [div_mul_cancel₀ _ t.ne',sub_self]⟩
  by_cases j : 0 < u i
  · exact (le_div_iff₀ j).mp (h i (mem_filter.mpr ⟨mem_univ _,j⟩))
  exact (mul_nonpos_of_nonneg_of_nonpos l.le (le_of_not_gt j)).trans (b.nn i)

omit [Fintype A] [DecidableEq A] in
theorem stop_max {s t : ℝ} (l : 0 < t) (m : ∃ i ∈ Q, w i-t*u i = 0)
    (p : ∀ i ∈ Q, 0 < w i) (q : ∀ i ∈ Q, 0 ≤ w i-s*u i) : s ≤ t := by
  obtain ⟨i,h,e⟩ := m
  have a : 0 < u i := pos_of_mul_pos_right (by linarith [p i h] : 0 < t*u i) l.le
  exact le_of_mul_le_mul_right (by linarith [q i h]) a

theorem shift_mix (b : Mix v o Q w) (zq : z ∉ Q)
    (r : Rep v (v z) u) (out : ∀ i ∉ Q, u i = 0) {t : ℝ} (l : 0 < t)
    (h : ∀ i ∈ Q, 0 ≤ w i-t*u i) :
    Mix v o (positive (line w u z t)) (line w u z t) := by
  refine ⟨line_rep b.rep r t,fun i => ?_,rfl⟩
  rw [slide b zq out]
  split
  · exact l.le
  by_cases a : i ∈ Q
  · exact h i a
  rw [b.off a,out i a];simp

end
end EpsNets3D.Transversals.Records.Gale
