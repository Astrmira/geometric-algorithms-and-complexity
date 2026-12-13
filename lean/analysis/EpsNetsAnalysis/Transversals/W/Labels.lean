module

public import EpsNetsAnalysis.Transversals.W.Geometry

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] (g : Scene I)

def prev (ℓ : I → ℕ) (T : I) (x : ℝ) (b : ℕ) :=
  univ.filter (fun H => g.Over true H T ∧ Has g.X H x ∧ ℓ H < b)

def count (ℓ : I → ℕ) (T : I) (x : ℝ) (b : ℕ) := (prev g ℓ T x b).card

def Good (ℓ : I → ℕ) (T : I) (b : ℕ) :=
  ∃ x, Has g.X T x ∧ Feasible (count g ℓ T x) b

variable {g}

theorem mem_prev {ℓ : I → ℕ} {T H : I} {x : ℝ} {b : ℕ} :
    H ∈ prev g ℓ T x b ↔ g.Over true H T ∧ Has g.X H x ∧ ℓ H < b := by
  simp only [prev,mem_filter,mem_univ,true_and]

theorem Good.lt {ℓ : I → ℕ} {T : I} {b : ℕ} (h : Good g ℓ T b) : b < g.D := by
  obtain ⟨x,hx,c⟩ := h
  have top : (insert T (prev g ℓ T x b)).card ≤ g.D := by
    apply Scene.depth (x := x) (y := g.Y.lo T)
    intro H inH
    rcases mem_insert.mp inH with rfl|e
    · exact ⟨hx,lo_mem _ _⟩
    obtain ⟨over,hit,_⟩ := mem_prev.mp e
    exact ⟨hit,over.1.has (lo_mem _ _)⟩
  have ne : T ∉ prev g ℓ T x b := fun ht => (mem_prev.mp ht).1.1.ne rfl
  rw [card_insert_of_notMem ne] at top
  exact Nat.lt_of_succ_le (le_trans (Nat.succ_le_succ c.self) top)

private theorem good_same {u v : I → ℕ} {T : I} (eq : ∀ H, g.Over true H T → u H = v H)
    (b : ℕ) : Good g u T b ↔ Good g v T b := by
  have e : count g u T = count g v T := by
    funext x n
    unfold count
    congr 1
    ext H
    rw [mem_prev,mem_prev]
    by_cases h : g.Over true H T
    · rw [eq H h]
    · simp [h]
  unfold Good
  rw [e]

/-- 先处理上边界更高的矩形。每个标签都取通过所有二进下端点测试的最大整数。 -/
theorem choose_labels (g : Scene I) (U : Finset I) :
    ∃ ℓ, ∀ T ∈ U, Good g ℓ T (ℓ T) ∧ ∀ n, Good g ℓ T n → n ≤ ℓ T := by
  induction U using Finset.strongInductionOn with
  | _ U ih =>
    by_cases e : U.Nonempty
    · obtain ⟨i,hi,low⟩ := exists_min_image U g.Y.hi e
      obtain ⟨ℓ,f⟩ := ih _ (erase_ssubset hi)
      let cand := (range g.D).filter (Good g ℓ i)
      have zero : 0 ∈ cand := mem_filter.mpr ⟨mem_range.mpr (by linarith [g.four]),
        g.X.lo i,lo_mem _ _,feasible_zero _⟩
      obtain ⟨n,hn,best⟩ := exists_max_image cand id ⟨0,zero⟩
      let r := Function.update ℓ i n
      have stable (T) (t : T ∈ U) : ∀ b, Good g ℓ T b ↔ Good g r T b := by
        apply good_same
        intro H over
        have ne : H ≠ i := by
          rintro rfl
          exact (low T t).not_gt (show g.Y.hi T < g.Y.hi H from over.1.2)
        exact (Function.update_of_ne ne _ _).symm
      refine ⟨r,?_⟩
      intro T t
      by_cases eq : T = i
      · subst T
        have ri : r i = n := Function.update_self _ _ _
        rw [ri]
        refine ⟨(stable _ hi _).mp (mem_filter.mp hn).2,fun b hb => ?_⟩
        exact best b (mem_filter.mpr ⟨mem_range.mpr hb.lt,(stable _ hi _).mpr hb⟩)
      · have rt : r T = ℓ T := Function.update_of_ne eq _ _
        obtain ⟨good,large⟩ := f T (mem_erase.mpr ⟨eq,t⟩)
        rw [rt]
        exact ⟨(stable _ t _).mp good,fun b hb => large _ ((stable _ t _).mpr hb)⟩
    · exact ⟨fun _ => 0,fun _ h => (e ⟨_,h⟩).elim⟩

structure Labels (g : Scene I) where
  val : I → ℕ
  x : I → ℝ
  hit : ∀ i, Has g.X i (x i)
  test : ∀ i, Feasible (count g val i (x i)) (val i)
  max : ∀ i n, Good g val i n → n ≤ val i

theorem labels_exist (g : Scene I) : Nonempty (Labels g) := by
  obtain ⟨v,h⟩ := choose_labels g univ
  have e (i) : ∃ x, Has g.X i x ∧ Feasible (count g v i x) (v i) :=
    (h i (mem_univ _)).1
  choose x hx hf using e
  exact ⟨v,x,hx,hf,fun i => (h i (mem_univ _)).2⟩

namespace Labels

variable (l : Labels g) {H T : I}

theorem lt (i : I) : l.val i < g.D :=
  Good.lt (g := g) (ℓ := l.val) (T := i) ⟨l.x i,l.hit i,l.test i⟩

theorem sub (c : g.Cross true H T) (a : ℕ) :
    prev g l.val H (l.x H) a ⊆ prev g l.val T (l.x H) a := by
  intro Q hq
  obtain ⟨o,m,u⟩ := mem_prev.mp hq
  exact mem_prev.mpr ⟨o.comp c,m,u⟩

theorem increasing (c : g.Cross true H T) : l.val H < l.val T := by
  apply l.max T (l.val H+1)
  refine ⟨l.x H,c.2.has (l.hit _),(l.test H).step (fun a => card_le_card (l.sub c a)) ?_⟩
  apply lt_of_le_of_lt (l.test H).self
  apply card_lt_card
  constructor
  · intro Q hq
    obtain ⟨o,m,u⟩ := mem_prev.mp (l.sub c _ hq)
    exact mem_prev.mpr ⟨o,m,Nat.lt_succ_of_lt u⟩
  · intro rev
    have t : H ∈ prev g l.val T (l.x H) (l.val H+1) :=
      mem_prev.mpr ⟨c.over,l.hit _,Nat.lt_succ_self _⟩
    exact (mem_prev.mp (rev t)).1.1.ne rfl

def strip (T : I) (k a : ℕ) (x : ℝ) :=
  univ.filter fun Q => g.Over true Q T ∧ Has g.X Q x ∧ start k (l.val Q) = a

/-- 相邻两格的局部计数。下界用交叉源的见证，上界来自目标标签的极大性。 -/
theorem strip_lt (c : g.Cross true H T) {k a : ℕ} (eq : start k (l.val H) = a)
    (near : l.val T < a + 2*width k) :
    (l.strip T k a (l.x H)).card < 2*width k := by
  subst a
  by_contra! big
  have jump : Good g l.val T (start k (l.val H) + 2*width k) := by
    refine ⟨l.x H,c.2.has (l.hit _),
      (l.test H).jump (fun a => card_le_card (l.sub c a)) ?_⟩
    intro b hb
    let a := start k (l.val H)
    let P := prev g l.val H (l.x H) a
    let Q := l.strip T k a (l.x H)
    have bound : a ≤ P.card :=
      l.test H k a (aligned k _) (bounds k _).1 (bounds k _).2
    have dj : Disjoint P Q := by
      apply disjoint_left.mpr
      intro R hr hq
      have le := (cell_bounds (mem_filter.mp hq).2.2.2).1
      exact le.not_gt (mem_prev.mp hr).2.2
    apply le_trans (Nat.add_le_add bound big)
    rw [← card_union_of_disjoint dj]
    apply card_le_card
    apply union_subset
    · intro R hr
      obtain ⟨o,m,r⟩ := mem_prev.mp (l.sub c _ hr)
      exact mem_prev.mpr ⟨o,m,r.trans_le ((Nat.le_add_right _ _).trans hb)⟩
    · intro R hr
      obtain ⟨_,o,m,r⟩ := mem_filter.mp hr
      exact mem_prev.mpr ⟨o,m,(cell_bounds r).2.trans_le hb⟩
  exact near.not_ge (l.max T _ jump)

end Labels

end
end EpsNets3D.Transversals.W
