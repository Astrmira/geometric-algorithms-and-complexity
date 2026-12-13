/-
  Select the parameter for a new split, preserving all the finitely
  many old facet witnesses and all prescribed edge parameters.
-/
module
public import EpsNetsAnalysis.BranchCross

@[expose] public section
namespace EpsNets3D.Branch
noncomputable section
open Filter Topology Matrix
open scoped Classical

namespace Split

def tune (t d : ℝ) : Split :=
  ⟨(2+d)/t,(1+d)/t^2,4/t,2/t^2⟩

lemma tune_ok {t d : ℝ} (ht : t ≠ 0) (hd : d ≠ 0) :
    (tune t d).Aligned t := by
  simp only [Aligned,tune]
  refine ⟨?_,?_,?_⟩
  · field_simp; ring
  · field_simp; ring
  · have he : (2+d)/t*(2/t^2)-(1+d)/t^2*(4/t) = (-2*d)/t^3 := by
      field_simp
      ring
    rw [he]
    exact div_ne_zero (mul_ne_zero (by norm_num) hd) (pow_ne_zero _ ht)

lemma room_tune {t : ℝ} (ht : t ≠ 0) {c : Vec} (hc : Below t c) :
    ∀ᶠ d in 𝓝 (0 : ℝ), (tune t d).room c := by
  have h : (tune t 0).room c := by
    unfold Below at hc
    simp only [room,tune]
    have hp := sq_pos_of_ne_zero ht
    constructor
    · apply (mul_lt_mul_iff_right₀ hp).mp
      field_simp
      rw [mul_div_cancel_left₀ _ ht]
      linarith
    · apply (mul_lt_mul_iff_right₀ hp).mp
      field_simp
      rw [mul_div_cancel_left₀ _ ht]
      linarith
  have e₁ : Continuous (fun d => (tune t d).y*c 2+(tune t d).z*c 3) := by
    simp [tune]; fun_prop
  have e₂ : Continuous (fun d => ((tune t d).v-(tune t d).y)*c 2+
      ((tune t d).w-(tune t d).z)*c 3) := by
    simp [tune]; fun_prop
  exact (e₁.continuousAt.eventually_lt continuousAt_const h.1).and
    (e₂.continuousAt.eventually_lt continuousAt_const h.2)

lemma fresh (T : Finset ℝ) (t : ℝ) : ∀ᶠ s in 𝓝[>] t, s ∉ T := by
  have he : ∀ᶠ s in 𝓝[>] t, ∀ a ∈ T, s ≠ a := by
    apply (eventually_all_finset T).mpr
    intro a ha
    by_cases h : t = a
    · subst a
      exact (show ∀ᶠ s in 𝓝[>] t, t < s from self_mem_nhdsWithin).mono fun _ ht => ht.ne'
    · exact ((continuous_id.continuousAt.eventually_ne h).filter_mono nhdsWithin_le_nhds)
  exact he.mono fun t ht hs => ht t hs rfl

lemma nearby_below {c : Vec} {t : ℝ} (he : Below t c) :
    ∀ᶠ s in 𝓝[>] t, Below s c := by
  have h₁ : Continuous (fun s : ℝ => 2*s*c 2 + c 3) := by fun_prop
  have h₂ : Continuous (fun s : ℝ => s^2) := by fun_prop
  exact (h₁.continuousAt.eventually_lt h₂.continuousAt he).filter_mono nhdsWithin_le_nhds

variable {ι : Type} [Fintype ι] {P : ι → Site} {T : Finset ℝ} {t : ℝ}

lemma nearby_edge {a b : ι} (he : Edge P a b t) :
    ∀ᶠ s in 𝓝[>] t, Edge P a b s := by
  have hc : Continuous (fun d : ℝ => par (t+d)) := by
    apply continuous_pi
    intro j
    fin_cases j <;> simp [par] <;> fun_prop
  have hs := side_near hc.continuousAt (by simp) he
  have hf : Tendsto (fun s => s-t) (𝓝[>] t) (𝓝 0) := by
    have h : Continuous (fun s : ℝ => s-t) := by fun_prop
    have hh : Tendsto (fun s => s-t) (𝓝[>] t) (𝓝 (t-t)) :=
      h.continuousWithinAt
    simpa using hh
  filter_upwards [hf.eventually hs] with s h
  exact edge_of_side he.1 (by simpa using h)

def Kept (P : ι → Site) (T : Finset ℝ) (q : Quad ι) (t : ℝ) : Prop :=
  ∃ c, Safe T c ∧ Boundary P q c ∧ Below t c

lemma choose_time (P : ι → Site) (ht : t ∈ T) :
    ∃ u : ℝ, u ≠ 0 ∧ u ∉ T ∧ (∀ a b, Edge P a b t → Edge P a b u) ∧
      ∀ q, Facet P T q → Kept P T q u := by
  have hp : ∀ᶠ s in 𝓝[>] t, ∀ a b, Edge P a b t → Edge P a b s := by
    apply (all_near _).mpr
    intro a
    apply (all_near _).mpr
    intro b
    by_cases he : Edge P a b t
    · exact (nearby_edge he).mono fun _ h _ => h
    · exact Eventually.of_forall fun _ h => False.elim (he h)
  have hq : ∀ᶠ s in 𝓝[>] t, ∀ q, Facet P T q → Kept P T q s := by
    apply (all_near _).mpr
    intro q
    by_cases hf : Facet P T q
    · obtain ⟨c,hc,hb⟩ := hf.2
      exact (nearby_below (hc t ht)).mono fun _ h _ => ⟨c,hc,hb,h⟩
    · exact Eventually.of_forall fun _ h => False.elim (hf h)
  obtain ⟨u,h₀,hu,he,hf⟩ := ((fresh {0} t).and ((fresh T t).and (hp.and hq))).exists
  exact ⟨u,by simpa using h₀,hu,he,hf⟩

lemma choose_split (P : ι → Site) (ht : t ∈ T) :
    ∃ g : Split, (∃ u : ℝ, g.Aligned u ∧ u ∉ T ∧ ∀ a b, Edge P a b t → Edge P a b u) ∧
      (∀ s ∈ T, g.room (par s)) ∧
      ∀ q, Facet P T q → ∃ c, Safe T c ∧ Boundary P q c ∧ g.room c := by
  obtain ⟨u,h₀,hu,he,hf⟩ := choose_time P ht
  have hp : ∀ᶠ d in 𝓝 (0 : ℝ), ∀ s ∈ T, (tune u d).room (par s) := by
    apply (eventually_all_finset T).mpr
    intro s hs
    have hn : u ≠ s := by rintro rfl; contradiction
    apply room_tune h₀
    simp [Below,par]
    nlinarith [sq_pos_of_ne_zero (sub_ne_zero.mpr hn)]
  have hq : ∀ᶠ d in 𝓝 (0 : ℝ), ∀ q, Facet P T q →
      ∃ c, Safe T c ∧ Boundary P q c ∧ (tune u d).room c := by
    apply (all_near _).mpr
    intro q
    by_cases hn : Facet P T q
    · obtain ⟨c,hc,hb,hv⟩ := hf q hn
      exact (room_tune h₀ hv).mono fun _ h _ => ⟨c,hc,hb,h⟩
    · exact Eventually.of_forall fun _ h => False.elim (hn h)
  have hd : ∀ᶠ d in 𝓝[>] (0 : ℝ), 0 < d := self_mem_nhdsWithin
  obtain ⟨d,hd',h₁,h₂⟩ := (hd.and ((hp.and hq).filter_mono nhdsWithin_le_nhds)).exists
  exact ⟨tune u d, ⟨u,tune_ok h₀ hd'.ne',hu,he⟩,h₁,h₂⟩

/-- The same chosen parameter can be used at arbitrarily many divisions. -/
theorem duplicate (hx : Function.Injective (fun i => (P i).x)) (ht : t ∈ T) :
    ∃ R : Bool × ι → Site, Function.Injective (fun i => (R i).x) ∧
      (∀ s a b, s ∈ T → Edge P a b s → ∀ j, Edge R (j,a) (j,b) s) ∧
      (∀ q, Facet P T q → ∀ j, Facet R T (fun i => (j,q i))) ∧
      ∀ a b c d, Edge P a b t → Edge P c d t → Facet R T (four a b c d) := by
  obtain ⟨g,⟨u,hg,hu,he⟩,hp,hq⟩ := choose_split P ht
  have h₁ : ∀ᶠ h in 𝓝[>] (0 : ℝ), ∀ s ∈ T, ∀ a b, Edge P a b s →
      ∀ j, Edge (g.both P h) (j,a) (j,b) s := by
    apply (eventually_all_finset T).mpr
    intro s hs
    apply (all_near _).mpr
    intro a
    apply (all_near _).mpr
    intro b
    by_cases hf : Edge P a b s
    · exact ((all_near _).mpr (old_edge hf (hp s hs))).mono fun _ h _ => h
    · exact Eventually.of_forall fun _ h => False.elim (hf h)
  have h₂ : ∀ᶠ h in 𝓝[>] (0 : ℝ), ∀ q, Facet P T q →
      ∀ j, Facet (g.both P h) T (fun i => (j,q i)) := by
    apply (all_near _).mpr
    intro q
    by_cases hf : Facet P T q
    · obtain ⟨c,hc,hb,hv⟩ := hq q hf
      exact ((all_near _).mpr (old_facet hf.1 hc hb hv)).mono fun _ h _ => h
    · exact Eventually.of_forall fun _ h => False.elim (hf h)
  have h₃ : ∀ᶠ h in 𝓝[>] (0 : ℝ), ∀ a b c d, Edge P a b t → Edge P c d t →
      Facet (g.both P h) T (four a b c d) := by
    apply (all_near _).mpr
    intro a
    apply (all_near _).mpr
    intro b
    apply (all_near _).mpr
    intro c
    apply (all_near _).mpr
    intro d
    by_cases hab : Edge P a b t
    · by_cases hcd : Edge P c d t
      · exact (cross_facet hg hu (he a b hab) (he c d hcd)).mono fun _ h _ _ => h
      · exact Eventually.of_forall fun _ _ h => False.elim (hcd h)
    · exact Eventually.of_forall fun _ h => False.elim (hab h)
  obtain ⟨h,hx',ha,hb,hc⟩ := ((both_inj hx g).and (h₁.and (h₂.and h₃))).exists
  exact ⟨g.both P h,hx',fun s a b hs => ha s hs a b,hb,hc⟩

end Split

end
end EpsNets3D.Branch
