module

public import EpsNetsAnalysis.Transversals.W.Labels

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type}

theorem cover2 (U : Finset I) (p q : I → Prop) [DecidablePred p] [DecidablePred q] (h : ∀ i ∈ U, p i ∨ q i) :
    U.card ≤ (U.filter p).card + (U.filter q).card := by
  refine (card_le_card ?_).trans (card_union_le _ _)
  intro i hi
  exact mem_union.mpr ((h i hi).imp (fun e => mem_filter.mpr ⟨hi,e⟩)
    (fun e => mem_filter.mpr ⟨hi,e⟩))

variable [Fintype I] {g : Scene I}

/-- 接触名单用全族定义。放宽移除时可用的接触者只会更早移除，
后续的基底交叉计数只用同格接触者的几何位置。 -/
def contactsAt (l : Labels g) (s : I) (k : ℕ) (x y z : ℝ) :=
  univ.filter fun r => start k (l.val r) = start k (l.val s) ∧ g.In r x y ∧ Has g.Y r z

def RemoveAt (l : Labels g) (s : I) (k : ℕ) (x y : ℝ) :=
  g.In s x y ∧ 4*width k ≤ (contactsAt l s k x y (g.Y.hi s)).card ∧
    4*width k ≤ (contactsAt l s k x y (g.Y.lo s)).card

theorem RemoveAt.bound {l : Labels g} {s k x y} (h : RemoveAt l s k x y) :
    4*width k ≤ g.D :=
  h.2.1.trans (Scene.depth (x := x) (y := y) (fun _ hr => (mem_filter.mp hr).2.2.1))

structure Stops {g : Scene I} (l : Labels g) where
  idx : I → ℕ
  x : I → ℝ
  y : I → ℝ
  mark : ∀ i, 0 < idx i → RemoveAt l i (idx i) (x i) (y i)
  last : ∀ i k u v, RemoveAt l i k u v → k ≤ idx i

theorem stops_exist (l : Labels g) : Nonempty (Stops l) := by
  have top (i : I) : ∃ k x y, (0 < k → RemoveAt l i k x y) ∧
      ∀ j u v, RemoveAt l i j u v → j ≤ k := by
    let U := (range g.D).filter fun k => k = 0 ∨ ∃ u v, RemoveAt l i k u v
    obtain ⟨k,hk,ma⟩ := exists_max_image U id
      ⟨0,mem_filter.mpr ⟨mem_range.mpr (by linarith [g.four]),Or.inl rfl⟩⟩
    have last (j u v) (h : RemoveAt l i j u v) : j ≤ k :=
      ma j (mem_filter.mpr ⟨mem_range.mpr (by linarith [h.bound,wg j]),Or.inr ⟨u,v,h⟩⟩)
    rcases (mem_filter.mp hk).2 with z|⟨u,v,h⟩
    · exact ⟨k,0,0,fun p => (p.ne z.symm).elim,last⟩
    · exact ⟨k,u,v,fun _ => h,last⟩
  choose idx x y mark last using top
  exact ⟨idx,x,y,mark,last⟩

namespace Stops

variable {l : Labels g} (z : Stops l)

theorem bound (i : I) : 4*width (z.idx i) ≤ g.D := by
  by_cases h : 0 < z.idx i
  · exact (z.mark i h).bound
  rw [Nat.eq_zero_of_not_pos h,w0,mul_one]
  exact g.four

theorem before_end (i : I) : z.idx i < g.D := by
  have := z.bound i
  have := wg (z.idx i)
  omega

theorem cell {k a : ℕ} {U : Finset I} {x y : ℝ}
    (live : ∀ i ∈ U, z.idx i ≤ k)
    (atP : ∀ i ∈ U, g.In i x y)
    (same : ∀ i ∈ U, start (k+1) (l.val i) = a) : U.card ≤ 16*width k := by
  let hi := fun i => (contactsAt l i (k+1) x y (g.Y.hi i)).card < 4*width (k+1)
  let lo := fun i => (contactsAt l i (k+1) x y (g.Y.lo i)).card < 4*width (k+1)
  have split' (i) (h : i ∈ U) : hi i ∨ lo i := by
    by_contra! bad
    have contradiction := z.last i (k+1) x y ⟨atP i h,le_of_not_gt bad.1,le_of_not_gt bad.2⟩
    exact Nat.not_succ_le_self k (contradiction.trans (live i h))
  have u : (U.filter hi).card ≤ 4*width (k+1) := by
    by_cases ne : (U.filter hi).Nonempty
    · obtain ⟨s,h,low⟩ := exists_min_image _ g.Y.hi ne
      obtain ⟨hs,small⟩ := mem_filter.mp h
      apply le_trans _ (show _ ≤ _ from (show (contactsAt l s (k+1) x y (g.Y.hi s)).card <
        4*width (k+1) from small).le)
      apply card_le_card
      intro i e
      have m := (mem_filter.mp e).1
      exact mem_filter.mpr ⟨mem_univ _,(same i m).trans (same s hs).symm,
        atP i m,((atP i m).2.1.trans (atP s hs).2.2),low i e⟩
    · simp [not_nonempty_iff_eq_empty.mp ne]
  have d : (U.filter lo).card ≤ 4*width (k+1) := by
    by_cases ne : (U.filter lo).Nonempty
    · obtain ⟨s,h,high⟩ := exists_max_image _ g.Y.lo ne
      obtain ⟨hs,small⟩ := mem_filter.mp h
      apply le_trans _ (show _ ≤ _ from (show (contactsAt l s (k+1) x y (g.Y.lo s)).card <
        4*width (k+1) from small).le)
      apply card_le_card
      intro i e
      have m := (mem_filter.mp e).1
      exact mem_filter.mpr ⟨mem_univ _,(same i m).trans (same s hs).symm,
        atP i m, high i e,(atP s hs).2.1.trans (atP i m).2.2⟩
    · simp [not_nonempty_iff_eq_empty.mp ne]
  refine (cover2 U hi lo split').trans ((Nat.add_le_add u d).trans ?_)
  rw [w1]; omega

theorem narrow {k a : ℕ} {U : Finset I} {x y : ℝ}
    (live : ∀ i ∈ U, z.idx i ≤ k)
    (atP : ∀ i ∈ U, g.In i x y)
    (same : ∀ i ∈ U, start k (l.val i) = a) : U.card ≤ 16*width k := by
  by_cases e : U.Nonempty
  · obtain ⟨i,hi⟩ := e
    exact z.cell live atP (fun j hj => nested_cell ((same j hj).trans (same i hi).symm))
  · simp [not_nonempty_iff_eq_empty.mp e]

def Close (l : Labels g) (k : ℕ) (t i : I) :=
  l.val i < l.val t + width k ∧ l.val t < l.val i + width k

theorem local_depth {k : ℕ} {t : I} {U : Finset I} {x y : ℝ}
    (live : ∀ i ∈ U, z.idx i ≤ k)
    (atP : ∀ i ∈ U, g.In i x y)
    (near : ∀ i ∈ U, Close l k t i) : U.card ≤ 32*width k := by
  let a := l.val t - width k
  let cellAt := fun b i => start (k+1) (l.val i) = b
  have two (i) (hi : i ∈ U) : cellAt (start (k+1) a) i ∨
      cellAt (start (k+1) a + width (k+1)) i := by
    obtain ⟨u,v⟩ := near i hi
    apply two_cells
    · unfold a;omega
    · rw [w1]; unfold a;omega
  have bound (b) : (U.filter (cellAt b)).card ≤ 16*width k :=
    z.cell (fun i h => live i (mem_filter.mp h).1)
      (fun i h => atP i (mem_filter.mp h).1) (a := b) (fun _ h => (mem_filter.mp h).2)
  apply le_trans (cover2 U (cellAt (start (k+1) a)) (cellAt (start (k+1) a + width (k+1))) two)
  apply le_trans (Nat.add_le_add (bound _) (bound _))
  omega

end Stops

end
end EpsNets3D.Transversals.W
