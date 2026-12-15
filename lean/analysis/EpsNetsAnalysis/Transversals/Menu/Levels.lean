module

public import EpsNetsAnalysis.Transversals.Menu.Threshold

@[expose] public section

namespace EpsNets3D.Transversals.Menu
noncomputable section
open scoped Classical
open Finset Multi Real RectDual

variable {N r n k d u v p r₀ r₁ : ℕ} {η a b c : ℝ} {G : Finset ℕ}

def budget (N u v : ℕ) (η : ℝ) := needed (Icc u v) (demand (N:=N)) η

def length (N u v : ℕ) := 1 + max (0:ℝ) (log ((v:ℝ)/max u (cut N)))

theorem length_ge (N u v : ℕ) : 1 ≤ length N u v :=
  le_add_of_nonneg_right (le_max_left _ _)

theorem dec (h : 0 < u) (e : u ≤ v) (q : v ≤ N) : score N v ≤ score N u := by
  let : Nonempty (Sample N) := RectDual.admit N
  have w := family h q e
  have t : v ∈ Icc u v := mem_Icc.mpr ⟨e,le_rfl⟩
  have z : u ∈ Icc u v := mem_Icc.mpr ⟨le_rfl,e⟩
  obtain ⟨P,p⟩ := w.hit t
  exact p.ge.trans ((w.dec P _ z _ t e).trans (le_csSup (w.bounded z) ⟨P,rfl⟩))

theorem budget_pos (h : 0 < u) (e : u ≤ v) (q : v ≤ N)
    (a : 0 < η) (b : η < 1) : 1 ≤ budget N u v η := by
  let : Nonempty (Sample N) := RectDual.admit N
  obtain ⟨⟨A,p,c⟩,_⟩ := (family h q e).minimum a b
  obtain ⟨P,d,_⟩ := p u (mem_Icc.mpr ⟨le_rfl,e⟩)
  exact (card_pos.mpr ⟨P,d⟩).trans_le c.le

/-- 仅按窗口内峰值的相对跨度选层，避免把最小值以下的空层也算进去。 -/
theorem levels (h : 0 < u) (e : u ≤ v) (q : v ≤ N)
    (a : 0 < η) (b : η < 1) :
    (budget N u v η:ℝ) ≤ 2+(log (score N u)-log (score N v))/log (1/η) := by
  let : Nonempty (Sample N) := RectDual.admit N
  have w := family h q e
  choose f t using w.select a b
  let l := Multi.level η (score N v)
  let m := Multi.level η (score N u)
  have p : 0 < score N v := positive (h.trans_le e) q
  have j : l ≤ m := level_le a b p (dec h e q)
  let A := (Icc l m).image f
  have f₁ : Succeeds (demand (N:=N)) η A (Icc u v) := by
    intro r z
    obtain ⟨z₁,z₂⟩ := mem_Icc.mp z
    have er := z₂.trans q
    have d : Multi.level η (score N r) ∈ Icc l m :=
      mem_Icc.mpr ⟨level_le a b p (dec (h.trans_le z₁) z₂ q),
        level_le a b (positive (h.trans_le z₁) er) (dec h z₁ er)⟩
    exact ⟨_,mem_image_of_mem f d,t _ _ z rfl⟩
  have m₁ : budget N u v η ≤ A.card := Nat.sInf_le
    (show A.card ∈ {k | ∃ B : Finset (Sample N), Succeeds demand η B (Icc u v) ∧ B.card=k}
      from ⟨A,f₁,rfl⟩)
  have m₂ : budget N u v η ≤ (Icc l m).card := m₁.trans card_image_le
  rw [Nat.card_Icc] at m₂
  have c : (budget N u v η : ℝ)+l ≤ (m:ℝ)+1 := by
    exact_mod_cast (show budget N u v η + l ≤ m + 1 by omega)
  have t₁ : (m:ℝ) ≤ log (score N u)/log (1/η) :=
    Nat.floor_le (div_nonneg (log_nonneg (by exact_mod_cast positive h (e.trans q)))
      (log_price a b).le)
  have t₂ : log (score N v)/log (1/η) < (l:ℝ)+1 := Nat.lt_floor_add_one _
  rw [sub_div]
  linarith

end
end EpsNets3D.Transversals.Menu
