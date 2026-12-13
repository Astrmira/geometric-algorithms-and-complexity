/-
  The initial alphabet. A sufficiently remote new site approaches
  the tangent at any one of the old sites at its own small parameter.
-/
module
public import EpsNetsAnalysis.BranchLift

@[expose] public section
namespace EpsNets3D.Branch
noncomputable section
open Filter Topology Matrix
open scoped Classical

variable {α : Type}

def Alphabet (P : α → Site) : Prop :=
  Function.Injective (fun i => (P i).x) ∧
  ∀ a b, a ≠ b → ∃ t : ℝ, 0 < t ∧ Edge P a b t

lemma edge_symm {P : α → Site} {a b : α} {t : ℝ} (h : Edge P a b t) :
    Edge P b a t := by
  obtain ⟨hne,c,h₂,h₃,ha,hb,hn⟩ := h
  exact ⟨hne.symm,c,h₂,h₃,hb,ha,fun i x y => hn i y x⟩

def extra (x r : ℝ) : Site := ⟨x,1/r^2,1/r^3⟩

def append (P : α → Site) (x r : ℝ) : Option α → Site
  | none => extra x r
  | some a => P a

lemma old_append {P : α → Site} {t : ℝ} {a b : α} (x : ℝ)
    (ht : 0 < t) (he : Edge P a b t) :
    ∀ᶠ r in 𝓝[>] (0 : ℝ), Edge (append P x r) (some a) (some b) t := by
  obtain ⟨hn,c,h₂,h₃,ha,hb,hs⟩ := he
  let f (r : ℝ) := r^3*(x^2-c 0-x*c 1)-r*t+t^2
  have hc : Continuous f := by unfold f; fun_prop
  have hz : 0 < f 0 := by simpa [f] using sq_pos_of_pos ht
  have hp : ∀ᶠ r in 𝓝[>] (0 : ℝ), 0 < r := self_mem_nhdsWithin
  filter_upwards [hp,(continuousAt_const.eventually_lt hc.continuousAt hz).filter_mono
    nhdsWithin_le_nhds] with r hr hf
  refine ⟨hn,c,h₂,h₃,ha,hb,?_⟩
  rintro (_|i) hi hj
  · have hm : r^3 * gap c (extra x r) = f r := by
      simp only [f,gap,extra,ev,h₂,h₃]
      field_simp
      ring
    exact pos_of_mul_pos_right (hm.symm ▸ hf) (pow_pos hr _).le
  · exact hs i (fun h => hi (by rw [h])) (fun h => hj (by rw [h]))

lemma hits_tangent {x r : ℝ} (d : ℝ) (hr : 0 < r) :
    gap (par (r^2*d)) (extra x r) = x^2 - d + r*d^2 := by
  simp [gap,par,extra,ev]
  field_simp
  ring

lemma tangent_sign {x : ℝ} {p q : Site} (hp : p.x ≠ x) (hq : p.x ≠ q.x) :
    ∀ᶠ r in 𝓝[>] (0 : ℝ), 0 < side p (extra x r) q (par (r^2*(x-p.x)^2)) := by
  let d := (x-p.x)^2
  let f (r : ℝ) := (x-p.x)*((x-p.x)*(gap (par (r^2*d)) q-gap (par (r^2*d)) p)-
    (q.x-p.x)*(x^2-d+r*d^2-gap (par (r^2*d)) p))
  have hc : Continuous f := by
    simp [f,gap,par,ev]
    fun_prop
  have hz : 0 < f 0 := by
    have he : f 0 = (x-p.x)^2*(q.x-p.x)^2 := by
      simp [f,d,gap,par,ev]; ring
    rw [he]
    exact mul_pos (sq_pos_of_ne_zero (sub_ne_zero.mpr hp.symm))
      (sq_pos_of_ne_zero (sub_ne_zero.mpr hq.symm))
  have hr : ∀ᶠ r in 𝓝[>] (0 : ℝ), 0 < r := self_mem_nhdsWithin
  filter_upwards [hr,(continuousAt_const.eventually_lt hc.continuousAt hz).filter_mono
    nhdsWithin_le_nhds] with r hp' hf
  rw [side,hits_tangent _ hp']
  exact hf

variable [Fintype α] {P : α → Site} {x : ℝ}

lemma new_append (hP : Alphabet P) (hx : ∀ i, (P i).x ≠ x) (a : α) :
    ∀ᶠ r in 𝓝[>] (0 : ℝ), ∃ t : ℝ, 0 < t ∧ Edge (append P x r) (some a) none t := by
  have hn : ∀ᶠ r in 𝓝[>] (0 : ℝ), ∀ i, i ≠ a →
      0 < side (P a) (extra x r) (P i) (par (r^2*(x-(P a).x)^2)) := by
    apply (all_near _).mpr
    intro i
    by_cases h : i = a
    · exact Eventually.of_forall fun _ hi => False.elim (hi h)
    · exact (tangent_sign (hx a) (hP.1.ne (Ne.symm h))).mono fun _ ht _ => ht
  have hp : ∀ᶠ r in 𝓝[>] (0 : ℝ), 0 < r := self_mem_nhdsWithin
  filter_upwards [hp,hn] with r hr hs
  refine ⟨r^2*(x-(P a).x)^2,mul_pos (sq_pos_of_pos hr)
    (sq_pos_of_ne_zero (sub_ne_zero.mpr (hx a).symm)), edge_of_side (hx a) ?_⟩
  rintro (_|i) hi hj
  · exact False.elim (hj rfl)
  exact hs i (fun h => hi (by rw [h]))

lemma alphabet_step (hP : Alphabet P) : ∃ Q : Option α → Site, Alphabet Q := by
  obtain ⟨x,hx⟩ := (Set.finite_range (fun i => (P i).x)).exists_notMem
  have hn (i : α) : (P i).x ≠ x := fun h => hx ⟨i,h⟩
  have hl : ∀ᶠ r in 𝓝[>] (0 : ℝ), ∀ i j : α, i ≠ j →
      ∃ t : ℝ, 0 < t ∧ Edge (append P x r) (some i) (some j) t := by
    apply (all_near _).mpr
    intro i
    apply (all_near _).mpr
    intro j
    by_cases h : i = j
    · exact Eventually.of_forall fun _ h' => False.elim (h' h)
    obtain ⟨t,ht,he⟩ := hP.2 i j h
    exact (old_append x ht he).mono fun _ hh _ => ⟨t,ht,hh⟩
  have hnew : ∀ᶠ r in 𝓝[>] (0 : ℝ), ∀ i, ∃ t : ℝ, 0 < t ∧
      Edge (append P x r) (some i) none t := (all_near _).mpr (new_append hP hn)
  obtain ⟨r,ho,h⟩ := (hl.and hnew).exists
  refine ⟨append P x r,?_,?_⟩
  · rintro (_|i) (_|j) he
    · rfl
    · exact False.elim (hn j he.symm)
    · exact False.elim (hn i he)
    · exact congrArg some (hP.1 he)
  · rintro (_|i) (_|j) he
    · exact False.elim (he rfl)
    · obtain ⟨t,ht,hed⟩ := h j
      exact ⟨t,ht,edge_symm hed⟩
    · exact h i
    · exact ho i j (fun h => he (by rw [h]))

theorem alphabet (k : ℕ) :
    ∃ (α : Type) (_ : Fintype α) (P : α → Site), Fintype.card α = k ∧ Alphabet P := by
  induction k with
  | zero =>
    refine ⟨Empty,inferInstance,Empty.elim,by simp,?_,?_⟩
    · intro i; exact i.elim
    · intro i; exact i.elim
  | succ k ih =>
    obtain ⟨α,f,P,hk,hP⟩ := ih
    obtain ⟨Q,hQ⟩ := alphabet_step hP
    exact ⟨Option α,inferInstance,Q,by simp [hk],hQ⟩

end
end EpsNets3D.Branch
