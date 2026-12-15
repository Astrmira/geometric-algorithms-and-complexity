module

public import EpsNetsAnalysis.Transversals.TimeGrid.Time
public import EpsNetsAnalysis.Transversals.TimeGrid.Local

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}

variable {A Y Z : Finset I} {f : I → ℕ} {R : I → ℕ → ℕ → ℝ}
  {w h z e : ℝ} {x y : I}

open Raffle Prob Shallow
variable [Fintype I] [DecidableEq I] {d : ℕ} {P : I → Test d}
  {S : J → Finset I} {U : Finset J} {C q : ℝ}


variable {F₀ : J → Finset I} {times : J → I → ℕ} {levels : ℕ → ℝ}
  {E : ℕ → Finset I}

/-- 允许网点命中原查询的任意位置，未命中的查询必须在所有时间窗上稀疏。 -/
def Windows (S : J → Finset I) (U : Finset J) (F₀ : J → Finset I)
    (times : J → I → ℕ) (C h : ℝ) :=
  ∀ w : ℝ,0 < w → ∃ V : Finset I,w*V.card ≤ C ∧
    ∀ j ∈ U,(∀ x ∈ V,x ∉ S j) → Sparse (times j) (F₀ j) w h

structure Batch (X : Finset I) (R : I → ℕ → ℕ → ℝ) (S : J → Finset I)
    (U : Finset J) (D : ℕ) (K W z C h r : ℝ) : Prop where
  data : ∃ (F₀ : J → Finset I) (times : J → I → ℕ),
    Windows S U F₀ times C h ∧ ∀ j ∈ U,F₀ j ⊆ X ∧ F₀ j ⊆ S j ∧ r ≤ (F₀ j).card ∧
      Marks R (times j) (F₀ j) D K W z

omit [Fintype I] in
theorem Split.remainder (l : Split X R D L M K W levels E) (ii : i ∈ range L)
    (d₀ : 0 < (D:ℝ)) (p : 0 < M) (g : 0 ≤ h) (u : M*h ≤ W)
    (v : Batch X R S U D K W (levels i) C h w) (e : 0 < w) :
    ∃ V : Finset I,w*V.card ≤ 522*D*C/M ∧
      ∀ j ∈ U,(∀ x ∈ V,x ∉ S j) → w/2 ≤ ((S j ∩ E i).card:ℝ) := by
  obtain ⟨F₀,t,a,b⟩ := v.data
  let w₀ := w*M/(522*D)
  have p₀ : 0 < w₀ := by unfold w₀;positivity
  obtain ⟨V,c,r⟩ := a w₀ p₀
  refine ⟨V,?_,?_⟩
  · unfold w₀ at c
    rw [div_mul_eq_mul_div,div_le_iff₀ (by positivity)] at c
    rw [le_div_iff₀ p]
    linarith only [c]
  intro j m y
  obtain ⟨s,t₀,f,k⟩ := b j m
  have h₀ := l.2.2 i ii _ s _ k _ _ p₀.le g u (r j m y)
  have z₀ : 261*w₀*D = M*(w/2) := by unfold w₀;field_simp;ring
  have u₀ := (mul_le_mul_iff_right₀ p).mp (h₀.trans_eq z₀)
  have a₀ : F₀ j ⊆ (F₀ j \ E i) ∪ (S j ∩ E i) := by
    intro x z
    by_cases h : x ∈ E i
    · exact mem_union_right _ (mem_inter.mpr ⟨t₀ z,h⟩)
    exact mem_union_left _ (mem_sdiff.mpr ⟨z,h⟩)
  have b₀ : ((F₀ j).card:ℝ) ≤ ((F₀ j \ E i).card:ℝ)+(S j ∩ E i).card := by
    exact_mod_cast (card_le_card a₀).trans (card_union_le ..)
  linarith only [b₀,u₀,f]

theorem Split.one (l : Split X R D L M K W levels E) (ii : i ∈ range L)
    (dim : 4 ≤ d) (a : 1 ≤ (D:ℝ)) (b : log X.card ≤ D)
    (p : 0 < M) (g : 0 ≤ h) (u : M*h ≤ W)
    (v : Batch X R S U D K W (levels i) C h w) (e : 0 < w)
    (y : ∀ j ∈ U, Strict P (S j)) :
    Raffle.Linear S U w (522*D*C/M+800*d*D*(E i).card) := by
  obtain ⟨V,c,f⟩ := l.remainder ii (by linarith) p g u v e
  have b₀ : log (E i).card ≤ D := by
    rcases (E i).card.eq_zero_or_pos with h|h
    · simp [h]
    exact (log_le_log (by positivity) (Nat.cast_le.mpr (card_le_card (l.1 i)))).trans b
  obtain ⟨T,r,z⟩ := exceptional_net dim a b₀ y (by positivity : 0 < w/2)
  refine ⟨V ∪ T,?_,?_⟩
  · apply (mul_le_mul_of_nonneg_left (Nat.cast_le.mpr (card_union_le V T)) e.le).trans
    rw [Nat.cast_add]
    linarith only [c,r]
  intro j m
  by_cases a : ∃ x ∈ V,x ∈ S j
  · obtain ⟨x,h,w⟩ := a
    exact ⟨x,mem_union_left _ h,w⟩
  push Not at a
  obtain ⟨x,h,w⟩ := z _ (mem_filter.mpr ⟨m,f j m a⟩)
  exact ⟨x,mem_union_right _ h,w⟩

end
end EpsNets3D.Transversals.TimeGrid
