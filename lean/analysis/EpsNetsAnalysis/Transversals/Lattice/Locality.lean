module

public import EpsNetsAnalysis.Transversals.Lattice.Grid

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

namespace Locality

abbrev Site := ℤ × ℤ

/-- 有限搜索方框。 -/
def within (s t : Site) (r : ℤ) := |t.1-s.1| ≤ r ∧ |t.2-s.2| ≤ r

theorem support {s t u : Site} (h : within s t 900) (lt : sq u t < sq s t) :
    within s u 2172 := by
  obtain ⟨hx,hy⟩ := h
  have a : sq s t ≤ 1620000 := by
    unfold sq
    rw [abs_le] at hx hy
    nlinarith [mul_nonneg (show 0 ≤ 900 + (s.1-t.1) by omega)
      (show 0 ≤ 900 - (s.1-t.1) by omega),
      mul_nonneg (show 0 ≤ 900 + (s.2-t.2) by omega)
      (show 0 ≤ 900 - (s.2-t.2) by omega)]
  have b (v : ℤ) (e : v^2 < 1620000) : |v| ≤ 1272 := by
    rw [abs_le]
    constructor <;> by_contra! f
    · nlinarith [sq_nonneg (v+1273)]
    · nlinarith [sq_nonneg (v-1273)]
  have q := lt.trans_le a
  unfold sq at q
  have i := b (u.1-t.1) (by linarith [sq_nonneg (u.2-t.2)])
  have j := b (u.2-t.2) (by linarith [sq_nonneg (u.1-t.1)])
  unfold within
  simp only [abs_le] at hx hy i j ⊢
  omega

def step (s u : Site) (x y : ℝ) : Prop :=
  (sq u s : ℝ) < 2 * (((u.1:ℝ) - s.1) * x + ((u.2:ℝ) - s.2) * y)

theorem scale {s u : Site} {x y k : ℝ} (h : step s u x y) (pos : 1 ≤ k) :
    step s u (k*x) (k*y) := by
  unfold step at *
  have a : (0:ℝ) ≤ sq u s := by exact_mod_cast nonneg_sq u s
  have b := mul_le_mul_of_nonneg_right pos (le_trans a h.le)
  nlinarith

theorem strict {s u t : Site}
    (h : step s u ((t.1:ℝ)-s.1) ((t.2:ℝ)-s.2)) : sq u t < sq s t := by
  unfold step sq at h
  rw [← Int.cast_lt (R:=ℝ)]
  unfold sq
  push_cast at *
  linarith

def demand (P : Finset Site) (s t : Site) :=
  P.filter (fun u => sq u t < sq s t)

def guarded (s : Site) (F : Finset (Finset Site)) :=
  ∀ x y : ℝ, max |x| |y| = 900 → ∃ U ∈ F, ∀ u ∈ U, step s u x y

theorem direction {s t : Site} (h : ¬within s t 900) :
    ∃ x y k : ℝ, max |x| |y| = 900 ∧ 1 ≤ k ∧
      k*x = ((t.1:ℝ)-s.1) ∧ k*y = ((t.2:ℝ)-s.2) := by
  let x := (t.1:ℝ) - s.1
  let y := (t.2:ℝ) - s.2
  have mx : (900:ℝ) < max |x| |y| := by
    by_contra! hh
    obtain ⟨p,q⟩ := max_le_iff.mp hh
    apply h
    dsimp [x,y] at p q
    exact ⟨by exact_mod_cast p, by exact_mod_cast q⟩
  let k := max |x| |y| / 900
  have hk : 1 ≤ k := by unfold k; linarith
  have kp : 0 < k := by linarith
  have b : max |x/k| |y/k| = 900 := by
    rw [abs_div x k, abs_div y k, abs_of_pos kp, max_div_div_right kp.le,
      div_eq_iff kp.ne']
    unfold k
    ring
  exact ⟨_,_,k,b,hk,mul_div_cancel₀ _ kp.ne',mul_div_cancel₀ _ kp.ne'⟩

theorem far {s t : Site} {F : Finset (Finset Site)} (g : guarded s F)
    (h : ¬within s t 900) :
    ∃ U ∈ F, ∀ u ∈ U, sq u t < sq s t := by
  obtain ⟨x,y,k,b,hk,hx,hy⟩ := direction h
  obtain ⟨U,hu,stepU⟩ := g _ _ b
  refine ⟨U,hu,fun u a => strict ?_⟩
  have q := scale (stepU u a) hk
  rw [hx,hy] at q
  exact q

/-- 保留的行和必选单点组覆盖方框内的每一行，边界方向证书处理其外的全部目标。
权重可为任意非负实数。 -/
theorem all_targets {s : Site} {F : Finset (Finset Site)} {P : Finset Site}
    (sub : ∀ U ∈ F, U ⊆ P) (g : guarded s F)
    (loc : ∀ t ∈ P, t ≠ s → within s t 900 → ∃ U ∈ F, U ⊆ demand P s t)
    (w : Site → ℝ) (wn : ∀ u, 0 ≤ w u)
    (pay : ∀ U ∈ F, 1 ≤ ∑ u ∈ U, w u) :
    ∀ t ∈ P, t ≠ s → 1 ≤ ∑ u ∈ demand P s t, w u := by
  intro t ht ne
  suffices h : ∃ U ∈ F, U ⊆ demand P s t by
    obtain ⟨U, hu, hU⟩ := h
    exact (pay U hu).trans (sum_le_sum_of_subset_of_nonneg hU (fun u _ _ => wn u))
  by_cases n : within s t 900
  · exact loc t ht ne n
  obtain ⟨U, hu, test⟩ := far g n
  exact ⟨U, hu, fun u h => mem_filter.mpr ⟨sub U hu h, test u h⟩⟩

end Locality

end
end EpsNets3D.Transversals.Lattice
