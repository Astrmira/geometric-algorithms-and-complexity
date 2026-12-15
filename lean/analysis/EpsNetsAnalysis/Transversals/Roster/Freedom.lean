module

public import EpsNetsAnalysis.Transversals.Roster.Exclusion
public import EpsNetsAnalysis.Transversals.Roster.Movement
public import EpsNetsAnalysis.Transversals.Roster.Chart0
public import EpsNetsAnalysis.Transversals.Roster.Chart1
public import EpsNetsAnalysis.Transversals.Roster.Chart2
public import EpsNetsAnalysis.Transversals.Roster.Chart3
public import Mathlib.Tactic.FinCases

@[expose] public section

namespace EpsNets3D.Transversals.Roster
noncomputable section
open Finset FiniteBallTables

open scoped Classical

def freeHeight (P : Fin 21 → ℝ × ℝ × ℝ) (H : Fin 21 → ℝ) (q : Fin 7 × Fin 7) :=
  ∃ (a : Fin 3 → ℝ) (b : ℝ), ∀ u,
    0 < b - H u + ∑ k, a k * xyz (P u) k ↔ hit q.1 q.2 u

def changes (P : Fin 21 → ℝ × ℝ × ℝ) :=
  ∀ u k, |xyz (P u) k - Chart.ground u k| ≤ 51

theorem Chart.failure {n m : ℕ} (c : Chart n m) (ok : c.checked)
    {P : Fin 21 → ℝ × ℝ × ℝ} (e : changes P) (H : Fin 21 → ℝ) :
    ∃ q, ¬freeHeight P H (c.query q) := by
  by_contra! all
  unfold freeHeight at all
  choose a b h using all
  exact c.excludes ok (P:=fun u => xyz (P u)) e a b H fun i => h (c.trial i) (c.loc i)

theorem disjoint_queries :
    ∀ i j k l, chart0.query i ≠ chart1.query j ∧ chart0.query i ≠ chart2.query k ∧
      chart0.query i ≠ chart3.query l ∧ chart1.query j ≠ chart2.query k ∧
      chart1.query j ≠ chart3.query l ∧ chart2.query k ≠ chart3.query l := by
  decide +kernel

theorem four_missing {A : Type} [Fintype A] {a b c d : A} (f : A → Prop)
    [DecidablePred f] (size : Fintype.card A = 49)
    (h : a ≠ b ∧ a ≠ c ∧ a ≠ d ∧ b ≠ c ∧ b ≠ d ∧ c ≠ d)
    (ha : ¬ f a) (hb : ¬ f b) (hc : ¬ f c) (hd : ¬ f d) :
    (univ.filter f).card ≤ 45 := by
  obtain ⟨ab,ac,ad,bc,bd,cd⟩ := h
  have s : ({a,b,c,d} : Finset A).card = 4 := by
    simp [ab,ac,ad,bc,bd,cd]
  have sub : univ.filter f ⊆ ({a,b,c,d} : Finset A)ᶜ := by
    intro x hx
    have e := (mem_filter.mp hx).2
    simp only [mem_compl, mem_insert, mem_singleton]
    rintro (rfl|rfl|rfl|rfl)
    · exact ha e
    · exact hb e
    · exact hc e
    · exact hd e
  refine (card_le_card sub).trans ?_
  rw [card_compl, size, s]

/-- 任意公共高度及仿射查询，坐标独立移动不超过五十一时至少失去四个测试。 -/
theorem free_ceiling {P : Fin 21 → ℝ × ℝ × ℝ} (e : changes P) (H : Fin 21 → ℝ) :
    (univ.filter (freeHeight P H)).card ≤ 45 := by
  obtain ⟨i,a⟩ := chart0.failure chart0_checked e H
  obtain ⟨j,b⟩ := chart1.failure chart1_checked e H
  obtain ⟨k,c⟩ := chart2.failure chart2_checked e H
  obtain ⟨l,d⟩ := chart3.failure chart3_checked e H
  exact four_missing _ (by simp) (disjoint_queries i j k l) a b c d

def radial (p : ℝ × ℝ × ℝ) := p.1^2 + p.2.1^2 + p.2.2^2

theorem can_free {P : Fin 21 → ℝ × ℝ × ℝ} (q : Fin 7 × Fin 7)
    (c : Can P q.1 q.2) : freeHeight P (radial ∘ P) q := by
  obtain ⟨B,h⟩ := c
  refine ⟨![2*B.cx,2*B.cy,2*B.cz],B.rSq - B.cx^2 - B.cy^2 - B.cz^2,fun u => ?_⟩
  rw [← h u]
  simp [xyz,radial,Fin.sum_univ_succ, ContinuousBall3.contains]
  constructor <;> intro t <;> linarith only [t]

theorem ball_ceiling {P : Fin 21 → ℝ × ℝ × ℝ} (e : changes P) :
    (univ.filter (fun q : Fin 7 × Fin 7 => Can P q.1 q.2)).card ≤ 45 := by
  refine (card_le_card ?_).trans (free_ceiling e (radial ∘ P))
  intro q hq
  exact mem_filter.mpr ⟨mem_univ _, can_free q (mem_filter.mp hq).2⟩

/-- 在小扰动下，四十五条正例和全部查询的上界同时成立。 -/
theorem exact_near {P : Fin 21 → ℝ × ℝ × ℝ} (e : ∀ u, near (site u) (P u)) :
    (univ.filter (fun q : Fin 7 × Fin 7 => Can P q.1 q.2)).card = 45 := by
  have small : changes P := by
    intro u k
    obtain ⟨x,y,z⟩ := e u
    fin_cases k <;> simp [xyz,Chart.ground] <;> linarith
  refine le_antisymm (ball_ceiling small) ?_
  have base : (univ.image omitted)ᶜ ⊆
      univ.filter (fun q : Fin 7 × Fin 7 => Can P q.1 q.2) := by
    rintro ⟨i,j⟩ t
    rcases split i j with p|⟨k,h⟩
    · exact mem_filter.mpr ⟨mem_univ _,robust e i j p⟩
    exact (mem_compl.mp t (mem_image.mpr ⟨k,mem_univ _,h⟩)).elim
  have s := card_le_card base
  rw [card_compl,card_image_of_injective _ (show Function.Injective omitted from
    fun _ _ t => separate _ _ t),card_univ] at s
  simpa using s

end
end EpsNets3D.Transversals.Roster
