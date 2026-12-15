module

public import EpsNetsAnalysis.Transversals.Shell.Score

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}

variable {S : Finset I} {p q : I} {f : I → ℕ}


/-- 在一条单调分支内保留具有内侧余量的命中。横向细格可在放大区间内移动。 -/
structure Interior (X S : Finset I) (Y g : I → ℝ)
    (b : ℕ) (ξ : ℤ) (t a : ℝ) (i : ℕ) (p : I) : Prop where
  member : p ∈ X
  time : ShortWindows.time t (g p) i
  above : a < Y p
  spare : 16*(Y p-a) ≤ size b ξ (g p)
  inner : ∀ x ∈ X,Wide t i (g x) → a < Y x → Y x-a ≤ size b ξ (g x) → x ∈ S

theorem Interior.contains (h : Interior X S Y g b ξ t a i p) : p ∈ S :=
  h.inner p h.member (wide h.time) h.above
    (by linarith only [h.spare,h.above])

theorem Interior.coarse (h : Interior X S Y g b ξ t a i p) (e : 0 < b)
    (r : start b (index b ξ t) i ≤ ι) :
    ∃ σ,label σ (rough b ι i) (Y p)=label σ (rough b ι i) a := by
  have v := distant e (wide h.time) r
  have u : size b ξ (g p) ≤ step (index b ξ (g p)+b) :=
    moves (show index b ξ (g p)-b ≤ index b ξ (g p)+b by omega)
  obtain ⟨s,k⟩ := Ladder.choose h.above.le (i:=rough b ι i) (by
    linarith only [h.spare,u,v,h.above])
  exact ⟨s,k.symm⟩

theorem side (v : ShortWindows.time t x i) :
    ∃ τ,label τ ((i:ℤ)+5) x=label τ ((i:ℤ)+5) t := by
  have y : step ((i:ℤ)+5)=32*(2:ℝ)^i := by
    rw [add];norm_num [step];ring
  obtain ⟨s,k⟩ := Ladder.choose (below (wide v)).le (i:=((i:ℤ)+5)) (by
    rw [y]
    linarith only [v.2,pow_succ (2:ℝ) i,show 0 < (2:ℝ)^i by positivity])
  exact ⟨s,k.symm⟩

theorem Interior.vertical (h : Interior X S Y g b ξ t a i p) (e : 0 < b)
    (r : ι ≤ index b ξ t) (z : q ∈ X)
    (c : thin τ g i q=thin τ g i p)
    (l : row σ (deep b ι) Y i q=row σ (deep b ι) Y i p)
    (b₀ : label σ (deep b ι i) (Y p)=label σ (deep b ι i) a)
    (y : -Y q ≤ -Y p) : q ∈ S := by
  have v := across h.time c.symm
  have u : a < Y q := h.above.trans_le (neg_le_neg_iff.mp y)
  exact h.inner q z v u (floor_gap e r v u (l.trans b₀).symm)

theorem Interior.horizontal (h : Interior X S Y g b ξ t a i p) (e : 0 < b)
    (r : ι ≤ index b ξ t) (z : q ∈ X)
    (c : thin τ g i q=thin τ g i p)
    (l : row σ (deep b ι) Y i q=row σ (deep b ι) Y i p)
    (b₀ : label σ (deep b ι i) (Y p)≠label σ (deep b ι i) a)
    (y : g q ≤ g p) : q ∈ S := by
  have v := across h.time c.symm
  have u : a < Y q := by
    by_contra! m
    exact b₀ ((increasing σ _ h.above.le).antisymm
      (l.symm.trans_le (increasing σ _ m))).symm
  apply h.inner q z v u
  have m := close_by e r v (show label σ (deep b ι i) (Y q)=_ from l)
  linarith only [m,le_abs_self (Y q-Y p),decreasing b ξ y,h.spare,h.above]

end
end EpsNets3D.Transversals.Shell
