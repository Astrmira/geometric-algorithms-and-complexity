module

public import EpsNetsAnalysis.Transversals.Pairs.Four

@[expose] public section

namespace EpsNets3D.Transversals.Pairs
noncomputable section
open scoped Classical
open Finset

variable {P : Finset E} {a b x y z c u : E}

open Filter Topology

theorem strict_at (h : 0 < gap a z c) (u : E) :
    ∀ᶠ t : ℝ in 𝓝[>] 0, 0 < gap a z (along c u t) := by
  have p : ContinuousAt (fun t : ℝ => (1-t)*gap a z c+t*gap a z u) 0 := by fun_prop
  have d := p.continuousWithinAt (s:=Set.Ioi 0)
  have f : 0 < (1-(0:ℝ))*gap a z c+(0:ℝ)*gap a z u := by simpa using h
  simpa only [gap_along] using d.eventually (lt_mem_nhds f)

/-- 两个补点若也构成缺失对，四点必须同时在一个空球的边界上。 -/
theorem square (h : x ∈ Completions P a b) (k : y ∈ Completions P a b)
    (w : x ≠ y) (n : ¬ Exact P {a,b}) (m : ¬ Exact P {x,y}) :
    ∃ c, gap a b c = 0 ∧ gap a x c = 0 ∧ gap a y c = 0 ∧
      ∀ z ∈ P, z ∉ ({a,b,x,y} : Finset E) → 0 < gap a z c := by
  have h₁ := (completion_iff.mp h).2.1
  have h₂ := (completion_iff.mp k).2.1
  obtain ⟨c,e,f,p,q⟩ := joint (h₁ (by simp)) (h₁ (by simp)) n h k w
  rcases p.eq_or_lt with p|p
  · exact ⟨c,e,p,by rw [trans a x y,p,f,add_zero],q⟩
  apply False.elim
  refine m (of_tie (h₁ (by simp)) (h₂ (by simp)) f ?_)
  intro z hz
  obtain ⟨i,j,l⟩ := outside.mp hz
  rw [trans x a z,flip a x]
  by_cases ha : z = a
  · rw [ha]; simp [gap] at p ⊢; linarith
  by_cases hb : z = b
  · rw [hb,e]; linarith
  linarith [q z i (by simp [j,l,ha,hb])]

/-- 若还有第三个补点，就可向其删点球心小移，严格得到原缺失对。 -/
theorem saturated (h : x ∈ Completions P a b) (k : y ∈ Completions P a b)
    (w : x ≠ y) (n : ¬ Exact P {a,b}) (m : ¬ Exact P {x,y}) :
    Completions P a b = {x,y} := by
  obtain ⟨c,e,f,g,q⟩ := square h k w n m
  have h₁ := (completion_iff.mp h).2.1
  refine Subset.antisymm ?_ (by simp [subset_iff]; grind)
  intro z hz
  by_contra bad
  simp only [mem_insert,mem_singleton,not_or] at bad
  obtain ⟨u,t,p⟩ := witness hz
  have d : 0 < gap a z c := by
    obtain ⟨i,j,l⟩ := outside.mp (completion_iff.mp hz).1
    exact q z i (by simp [j,l,bad.1,bad.2])
  obtain ⟨r,hr,gr⟩ := (eventually_mem_nhdsWithin.and (strict_at d u)).exists
  change 0 < r at hr
  refine n (of_tie (h₁ (by simp)) (h₁ (by simp)) (c:=along c u r)
    (by simp [gap_along,e,t]) ?_)
  intro v i
  by_cases a₁ : v = z
  · exact a₁.symm ▸ gr
  by_cases a₂ : v = x
  · rw [gap_along,show gap a v c = 0 by rw [a₂,f],mul_zero,zero_add]
    exact mul_pos hr (p v i a₁)
  by_cases a₃ : v = y
  · rw [gap_along,show gap a v c = 0 by rw [a₃,g],mul_zero,zero_add]
    exact mul_pos hr (p v i a₁)
  obtain ⟨j,l,o⟩ := outside.mp i
  have av := q v j (by simp [l,o,a₂,a₃])
  have uv := p v i a₁
  have sign := missed (h₁ (by simp)) (h₁ (by simp)) n t p
  rw [gap_along] at gr ⊢
  have hr' : 0 < 1-r := by
    by_contra! g'
    exact gr.not_ge (add_nonpos (mul_nonpos_of_nonpos_of_nonneg g' d.le)
      (mul_nonpos_of_nonneg_of_nonpos hr.le sign))
  exact add_pos (mul_pos hr' av) (mul_pos hr uv)

theorem reciprocal (d : a ≠ b) (h : x ∈ Completions P a b)
    (k : y ∈ Completions P a b) (w : x ≠ y)
    (n : ¬ Exact P {a,b}) (m : ¬ Exact P {x,y}) :
    Completions P a b = {x,y} ∧ Completions P x y = {a,b} := by
  obtain ⟨p,r⟩ := completion_iff.mp h
  obtain ⟨_,xa,xb⟩ := outside.mp p
  obtain ⟨_,ya,yb⟩ := outside.mp (completion_iff.mp k).1
  obtain ⟨_,_,_,s,t⟩ := all_faces d n h k w
  refine ⟨saturated h k w n m, saturated ?_ ?_ d m n⟩
  · refine completion_iff.mpr ⟨outside.mpr ⟨r.1 (by simp),xa.symm,ya.symm⟩,?_⟩
    rw [show ({x,y,a} : Finset E) = {a,x,y} by ext; simp; tauto]
    exact s
  · refine completion_iff.mpr ⟨outside.mpr ⟨r.1 (by simp),xb.symm,yb.symm⟩,?_⟩
    rw [show ({x,y,b} : Finset E) = {b,x,y} by ext; simp; tauto]
    exact t

theorem triangle (n : ¬ Exact P {a,b}) (h : 3 ≤ (Completions P a b).card) :
    ∀ x ∈ Completions P a b, ∀ y ∈ Completions P a b, x ≠ y → Exact P {x,y} := by
  intro x i y j w
  by_contra m
  rw [saturated i j w n m,card_pair w] at h
  omega

end
end EpsNets3D.Transversals.Pairs
