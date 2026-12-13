module

public import EpsNetsAnalysis.TwoB.Tail

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [Fintype X] [Fintype V]


variable {E : V → Finset X} {r : ℕ}

/-- 从一个指数见证反推出一列。列与 T 不交，且在保留集 R 上仍然重。 -/
theorem Dense.heavy (h : Dense E r) (T R : Finset X)
    (p : pen (weights E T) R < 1) :
    ∃ i, Disjoint (E i) T ∧ r ≤ 4*(E i ∩ R).card := by
  by_contra bad
  have a (i : V) : (4:ℝ) * ((E i ∩ R).card * miss (E i) T) ≤ r * miss (E i) T := by
    by_cases d : Disjoint (E i) T
    · have b : 4*(E i ∩ R).card ≤ r := le_of_not_ge (fun hr => bad ⟨i,d,hr⟩)
      simp only [miss, d, ↓reduceIte, mul_one]
      exact_mod_cast b
    · simp [miss,d]
  have b := sum_le_sum (s := univ) (fun i _ => a i)
  rw [← mul_sum,← TwoB.sum_deg E T R,← h.sum_deg] at b
  apply (not_le.mpr p)
  rw [pen, Real.one_le_exp_iff]
  simp only [weights,← mul_sum]
  linarith

def Qualifies (E : V → Finset X) (S : Finset X) : Prop :=
  ∃ T : Finset X, S ⊆ T ∧ (Fintype.card X : ℝ)/256 ≤ gain (weights E T)

def witness (E : V → Finset X) (S : Finset X) : Finset X :=
  if h : Qualifies E S then Classical.choose h else ∅

theorem witness_spec {S : Finset X} (h : Qualifies E S) :
    S ⊆ witness E S ∧ (Fintype.card X : ℝ)/256 ≤ gain (weights E (witness E S)) := by
  unfold witness
  rw [dite_eq_left h]
  exact Classical.choose_spec h

def candidates (E : V → Finset X) :=
  univ.filter fun S : Finset X => 100000*S.card ≤ Fintype.card X ∧ Qualifies E S

theorem attain (f p : Finset X → ℝ) (hn : 0 < Fintype.card X)
    (hf : ∀ R, f R ≤ (Fintype.card X : ℝ)) (hp : ∀ R, 0 ≤ p R)
    (a : (Fintype.card X : ℝ)/128 ≤ avg f) (b : avg p ≤ 1/4096) :
    ∃ R, (Fintype.card X : ℝ)/256 ≤ f R ∧ p R < 1 := by
  let n : ℝ := Fintype.card X
  have hn' : 0 < n := by unfold n; exact_mod_cast hn
  by_contra h
  have bd (R : Finset X) : f R ≤ n/256 + n*p R := by
    rcases lt_or_ge (f R) (n/256) with l | l
    · exact l.le.trans (le_add_of_nonneg_right (mul_nonneg hn'.le (hp R)))
    · have k : 1 ≤ p R := le_of_not_gt (fun hp' => h ⟨R,l,hp'⟩)
      have k' : f R ≤ n := hf R
      nlinarith
  have e := avg_mono bd
  rw [avg_add,avg_const,avg_mul] at e
  have e' := mul_le_mul_of_nonneg_left b hn'.le
  change n/128 ≤ _ at a
  linarith

/-- 直接量化保留集的全部小子集。选择点只限于该集，是原始强网的关键。 -/
theorem Dense.sample (h : Dense E r) (hr : 0 < r) (hn : 24000 ≤ Fintype.card X) :
    ∃ R : Finset X, R.Nonempty ∧
      ∀ S ⊆ R, 100000*S.card ≤ Fintype.card X →
        ∃ i, Disjoint (E i) S ∧ r ≤ 4*(E i ∩ R).card := by
  let A := candidates E
  let w := fun S => weights E (witness E S)
  let p := fun R => ∑ S ∈ A, pen (w S) R
  have specs (S : Finset X) (hs : S ∈ A) :
      100000*S.card ≤ Fintype.card X ∧ Qualifies E S := (mem_filter.mp hs).2
  have b : avg p ≤ 1/4096 := small_union_bound A w hn
    (fun S hS => (specs S hS).1) (fun _ _ => weights_nonneg _ _)
    (fun S hS => (witness_spec (specs S hS).2).2)
  have pos (R S : Finset X) (_ : S ∈ A) : 0 ≤ pen (w S) R := (Real.exp_pos _).le
  obtain ⟨R,a,k⟩ := attain (fun R => gain (weights E R)) p (by omega)
    (fun _ => gain_le _) (fun R => sum_nonneg (pos R)) h.avg_gain b
  have u (S : Finset X) (s : S ⊆ R) (c : 100000*S.card ≤ Fintype.card X) :
      ∃ i, Disjoint (E i) S ∧ r ≤ 4*(E i ∩ R).card := by
    have q : Qualifies E S := ⟨R,s,a⟩
    have m : S ∈ A := mem_filter.mpr ⟨mem_univ _,c,q⟩
    have small : pen (w S) R < 1 := (single_le_sum (pos R) m).trans_lt k
    obtain ⟨i,d,e⟩ := h.heavy (witness E S) R small
    exact ⟨i,d.mono_right (witness_spec q).1,e⟩
  refine ⟨R, ?_, u⟩
  obtain ⟨i,_,e⟩ := u ∅ (empty_subset _) (by simp)
  have := card_le_card (inter_subset_right (s₁ := E i) (s₂ := R))
  exact card_pos.mp (by omega)

end
end EpsNets3D.TwoB
