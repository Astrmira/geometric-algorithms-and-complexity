module

public import EpsNetsAnalysis.Transversals.Treetop.Answer
public import EpsNetsAnalysis.Transversals.Treetop.Build

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

variable {H G : Gauge} {a b c d : ℕ} {u v w x y z p q : ℝ}

namespace Bend

variable {L : Type} {m : ℕ} {ϕ : L → ℝ} {t : List L} {r s : L → Fin m}


/-- 只要求同一坐标轴上的两条地址。其他地址可以在任意一个层位分开。 -/
def Along (e : L) (r s : L → Fin m) :=
  r e ≠ s e ∧ ∀ l, l ≠ e → r l = s l

structure Forest (H G : Gauge) (ϕ : L → ℝ) (m : ℕ) [Fintype L] : Prop where
  w : wide H
  size : (m:ℝ) ≤ H.r
  start : ∀ d, 1 ≤ ϕ d
  bound : ∀ d, ϕ d ≤ G.r
  large : H.hi 84 ≤ G.r
  room : H.hi (long H (Fintype.card L)) ≤ G.r

variable [Fintype L] {e : L} {q : L → Fin m}

theorem Forest.pos (f : Forest H G ϕ m) (j : L) : 0 < ϕ j :=
  zero_lt_one.trans_le (f.start j)

theorem Forest.leaf (f : Forest H G ϕ m) (r : L → Fin m) : (atLeaf H ϕ r).Small G := by
  have k := walk_small f.w f.size (scheduled ϕ) zero_lt_one (fun d _ => f.start d) r
  have u : ∀ x, H.Up x 1 → G.Up x 1 := by
    intro x h
    exact up_const ((show |x| ≤ H.hi 1 from h).trans
      ((H.hm (by decide : 1 ≤ 84)).trans f.large))
  exact ⟨u _ k.x,u _ (by simpa [atLeaf] using k.y),u _ (by simpa [atLeaf] using k.z),
    u _ (by simpa [atLeaf] using k.v),u _ (by simpa [atLeaf] using k.w)⟩

theorem Forest.spread (f : Forest H G ϕ m) (b : r ≠ s) :
    G.Low ((atLeaf H ϕ s).x - (atLeaf H ϕ r).x) 1 :=
  (embed f.room).trans (divide f.w f.size f.pos b).1

theorem Forest.split (f : Forest H G ϕ m) (d : Along e r s) :
    Split H (ϕ e) (enc H (r e)) (enc H (s e)) (atLeaf H ϕ r) (atLeaf H ϕ s) := by
  obtain ⟨l,k,h⟩ := (divide f.w f.size f.pos (show r ≠ s from fun b => d.1 (congrFun b e))).2
  have g : l=e := by by_contra b;exact k (d.2 l b)
  subst l
  exact h

theorem Forest.outer (f : Forest H G ϕ m) (d : Along e r s)
    (h : ∀ l, l ≠ e → Space H (ϕ e) (ϕ l))
    (u : q ≠ r) (v : q ≠ s) :
    let i := atLeaf H ϕ r
    let j := atLeaf H ϕ s
    let k := atLeaf H ϕ q
    let T := ϕ e
    G.lo 16 ≤ (normal i (solutionX T i j*T) (solutionY T i j*T^2)).pair
      (k.base.diff i.base) := by
  let i := atLeaf H ϕ r
  let j := atLeaf H ϕ s
  let k := atLeaf H ϕ q
  let T := ϕ e
  let p := solutionX T i j
  let y := solutionY T i j
  have ne : r ≠ s := fun t => d.1 (congrFun t e)
  have t := f.split d
  have a : Answer H T p y i j := t.answer f.w
  have b := a.plane (f.spread ne) f.large (f.pos e) (up_pos (f.pos e).le (f.bound _))
  change G.lo 16 ≤ (normal i (p*T) (y*T^2)).pair (k.base.diff i.base)
  obtain ⟨l,x,w⟩ := (divide f.w f.size f.pos (Ne.symm u)).2
  by_cases z : l = e
  · subst l
    by_cases n : s e = q e
    · obtain ⟨l,o,g⟩ := (divide f.w f.size f.pos (Ne.symm v)).2
      have eq : l ≠ e := by rintro rfl;exact o n
      rw [move_base _ b.cross,swapped (f.spread ne).nz a.first a.second]
      exact positive (f.spread (Ne.symm v)) f.large (a.away f.w (f.pos e) (f.pos l) (h l eq) g)
    exact positive (f.spread (Ne.symm u)) f.large (t.third f.w (f.pos e) (apart n H) w)
  exact positive (f.spread (Ne.symm u)) f.large (a.away f.w (f.pos e) (f.pos l) (h l z) w)

variable {I A : Type} {α : I → L → Fin m} {M : A → Mark} {i j : I} {a b : A}

structure Selector (H G : Gauge) (ϕ : L → ℝ) (M : A → Mark) (e : L) (a b : A) : Prop where
  space : ∀ l, l ≠ e → Space H (ϕ e) (ϕ l)
  diff : G.Low ((M b).b-(M a).b) 0
  inner : ∀ (k : Jet) (p q : ℝ), |p-1| ≤ H.lo 11 → |q-1| ≤ H.lo 11 →
    ∀ d, d ≠ a → d ≠ b →
      G.lo 16 ≤ (normal k (p*ϕ e) (q*ϕ e^2)).pair
        (residue (M a) (M b) (M d) (M a).off (M b).off (M d).off)

theorem Forest.support (f : Forest H G ϕ m) (g : Function.Injective α)
    (d : Along e (α i) (α j)) (u : Selector H G ϕ M e a b) :
    ∃ l, Support G (atLeaf H ϕ ∘ α) M i j a b l := by
  have ne : α i ≠ α j := fun t => d.1 (congrFun t e)
  have h := (f.split d).answer f.w
  have b := h.plane (f.spread ne) f.large (f.pos e) (up_pos (f.pos e).le (f.bound _))
  exact ⟨_,fun t => ne (congrArg α t),u.diff,b,
    fun k p q => f.outer d u.space (g.ne p) (g.ne q),u.inner _ _ _ h.a h.b⟩

end Bend

end
end EpsNets3D.Transversals.Treetop
