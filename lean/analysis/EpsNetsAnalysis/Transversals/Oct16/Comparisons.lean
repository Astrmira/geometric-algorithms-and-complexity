module

public import EpsNetsAnalysis.Transversals.Oct16.Cross
public import EpsNetsAnalysis.Transversals.Oct16.Signs
public import EpsNetsAnalysis.Transversals.Oct16.Account

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

variable {R : ℝ}

open Dyadic16
variable {D V U F : ℝ} {p : 1 ≤ k}

theorem large (a : 1 ≤ b) (p : 1 ≤ k) : 8 ≤ scale b k :=
  (big_enough a p).trans (le_self_pow₀ (by linarith [big_enough a p]) (by decide))

theorem label_ok (h : 1 ≤ b) (p : 1 ≤ k) (i j : Row b k) : 0 < margin (label i) (label j) := by
  unfold margin
  linarith only [(abs_le.mp (labels_close h p i j)).1,(abs_le.mp (labels_close h p i i)).2]

theorem collects (h : 1 ≤ b) (p : 1 ≤ k) (i : Row b k) (a : Data b k) :
    (takes p i a → 0 < margin (label i) (query a)) ∧
    (¬takes p i a → margin (label i) (query a) < 0) := by
  obtain ⟨l,r⟩ := sign h p i a
  have g := big_enough h p
  have v := labels_close h p i i
  have m : 0 < scale b k := by linarith [large h p]
  rw [query,margin,dot_scale_right]
  constructor
  · intro c
    have t : scale b k * (tiny (big b k)^3/5) = big b k^10/5 := by
      unfold scale tiny
      field_simp
    have w := mul_lt_mul_of_pos_left (l c) m
    rw [t] at w
    have y : 8 ≤ (big b k)^10 := g.trans (le_self_pow₀ (by linarith) (by decide))
    linarith only [w,y,(abs_le.mp v).2]
  intro c
  linarith only [mul_neg_of_pos_of_neg m (r c),(abs_le.mp v).1]

theorem reverse (h : 1 ≤ b) (p : 1 ≤ k) (i : Row b k) (a : Data b k) :
    margin (query a) (label i) < 0 := by
  have q := large h p
  have t := (abs_le.mp (between h p i a)).2
  have w := (abs_le.mp (columns_self h p a)).1
  have v : 1 ≤ (b:ℝ) := by exact_mod_cast h
  have d : 2*dot (ask a) (label i) < scale b k * dot (ask a) (ask a) := by
    have n := mul_le_mul q (show 15/16 ≤ dot (ask a) (ask a) by linarith) (by norm_num) (by linarith)
    linarith only [n,t]
  rw [query,margin,dot_scale_left,dot_scale_left,dot_scale_right]
  linarith only [mul_lt_mul_of_pos_left d (show 0 < scale b k by linarith)]

theorem related (h : 1 ≤ b) (p : 1 ≤ k) (a c : Data b k)
    (r : 0 ≤ margin (query a) (query c)) : bad (word a) (word c) := by
  have l : 0 < scale b k := by linarith [large h p]
  have d : 0 ≤ (scale b k)^2 * (2 * dot (ask a) (ask c)-dot (ask a) (ask a)) := by
    rw [query,query,margin,dot_scale_left,dot_scale_left,dot_scale_right,dot_scale_right] at r
    linarith only [r]
  have e := nonneg_of_mul_nonneg_right d (by positivity)
  unfold bad
  linarith only [e,(abs_le.mp (columns_close h p a c)).2,(abs_le.mp (columns_self h p a)).1]

def vector (p : 1 ≤ k) : Site b p → Axis b → ℝ :=
  Sum.elim label (fun a => query a.val)

theorem yes (h : 1 ≤ b) (p : 1 ≤ k) (i j : Site b p) (g : narrow p i j) :
    0 < margin (vector p i) (vector p j) := by
  rcases i with i|a <;> rcases j with j|c
  · exact label_ok h p _ _
  · exact (collects h p i c.val).1 g
  · exact False.elim g
  exact False.elim g

theorem no (h : 1 ≤ b) (p : 1 ≤ k) (i j : Site b p) (g : ¬broad p i j) :
    margin (vector p i) (vector p j) < 0 := by
  rcases i with i|a <;> rcases j with j|c
  · exact (g trivial).elim
  · exact (collects h p i c.val).2 g
  · exact (g trivial).elim
  exact lt_of_not_ge (fun t => g (related h p a.val c.val t))

end
end EpsNets3D.Transversals.Oct16
