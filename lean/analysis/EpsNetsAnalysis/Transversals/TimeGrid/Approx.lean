module

public import EpsNetsAnalysis.Transversals.TimeGrid.Fragment

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}


def loss (n B : ℕ) (M K δ : ℝ) := δ*n*B + 2*M*B + 2*K

theorem loss_pos (v : 0 ≤ M) (w : 0 ≤ K) (d : 0 ≤ δ) (n B : ℕ) : 0 ≤ loss n B M K δ :=
  by unfold loss; positivity

theorem Good.lower (g : Good Q a n B δ) (h : Increment Q K M) (b : 0 < B)
    (p : 0 < n) (v : 0 ≤ M) (w : 0 ≤ K) (d : 0 ≤ δ)
    (m : a ≤ s) (e : s ≤ t) (k : t ≤ a+n*B) :
    line Q a (n*B)*((t:ℝ)-s) ≤ Q s t + loss n B M K δ := by
  have z := h.ceiling a (Nat.mul_pos p b)
  unfold loss
  by_cases r : s+2*B < t
  · obtain ⟨i,j,y,u,l,c,x⟩ := rounded a b m e k r
    have f := (start_mono a B) y.le
    have q := g.fragment h b y u
    have diff : ((j:ℝ)-i)*B ≤ (t:ℝ)-s ∧ (t:ℝ)-s ≤ ((j:ℝ)-i)*B+2*B := by
      have z : (j-i)*B ≤ t-s := by
        unfold start at c l
        rw [Nat.sub_mul];omega
      have z₁ : (((j-i)*B:ℕ):ℝ) ≤ ((t-s:ℕ):ℝ) := by exact_mod_cast z
      have z₂ : ((t-s:ℕ):ℝ) ≤ (((j-i)*B+2*B:ℕ):ℝ) := by exact_mod_cast x
      simpa [Nat.cast_sub y.le,Nat.cast_sub e] using And.intro z₁ z₂
    have B₀ : ((j:ℝ)-i) ≤ n := by
      linarith [show (j:ℝ) ≤ n by exact_mod_cast u,Nat.cast_nonneg (α:=ℝ) i]
    have err := mul_le_mul z (show (t:ℝ)-s-((j:ℝ)-i)*B ≤ 2*B by linarith [diff.2])
      (by linarith [diff.1]) v
    have cost := mul_le_mul_of_nonneg_right
      (mul_le_mul_of_nonneg_left B₀ d) (Nat.cast_nonneg (α:=ℝ) B)
    linarith only [q,err,cost,h.lower _ _ l,h.lower _ _ c,
      h.split _ _ _ l f,h.split _ _ _ (l.trans f) c]
  have x : (t:ℝ)-s ≤ 2*B := by
    have c : (t:ℝ) ≤ s+2*B := by exact_mod_cast le_of_not_gt r
    linarith
  have y := mul_le_mul z x (sub_nonneg.mpr (Nat.cast_le.mpr e)) v
  linarith only [y,h.lower _ _ e,w, show 0 ≤ δ*n*B by positivity]

theorem Good.approx (g : Good Q a n B δ) (h : Increment Q K M) (b : 0 < B)
    (p : 0 < n) (v : 0 ≤ M) (w : 0 ≤ K) (d : 0 ≤ δ)
    (m : a ≤ s) (e : s ≤ t) (k : t ≤ a+n*B) :
    |Q s t-line Q a (n*B)*((t:ℝ)-s)| ≤ 2*loss n B M K δ := by
  have L := g.lower h b p v w d (s:=a) le_rfl m (e.trans k)
  have R := g.lower h b p v w d (t:=a+n*B) ((m.trans e)) k le_rfl
  have t0 := line_mul (Nat.mul_pos p b) Q a
  rw [Nat.cast_add] at R
  rw [abs_le]
  constructor
  · linarith only [g.lower h b p v w d m e k,loss_pos v w d n B]
  linarith only [L,R,t0,h.split _ _ _ m e,h.split _ _ _ (m.trans e) k]

end
end EpsNets3D.Transversals.TimeGrid
