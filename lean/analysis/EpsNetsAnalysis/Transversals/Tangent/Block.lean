module

public import EpsNetsAnalysis.Transversals.Tangent.Scales
public import EpsNetsAnalysis.Transversals.Tangent.Chords

@[expose] public section

namespace EpsNets3D.Transversals.Tangent
noncomputable section
open scoped Classical
open Finset

variable {G C B a x : ℝ}

-- B 是相对最低目标行的二进制纵轴指数，x 是相对标签的水平位移。
-- 内外间隙只使用次序和幅度，覆盖每一行独立选择水平半轴的情形。
theorem block (hg : 192 ≤ G) (hc : 0 ≤ C)
    (ha : 1 ≤ a) (hu : a ≤ 2) (hr : radius G C ≤ |x|)
    (hb : B ≤ -G ∨ (0 ≤ B ∧ B ≤ C) ∨ C+G ≤ B)
    (hx : |x| ≤ 2*radius G C ∨ gap G/2 ≤ |x|) :
    let w := chord a (dy (-3*G/4-B))
    (x^2 < w ↔ 0 ≤ B ∧ B ≤ C ∧ |x| ≤ 2*radius G C) ∧ x^2 ≠ w := by
  dsimp only
  have hq : 0 < radius G C := dx_pos _
  have hv : 0 < gap G := dx_pos _
  rcases hb with h|⟨h,k⟩|h
  · have hl := below (x := x) ha (early hg h)
    exact ⟨iff_of_false (not_lt_of_ge hl.le) (fun u => by linarith [u.1]),hl.ne'⟩
  · obtain ⟨ht,hi,hs⟩ := central hg h k
    have H := inside (x := x) (h := dy (-3*G/4-B)) (r := radius G C) ha hu hq
    have hh : x^2 < chord a (dy (-3*G/4-B)) ↔ |x| ≤ 2*radius G C := by
      constructor
      · intro lt
        exact hx.resolve_right fun he => (outside ha hu (dx_pos _).le ht hv hs he).not_ge lt.le
      exact fun he => H he hi ht
    refine ⟨by simpa only [h,k,true_and] using hh,?_⟩
    rcases hx with u|u
    · exact (hh.mpr u).ne
    exact (outside ha hu (dx_pos _).le ht hv hs u).ne'
  have ht : dy (-3*G/4-B) ≤ 1 := by rw [← dx_zero,dx_mono]; linarith
  have hl := above ha hu (dx_pos _).le ht hq (late hg h) hr
  exact ⟨iff_of_false (not_lt_of_ge hl.le) (fun u => by linarith [u.2.1]),hl.ne'⟩

theorem logarithmic_charge {L Q K Z ρ D : ℝ}
    (hl : 126^2/8 * (dy (1-ρ)*dy L*dy (-Z)) ≤ D^2)
    (hu : D^2 ≤ 16*(dy Q*dy (-K))) :
    L-Z+7 ≤ Q-K+ρ := by
  have h := mul_pos (mul_pos (dx_pos (1-ρ)) (dx_pos L)) (dx_pos (-Z))
  have hq : 64*(dy (1-ρ)*dy L*dy (-Z)) ≤ dy Q*dy (-K) := by linarith only [hl,hu,h]
  have h6 : dy 6 = 64 := by have he := unit 6; norm_num at he; exact he
  rw [← h6,← dx_add,← dx_add,← dx_add,← dx_add,dx_mono] at hq
  linarith

theorem sparse_charge {Z L M D : ℝ} (hl : 62^2 * dy (L-Z) ≤ D^2)
    (hu : D^2 ≤ 64*dy (-M)) : M+4 ≤ Z-L := by
  have hq : 16*dy (L-Z) ≤ dy (-M) := by linarith only [hl,hu,dx_pos (L-Z)]
  have h4 : dy 4 = 16 := by have e := unit 4; norm_num at e; exact e
  rw [← h4,← dx_add,dx_mono] at hq
  linarith

end
end EpsNets3D.Transversals.Tangent
