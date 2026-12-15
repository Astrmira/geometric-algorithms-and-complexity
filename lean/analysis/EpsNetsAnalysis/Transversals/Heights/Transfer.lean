module

public import EpsNetsAnalysis.Transversals.Heights.Average

@[expose] public section

namespace EpsNets3D.Transversals.Heights
noncomputable section
open scoped Classical
open Finset

variable {ι : Type} [Fintype ι]

-- F 是所有未能把原区间传递到下一层的子块。
def Fail (lo hi : ι → ℝ) (l r : ℝ) :=
  univ.filter (fun i => ¬ (l ≤ lo i ∧ hi i ≤ r))

def Miss (a b c d : ι → ℝ) :=
  univ.filter (fun i => ¬ (a i ≤ d i ∧ c i ≤ b i))

def Depth (c d : ι → ℝ) (x : ℝ) :=
  univ.filter (fun i => c i ≤ x ∧ x ≤ d i)

variable {l r : ℝ} {a b c d lo hi : ι → ℝ}

theorem cost (p : ∀ i, l ≤ a i) (q : ∀ i, b i ≤ r)
    (g : ∀ i, c i ≤ lo i) (h : ∀ i, hi i ≤ d i) {D : ℕ}
    (u : ∀ x, (Depth c d x).card ≤ D) :
    (Fail lo hi l r).card ≤ (Miss a b c d).card + 2*D := by
  have e : Fail lo hi l r ⊆ (Miss a b c d ∪ Depth c d l) ∪ Depth c d r := by
    intro i f
    by_contra z
    rw [mem_union,mem_union] at z
    have w : a i ≤ d i ∧ c i ≤ b i := by
      by_contra k
      exact z (.inl (.inl (mem_filter.mpr ⟨mem_univ _,k⟩)))
    have vl : ¬ (c i ≤ l ∧ l ≤ d i) :=
      fun t => z (.inl (.inr (mem_filter.mpr ⟨mem_univ _,t⟩)))
    have vr : ¬ (c i ≤ r ∧ r ≤ d i) :=
      fun t => z (.inr (mem_filter.mpr ⟨mem_univ _,t⟩))
    have m := interval (p i) (q i) w.1 w.2 vl vr
    exact (mem_filter.mp f).2 ⟨m.1.trans (g i),(h i).trans m.2⟩
  have j := (card_le_card e).trans (card_union_le _ _)
  have k := card_union_le (Miss a b c d) (Depth c d l)
  have e₁ := u l
  have e₂ := u r
  omega

theorem survives {D : ℕ} (p : ∀ i, l ≤ a i) (q : ∀ i, b i ≤ r)
    (g : ∀ i, c i ≤ lo i) (h : ∀ i, hi i ≤ d i)
    (u : ∀ x, (Depth c d x).card ≤ D)
    (n : (Miss a b c d).card + 2*D < Fintype.card ι) :
    ∃ i, l ≤ lo i ∧ hi i ≤ r := by
  have e := (cost p q g h u).trans_lt n
  by_contra! k
  have z : Fail lo hi l r = univ := by
    ext i
    simp only [Fail,mem_filter,mem_univ,true_and,iff_true]
    rintro ⟨q,t⟩
    exact (k i q).not_ge t
  rw [z,card_univ] at e
  exact lt_irrefl _ e

-- 以一条均匀叶路径为样本空间，只计首次失败，上界使用未条件化的边际。
theorem first_failure (n : ℕ) (good : ℕ → ι → Prop) (bad : ℕ → ι → Prop)
    (start : ∀ i, good 0 i) (last : ∀ i, ¬ good n i)
    (step : ∀ j < n, ∀ i, good j i → ¬ good (j+1) i → bad j i) :
    Fintype.card ι ≤ ∑ j ∈ range n, (univ.filter (bad j)).card := by
  let B := fun j => univ.filter (bad j)
  have e : univ ⊆ (range n).biUnion B := by
    intro i _
    by_contra f
    have h (j : ℕ) (l : j ≤ n) : good j i := by
      induction j with
      | zero => exact start i
      | succ j ih =>
        by_contra w
        have t := step j l i (ih (by omega)) w
        exact f (mem_biUnion.mpr ⟨j,mem_range.mpr l,mem_filter.mpr ⟨mem_univ _,t⟩⟩)
    exact last i (h n le_rfl)
  rw [← card_univ]
  exact (card_le_card e).trans card_biUnion_le

end
end EpsNets3D.Transversals.Heights
