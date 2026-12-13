module

public import EpsNetsAnalysis.Transversals.W.Removal

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g}

namespace Stops

variable (z : Stops l)

/-- 沿未标记高度的一侧选接触者。这些矩形共同穿过一个横坐标并纵跨目标。 -/
theorem neighbors_exist {S T : I} {k : ℕ} (sk : z.idx S = k) (p : 0 < k)
    (cross : g.Cross true S T) (outside : ¬Has g.Y T (z.y S)) :
    ∃ U : Finset I, 4*width k ≤ U.card ∧ ∀ R ∈ U, Wide g.Y R T ∧
      Has g.X R (z.x S) ∧ start k (l.val R) = start k (l.val S) := by
  subst k
  obtain ⟨_,up,down⟩ := z.mark S p
  by_cases below : z.y S < g.Y.lo T
  · refine ⟨_,up,?_⟩
    intro R hR
    obtain ⟨_,same,hit,top⟩ := mem_filter.mp hR
    exact ⟨⟨hit.2.1.trans_lt below,(show g.Y.hi T < g.Y.hi S from cross.1.2).trans_le top.2⟩,
      hit.1,same⟩
  · have above : g.Y.hi T < z.y S := lt_of_not_ge (fun h => outside ⟨not_lt.mp below,h⟩)
    refine ⟨_,down,?_⟩
    intro R hR
    obtain ⟨_,same,hit,bot⟩ := mem_filter.mp hR
    exact ⟨⟨bot.1.trans_lt (show g.Y.lo S < g.Y.lo T from cross.1.1),above.trans_le hit.2.2⟩,
      hit.1,same⟩

/-- 极端见证横坐标中必有一个落在源矩形里。否则取移除位置左右最近的两个
见证，所有接触者都通过二者之一，与局部的严格上界矛盾。 -/
theorem endpoint {T S : I} {k a : ℕ} (sk : z.idx S = k) (p : 0 < k)
    (cross : g.Cross true S T) (outside : ¬Has g.Y T (z.y S))
    (cell : start k (l.val S) = a) (near : l.val T < a + 2*width k)
    {L R : I} (left : l.x L ≤ l.x S) (right : l.x S ≤ l.x R)
    (cl : g.Cross true L T) (cr : g.Cross true R T)
    (al : start k (l.val L) = a) (ar : start k (l.val R) = a) :
    Has g.X S (l.x L) ∨ Has g.X S (l.x R) := by
  by_contra! miss
  have mid := (z.mark S (sk.symm ▸ p)).1.1
  have xt : Has g.X T (z.x S) := cross.2.has mid
  have low : l.x L ≤ z.x S :=
    le_of_not_gt fun h => miss.1 ⟨mid.1.trans h.le,left.trans (l.hit S).2⟩
  have high : z.x S ≤ l.x R :=
    le_of_not_gt fun h => miss.2 ⟨(l.hit S).1.trans right,h.le.trans mid.2⟩
  let E := univ.filter fun i => g.Cross true i T ∧ start k (l.val i) = a
  let B := E.filter fun i => l.x i ≤ z.x S
  let F := E.filter fun i => z.x S ≤ l.x i
  obtain ⟨u,hu,um⟩ := exists_max_image B l.x
    ⟨L,mem_filter.mpr ⟨mem_filter.mpr ⟨mem_univ _,cl,al⟩,low⟩⟩
  obtain ⟨v,hv,vm⟩ := exists_min_image F l.x
    ⟨R,mem_filter.mpr ⟨mem_filter.mpr ⟨mem_univ _,cr,ar⟩,high⟩⟩
  obtain ⟨eu,uz⟩ := mem_filter.mp hu
  obtain ⟨ev,zv⟩ := mem_filter.mp hv
  obtain ⟨_,cu,au⟩ := mem_filter.mp eu
  obtain ⟨_,cv,av⟩ := mem_filter.mp ev
  have ut : Has g.X T (l.x u) := cu.2.has (l.hit u)
  have vt : Has g.X T (l.x v) := cv.2.has (l.hit v)
  obtain ⟨A,many,prop⟩ := z.neighbors_exist sk p cross outside
  have union : A ⊆ (l.strip T k a (l.x u)) ∪ (l.strip T k a (l.x v)) := by
    intro H hh
    obtain ⟨over,hz,same⟩ := prop H hh
    have ht : g.Over true H T := ⟨over,hz.overlap xt⟩
    have ea := same.trans cell
    have reaches : Has g.X H (l.x u) ∨ Has g.X H (l.x v) := by
      rcases near_cases (near_swap ht.2) with c|ll|rr
      · have eH : H ∈ E := mem_filter.mpr ⟨mem_univ _,⟨over,c⟩,ea⟩
        rcases le_total (l.x H) (z.x S) with lo|hi
        · exact Or.inl ⟨(l.hit H).1.trans (um H (mem_filter.mpr ⟨eH,lo⟩)),uz.trans hz.2⟩
        · exact Or.inr ⟨hz.1.trans zv,(vm H (mem_filter.mpr ⟨eH,hi⟩)).trans (l.hit H).2⟩
      · exact Or.inl ⟨ll.1.trans ut.1,uz.trans hz.2⟩
      · exact Or.inr ⟨hz.1.trans zv,vt.2.trans rr.2⟩
    exact mem_union.mpr (reaches.imp (fun h => mem_filter.mpr ⟨mem_univ _,ht,h,ea⟩)
      (fun h => mem_filter.mpr ⟨mem_univ _,ht,h,ea⟩))
  have small := many.trans ((card_le_card union).trans (card_union_le _ _))
  have bu := l.strip_lt cu au near
  have bv := l.strip_lt cv av near
  omega

def BaseCross (k : ℕ) (T S : I) :=
  z.idx S = k ∧ g.Cross true S T ∧ l.val S < l.val T ∧ l.val T < l.val S + width k ∧
    ¬Has g.Y T (z.y S)

theorem per_cell {T : I} {k a : ℕ} {U : Finset I} (p : 0 < k)
    (good : ∀ S ∈ U, z.BaseCross k T S)
    (same : ∀ S ∈ U, start k (l.val S) = a) : U.card ≤ 32*width k := by
  by_cases h : U.Nonempty
  · obtain ⟨L,hL,low⟩ := exists_min_image U l.x h
    obtain ⟨R,hR,high⟩ := exists_max_image U l.x h
    let covers := fun x S => Has g.X S x
    have endpoints (S) (hs : S ∈ U) : covers (l.x L) S ∨ covers (l.x R) S := by
      obtain ⟨sk,c,_,v,out⟩ := good S hs
      apply z.endpoint sk p c out (same S hs) _ (low S hs) (high S hs)
        (good L hL).2.1 (good R hR).2.1 (same L hL) (same R hR)
      have := (cell_bounds (same S hs)).2
      omega
    have lim (x : ℝ) : (U.filter (covers x)).card ≤ 16*width k := by
      apply z.narrow (x := x) (y := g.Y.lo T) (a := a)
      · exact fun i hi => (good i (mem_filter.mp hi).1).1.le
      · intro i hi
        obtain ⟨h1,h2⟩ := mem_filter.mp hi
        exact ⟨h2,(good i h1).2.1.1.has (lo_mem _ _)⟩
      · exact fun i hi => same i (mem_filter.mp hi).1
    apply le_trans (cover2 U (covers (l.x L)) (covers (l.x R)) endpoints)
    apply le_trans (Nat.add_le_add (lim _) (lim _))
    omega
  · simp [not_nonempty_iff_eq_empty.mp h]

theorem base_limit (T : I) (k : ℕ) (p : 0 < k) :
    (univ.filter (z.BaseCross k T)).card ≤ 64*width k := by
  let U := univ.filter (z.BaseCross k T)
  let a := l.val T - width k
  let atCell := fun b S => start k (l.val S) = b
  have two (S) (hS : S ∈ U) :
      atCell (start k a) S ∨ atCell (start k a + width k) S := by
    obtain ⟨_,_,u,v,_⟩ := (mem_filter.mp hS).2
    apply two_cells <;> unfold a <;> omega
  have bound (b) : (U.filter (atCell b)).card ≤ 32*width k :=
    z.per_cell (T := T) (a := b) p (fun S hS => (mem_filter.mp (mem_filter.mp hS).1).2)
      (fun _ h => (mem_filter.mp h).2)
  apply le_trans (cover2 U (atCell (start k a)) (atCell (start k a + width k)) two)
  apply le_trans (Nat.add_le_add (bound _) (bound _))
  omega

end Stops

end
end EpsNets3D.Transversals.W
